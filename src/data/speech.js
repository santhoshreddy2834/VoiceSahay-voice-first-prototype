function normalizeLanguage(language) {
  return language.toLowerCase().replace(/_/g, '-')
}

export function findSpeechVoice(voices, speechCode) {
  const expectedCode = normalizeLanguage(speechCode)
  const languagePrefix = expectedCode.split('-')[0]
  const matchingVoices = voices.filter((voice) => voice.lang)

  return matchingVoices.find((voice) => normalizeLanguage(voice.lang) === expectedCode)
    || matchingVoices.find((voice) => normalizeLanguage(voice.lang).split('-')[0] === languagePrefix)
    || null
}
