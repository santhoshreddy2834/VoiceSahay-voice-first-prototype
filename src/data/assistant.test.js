import assert from 'node:assert/strict'
import test from 'node:test'
import { getAssistantReply, LANGUAGES } from './assistant.js'
import { ADDITIONAL_COPY, ADDITIONAL_UI_COPY, EMERGENCY_DESCRIPTIONS } from './additionalLanguages.js'
import { findSpeechVoice } from './speech.js'

test('offers 18 selectable languages with browser speech recognition locale codes', () => {
  assert.equal(Object.keys(LANGUAGES).length, 18)
  assert.equal(LANGUAGES.bn.speechCode, 'bn-IN')
  assert.equal(LANGUAGES.ta.speechCode, 'ta-IN')
  assert.equal(LANGUAGES.ur.speechCode, 'ur-IN')
})

test('provides English names for every language selector option', () => {
  assert.deepEqual(
    Object.values(LANGUAGES).map(({ label }) => label),
    [
      'English', 'Hindi', 'Telugu', 'Bengali', 'Tamil', 'Marathi',
      'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Odia', 'Assamese',
      'Urdu', 'Nepali', 'Konkani', 'Kashmiri', 'Manipuri', 'Sindhi',
    ],
  )
})

test('provides frontend translations for every additional selectable language', () => {
  const additionalLanguageIds = Object.keys(LANGUAGES).filter((id) => !['en', 'hi', 'te'].includes(id))
  assert.deepEqual(Object.keys(ADDITIONAL_UI_COPY).sort(), additionalLanguageIds.sort())

  const requiredKeys = Object.keys(ADDITIONAL_UI_COPY.bn)
  for (const [languageId, copy] of Object.entries(ADDITIONAL_UI_COPY)) {
    for (const key of requiredKeys) {
      assert.equal(typeof copy[key], 'string', `${languageId}.${key} should be translated`)
      assert.ok(copy[key].length, `${languageId}.${key} should not be empty`)
    }
  }
})

test('selects a matching speech voice and never falls back to another language', () => {
  const voices = [
    { lang: 'en-US', name: 'English' },
    { lang: 'hi-IN', name: 'Hindi' },
    { lang: 'ta', name: 'Tamil' },
  ]

  assert.equal(findSpeechVoice(voices, 'hi-IN').name, 'Hindi')
  assert.equal(findSpeechVoice(voices, 'ta-IN').name, 'Tamil')
  assert.equal(findSpeechVoice(voices, 'te-IN'), null)
})

test('assistant speech text follows the selected language', () => {
  const englishReply = getAssistantReply('', 'en')
  for (const languageId of Object.keys(LANGUAGES)) {
    const reply = getAssistantReply('', languageId)
    assert.ok(reply.spokenText, `${languageId} should have speech text`)
    if (languageId !== 'en') assert.notEqual(reply.spokenText, englishReply.spokenText, languageId)
    if (ADDITIONAL_COPY[languageId]) assert.equal(reply.spokenText, ADDITIONAL_COPY[languageId].unclear)
  }
})

test('explains the purpose of both emergency numbers in every supported language', () => {
  for (const language of Object.keys(LANGUAGES)) {
    assert.ok(EMERGENCY_DESCRIPTIONS[language].emergencyNumberDescription)
    assert.ok(EMERGENCY_DESCRIPTIONS[language].ambulanceNumberDescription)
  }

  assert.match(EMERGENCY_DESCRIPTIONS.en.emergencyNumberDescription, /police, fire, or medical/i)
  assert.match(EMERGENCY_DESCRIPTIONS.en.ambulanceNumberDescription, /ambulance/i)
})

test('asks only for severity when the first message includes a duration', () => {
  const reply = getAssistantReply('I have had a headache for 3 days', 'en')

  assert.equal(reply.intake.duration, 'for 3 days')
  assert.equal(reply.intake.step, 'severity')
  assert.match(reply.text, /how severe/i)
})

test('summarizes immediately when symptoms, duration, and severity are provided', () => {
  const reply = getAssistantReply('I have had a severe headache for three days', 'en')

  assert.equal(reply.intake, null)
  assert.equal(reply.summary.duration, 'for three days')
  assert.equal(reply.summary.severity, 'severe')
})

test('keeps a provided severity while asking for a missing duration', () => {
  const firstReply = getAssistantReply('I have a mild headache', 'en')
  const secondReply = getAssistantReply('since yesterday', 'en', firstReply.intake)

  assert.equal(firstReply.intake.step, 'duration')
  assert.equal(firstReply.intake.symptoms, 'I have a mild headache')
  assert.equal(secondReply.intake, null)
  assert.equal(secondReply.summary.duration, 'since yesterday')
  assert.equal(secondReply.summary.severity, 'mild')
})

test('recognizes duration phrases in Hindi and Telugu', () => {
  const hindiReply = getAssistantReply('मुझे सिरदर्द है, तीन दिनों से', 'hi')
  const teluguReply = getAssistantReply('నాకు తలనొప్పి, మూడు రోజులుగా', 'te')

  assert.equal(hindiReply.intake.duration, 'तीन दिनों से')
  assert.equal(teluguReply.intake.duration, 'మూడు రోజులుగా')
})

test('asks localized intake questions and recognizes symptom duration in Bengali', () => {
  const firstReply = getAssistantReply('আমার মাথা ব্যথা', 'bn')
  const secondReply = getAssistantReply('৩ দিন ধরে', 'bn', firstReply.intake)

  assert.match(firstReply.text, /কত দিন ধরে/)
  assert.equal(secondReply.intake.step, 'severity')
  assert.equal(secondReply.intake.duration, '৩ দিন ধরে')
})

test('summarizes Tamil symptom details in Tamil', () => {
  const reply = getAssistantReply('எனக்கு தலைவலி 3 நாட்களாக கடுமையான வலி', 'ta')

  assert.equal(reply.summary.duration, '3 நாட்களாக')
  assert.equal(reply.summary.severity, 'கடுமையான')
  assert.equal(reply.summary.labels.summaryTitle, 'அறிகுறி சுருக்கம்')
  assert.match(reply.spokenText, /நோயறிதல் அல்ல/)
})

test('recognizes a Tamil emergency phrase and replies with urgent guidance in Tamil', () => {
  const reply = getAssistantReply('எனக்கு நெஞ்சு வலி', 'ta')

  assert.equal(reply.emergency, true)
  assert.match(reply.text, /அவசர மருத்துவ உதவி/)
})

test('adds localized concerns and care guidance to a complete summary', () => {
  const reply = getAssistantReply('I have had a severe headache for three days', 'en')

  assert.equal(reply.summary.urgent, true)
  assert.ok(reply.summary.concerns.some((concern) => /headache/i.test(concern)))
  assert.equal(reply.summary.labels.findHospital, 'Find nearby hospitals')
  assert.match(reply.summary.labels.emergencyCare, /emergency care/i)
})

test('asks what symptom the user has after a greeting, but proceeds when a symptom is included', () => {
  const greetingReply = getAssistantReply('Hello!', 'en')
  assert.equal(greetingReply.intake, null)
  assert.match(greetingReply.text, /what symptom or health concern/i)

  const symptomReply = getAssistantReply('I have a headache', 'en')
  assert.equal(symptomReply.intake.symptoms, 'I have a headache')
  assert.equal(symptomReply.intake.step, 'duration')
  assert.match(symptomReply.text, /how many days/i)

  const greetingDuringIntake = getAssistantReply('Hello', 'en', symptomReply.intake)
  assert.equal(greetingDuringIntake.intake.step, 'duration')
  assert.match(greetingDuringIntake.text, /how many days/i)

  const hindiGreeting = getAssistantReply('नमस्ते!', 'hi')
  assert.match(hindiGreeting.text, /लक्षण/)
})

test('provides general concerns when no specific symptom category is matched', () => {
  const reply = getAssistantReply('I feel tired for two days and it is mild', 'en')

  assert.equal(reply.summary.urgent, false)
  assert.ok(reply.summary.concerns.some((concern) => /monitor/i.test(concern)))
})
