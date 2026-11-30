import {
  ADDITIONAL_COPY,
  ADDITIONAL_LANGUAGES,
  EMERGENCY_PATTERNS as ADDITIONAL_EMERGENCY_PATTERNS,
  INTAKE_PATTERNS,
} from './additionalLanguages.js'

export const LANGUAGES = {
  en: { id: 'en', label: 'English', nativeName: 'English', speechCode: 'en-IN' },
  hi: { id: 'hi', label: 'Hindi', nativeName: 'हिन्दी', speechCode: 'hi-IN' },
  te: { id: 'te', label: 'Telugu', nativeName: 'తెలుగు', speechCode: 'te-IN' },
  ...Object.fromEntries(ADDITIONAL_LANGUAGES.map((language) => [language.id, language])),
}

const COPY = {
  ...ADDITIONAL_COPY,
  en: {
    duration: 'How many days have you had this symptom? You can also say if it has been weeks or months.',
    severity: 'How would you describe how severe it feels? You can use your own words or say mild, moderate, or severe.',
    emergency: 'Some of what you described could need urgent medical attention. Please seek emergency medical care now and contact local emergency services on 112 in India. I cannot assess emergencies. Do not wait for this chat.',
    education: 'I can help you describe what you are feeling and prepare a summary to share with a healthcare professional. I cannot diagnose conditions or recommend medicines. If you have a health concern, contact a qualified healthcare professional.',
    unclear: 'Hello! What symptom or health concern are you experiencing? Tell me in your own words.',
    summaryIntro: 'Here is a summary you can share with a healthcare professional:',
    symptoms: 'What you noticed',
    durationLabel: 'How long',
    severityLabel: 'How severe',
    summaryTitle: 'Symptom summary',
    closing: 'This is only a summary of what you told me, not a diagnosis. Please review it and speak with a qualified healthcare professional.',
    concernsTitle: 'What to watch for',
    careTitle: 'Care and nearby support',
    careGeneral: 'For a new or persistent concern, contact a Primary Health Centre (PHC), clinic, or qualified healthcare professional.',
    emergencyCare: 'Do not wait for a routine appointment. Seek emergency care now.',
    findHospital: 'Find nearby hospitals',
    emergencyNumber: 'Emergency',
    ambulanceNumber: 'Ambulance',
    concernEmergency: 'Emergency warning signs need immediate medical attention.',
    concernHeadache: 'A sudden, unusually severe headache or headache with weakness, fainting, confusion, fever, seizure, or vision change needs urgent help.',
    concernFever: 'Track temperature and hydration. A high or persistent fever, especially with breathing trouble, confusion, rash, or dehydration, should be assessed promptly.',
    concernBreathing: 'Breathing difficulty can worsen quickly; seek urgent care if breathing becomes hard or there is chest pain or blue lips.',
    concernPain: 'Worsening or severe pain may need prompt assessment, particularly if it is sudden or comes with fainting, bleeding, fever, or weakness.',
    concernDigestive: 'Watch for dehydration, repeated vomiting, blood in vomit or stool, severe abdominal pain, or inability to keep fluids down.',
    concernGeneral: 'Monitor whether the symptoms improve or worsen and share this summary with a qualified healthcare professional.',
  },
  hi: {
    duration: 'यह लक्षण कितने दिनों से है? अपने शब्दों में बताएँ; हफ्तों या महीनों से हो तो वह भी बताएँ।',
    severity: 'आप इसे कितना गंभीर महसूस कर रहे हैं? अपने शब्दों में या हल्का, मध्यम, गंभीर कह सकते हैं।',
    emergency: 'आपने जो बताया है, उसमें तुरंत चिकित्सा सहायता की ज़रूरत हो सकती है। कृपया अभी आपातकालीन चिकित्सा सहायता लें और भारत में स्थानीय आपातकालीन सेवा 112 पर संपर्क करें। मैं आपात स्थिति का आकलन नहीं कर सकता। इस बातचीत का इंतज़ार न करें।',
    education: 'मैं आपके लक्षणों को बताने और स्वास्थ्यकर्मी के लिए सारांश तैयार करने में मदद कर सकता हूँ। मैं बीमारी का निदान या दवा की सलाह नहीं देता। स्वास्थ्य संबंधी चिंता होने पर योग्य स्वास्थ्यकर्मी से संपर्क करें।',
    unclear: 'नमस्ते! आपको कौन-सा लक्षण या स्वास्थ्य समस्या हो रही है? अपने शब्दों में बताएँ।',
    summaryIntro: 'यह सारांश स्वास्थ्यकर्मी के साथ साझा कर सकते हैं:',
    symptoms: 'आपने क्या महसूस किया',
    durationLabel: 'कब से',
    severityLabel: 'कितना गंभीर',
    summaryTitle: 'लक्षणों का सारांश',
    closing: 'यह केवल आपकी बताई बातों का सारांश है, निदान नहीं। इसे जाँचें और योग्य स्वास्थ्यकर्मी से बात करें।',
    concernsTitle: 'किन बातों पर ध्यान दें',
    careTitle: 'देखभाल और आसपास की सहायता',
    careGeneral: 'नई या लगातार बनी समस्या के लिए प्राथमिक स्वास्थ्य केंद्र (PHC), क्लिनिक या योग्य स्वास्थ्यकर्मी से संपर्क करें।',
    emergencyCare: 'रूटीन अपॉइंटमेंट का इंतज़ार न करें। अभी आपातकालीन देखभाल लें।',
    findHospital: 'पास के अस्पताल खोजें',
    emergencyNumber: 'आपातकालीन',
    ambulanceNumber: 'एम्बुलेंस',
    concernEmergency: 'आपातकालीन चेतावनी वाले संकेतों के लिए तुरंत चिकित्सा सहायता जरूरी है।',
    concernHeadache: 'अचानक या असामान्य रूप से तेज सिरदर्द, या इसके साथ कमजोरी, बेहोशी, भ्रम, बुखार, दौरा या दृष्टि बदलना हो तो तुरंत मदद लें।',
    concernFever: 'तापमान और पानी की मात्रा पर ध्यान दें। तेज या लगातार बुखार, खासकर सांस लेने में परेशानी, भ्रम, दाने या निर्जलीकरण के साथ हो तो तुरंत जाँच करवाएँ।',
    concernBreathing: 'सांस लेने में परेशानी जल्दी बढ़ सकती है; सांस लेना कठिन हो, सीने में दर्द हो या होंठ नीले पड़ें तो आपातकालीन देखभाल लें।',
    concernPain: 'तेज या बढ़ता दर्द तुरंत जाँच की आवश्यकता हो सकता है, खासकर यदि अचानक हो या बेहोशी, खून, बुखार या कमजोरी के साथ हो।',
    concernDigestive: 'निर्जलीकरण, बार-बार उल्टी, उल्टी या मल में खून, तेज पेट दर्द या तरल पदार्थ न रख पाने पर ध्यान दें।',
    concernGeneral: 'लक्षण सुधर रहे हैं या बढ़ रहे हैं, यह देखें और सारांश योग्य स्वास्थ्यकर्मी के साथ साझा करें।',
  },
  te: {
    duration: 'ఈ లక్షణం ఎన్ని రోజులుగా ఉంది? మీ మాటల్లో చెప్పండి; వారాలు లేదా నెలలుగా ఉంటే అదీ చెప్పండి.',
    severity: 'ఇది ఎంత తీవ్రంగా అనిపిస్తోంది? మీ మాటల్లో లేదా స్వల్పం, మధ్యస్థం, తీవ్రం అని చెప్పండి.',
    emergency: 'మీరు చెప్పిన వాటికి వెంటనే వైద్య సహాయం అవసరం కావచ్చు. దయచేసి ఇప్పుడే అత్యవసర వైద్య సహాయం పొందండి, భారతదేశంలో స్థానిక అత్యవసర సేవ 112ను సంప్రదించండి. అత్యవసర పరిస్థితిని నేను అంచనా వేయలేను. ఈ సంభాషణ కోసం వేచి ఉండకండి.',
    education: 'మీరు అనుభవిస్తున్న లక్షణాలను వివరించడంలో, ఆరోగ్య నిపుణుడికి అందించడానికి సారాంశం సిద్ధం చేయడంలో సహాయం చేస్తాను. నేను వ్యాధి నిర్ధారణ లేదా మందుల సలహా ఇవ్వను. ఆరోగ్య సమస్య ఉంటే అర్హత కలిగిన ఆరోగ్య నిపుణుడిని సంప్రదించండి.',
    unclear: 'నమస్కారం! మీకు ఏ లక్షణం లేదా ఆరోగ్య సమస్య ఉంది? మీ మాటల్లో చెప్పండి.',
    summaryIntro: 'ఆరోగ్య నిపుణుడితో పంచుకోవడానికి ఈ సారాంశం:',
    symptoms: 'మీరు గమనించినది',
    durationLabel: 'ఎప్పటి నుంచి',
    severityLabel: 'తీవ్రత',
    summaryTitle: 'లక్షణాల సారాంశం',
    closing: 'ఇది మీరు చెప్పిన వివరాల సారాంశం మాత్రమే, రోగ నిర్ధారణ కాదు. దయచేసి సరిచూసి అర్హత కలిగిన ఆరోగ్య నిపుణుడితో మాట్లాడండి.',
    concernsTitle: 'గమనించాల్సిన విషయాలు',
    careTitle: 'సహాయం మరియు సమీప కేంద్రాలు',
    careGeneral: 'కొత్త లేదా కొనసాగుతున్న సమస్య కోసం సమీప ప్రాథమిక ఆరోగ్య కేంద్రం (PHC), క్లినిక్ లేదా అర్హత కలిగిన ఆరోగ్య నిపుణుడిని సంప్రదించండి.',
    emergencyCare: 'సాధారణ అపాయింట్మెంట్ కోసం వేచి ఉండకండి. ఇప్పుడే అత్యవసర సహాయం పొందండి.',
    findHospital: 'సమీప ఆసుపత్రులను కనుగొనండి',
    emergencyNumber: 'అత్యవసర సేవ',
    ambulanceNumber: 'అంబులెన్స్',
    concernEmergency: 'అత్యవసర चेतਾਵनी లక్షణాలకు వెంటనే వైద్య సహాయం అవసరం.',
    concernHeadache: 'ఊహించని హఠాత్తుగా తీవ్రమైన తలనొప్పి లేదా బలహీనత, స్పృహ కోల్పోవడం, గందరగోళం, జ్వరం, మూర్ఛ లేదా చూపులో మార్పు ఉంటే వెంటనే సహాయం పొందండి.',
    concernFever: 'ఉష్ణోగ్రత, ద్రవపానాలు గమనించండి. తీవ్రమైన లేదా కొనసాగుతున్న జ్వరం, ఊపిరి సమస్య, గందరగోళం, దురద లేదా నిర్జలీకరణ ఉంటే త్వరగా పరీక్షించుకోండి.',
    concernBreathing: 'ఉపిరి తితివి త్వరగా worsen కావచ్చు; ఊపిరి తీసుకోవడం కష్టమైతే, ఛాతి నొప్పి లేదా నల్లని నెല്ലం ఉంటే అత్యవసర సహాయం పొందండి.',
    concernPain: 'పెరుగుతున్న లేదా తీవ్రమైన నొప్పికి త్వరగా పరీక్ష అవసరం కావచ్చు, ముఖ్యంగా హఠాత్తుగా ఉంటే లేదా స్పృహ కోల్పోవడం, రక్తస్రావం, జ్వరం లేదా బలహీనత ఉంటే.',
    concernDigestive: 'నిర్జలీకరణ, పదేపదే వాంతులు, వాంతిలో లేదా మలంలో రక్తం, తీవ్రమైన ఉదర నొప్పి లేదా ద్రవపదార్థాలు удержుకోలేకపోతే గమనించండి.',
    concernGeneral: 'లక్షణాలు తగ్గుతున్నాయా లేదా పెరుగుతున్నాయా గమనించండి; ఈ సారాంశాన్ని అర్హత కలిగిన ఆరోగ్య నిపుణుడితో పంచుకోండి.',
  },
}

const EMERGENCY_PATTERNS = [
  /\b(chest pain|severe pain|difficulty breathing|trouble breathing|cannot breathe|can.t breathe|shortness of breath|unconscious|not waking|heavy bleeding|severe bleeding|stroke|face droop|sudden weakness|seizure|convulsion|blue lips|serious injury|poisoning|overdose|severe allergic reaction)\b/i,
  /(सीने में दर्द|छाती में दर्द|असहनीय दर्द|बहुत तेज दर्द|सांस लेने में तकलीफ|साँस लेने में तकलीफ|सांस नहीं|बेहोश|होश नहीं|बहुत खून|तेज खून|दौरा|अचानक कमजोरी|चेहरा टेढ़ा|ज़हर|जहर)/u,
  /(ఛాతి నొప్పి|గుండె నొప్పి|తీవ్రమైన నొప్పి|తీవ్ర నొప్పి|ఊపిరి ఆడటం లేదు|శ్వాస తీసుకోవడం కష్టం|శ్వాస తీసుకోలేక|స్పృహ లేదు|అపస్మారక|ఎక్కువ రక్తస్రావం|తీవ్రమైన రక్తస్రావం|మూర్ఛ|పక్షవాతం|ఆకస్మిక బలహీనత|విషం)/u,
  /\b(chest noppi|oopiri aadatam ledu|swasam teesukovadam kastam|spruha ledu|fits|severe bleeding)\b/i,
]

function isEmergency(text) {
  return EMERGENCY_PATTERNS.some((pattern) => pattern.test(text))
    || ADDITIONAL_EMERGENCY_PATTERNS.some((pattern) => pattern.test(text))
}

function extractDuration(text, language) {
  const localePattern = INTAKE_PATTERNS[language]?.duration
  if (localePattern) return text.match(localePattern)?.[0]?.trim() || ''

  const patterns = [
    /\b(?:(?:for|since|from|starting|started|beginning|began)\s+)?(?:(?:the\s+)?(?:last|past|about|around)\s+)?(?:a\s+few|a\s+couple\s+of|a|an|\d+|one|two|three|four|five|six|seven|few|several)\s+(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?)(?:\s+ago)?\b/i,
    /\b(?:since|from|starting|started|beginning|began)\s+(?:yesterday|today|this morning|this afternoon|last night|last week|this week|last month|this month)\b/i,
    /(?:\d+|एक|दो|तीन|चार|पाँच|पांच|कुछ)\s*(?:दिन|दिनों|हफ्ते|हफ्तों|सप्ताह|महीने|महीनों|साल|वर्ष)\s*से/u,
    /(?:कल|आज|पिछले हफ्ते|पिछले महीने)\s*से/u,
    /(?:\d+|ఒక|రెండు|మూడు|నాలుగు|ఐదు|కొన్ని)\s*(?:రోజు|రోజులు|వారం|వారాలు|నెల|నెలలు|సంవత్సరం|సంవత్సరాలు)\s*(?:గా|నుంచి)/u,
    /(?:నిన్న|ఈరోజు|గత వారం|గత నెల)\s*(?:నుంచి|గా)/u,
  ]
  return patterns.map((pattern) => text.match(pattern)?.[0]).find(Boolean)?.trim() || ''
}

function extractSeverity(text, language) {
  const localePattern = INTAKE_PATTERNS[language]?.severity
  if (localePattern) return text.match(localePattern)?.[0] || ''

  const match = text.match(/\b(?:mild|moderate|severe|slight|minor|intense|very painful|extremely painful)\b|हल्का|हल्की|मध्यम|गंभीर|तेज|असहनीय|స్వల్పం|మధ్యస్థం|తీవ్రం|చాలా తీవ్రం/iu)
  return match?.[0] || ''
}

function isEducationQuestion(text) {
  return /\b(what can you do|how does this work|what is voice sahay|healthcare advice|general health|prepare for (a )?doctor|what should i take|what medicine|what medication|which medicine|medicine should i|medication should i|medicine for)\b/i.test(text)
    || /(आप क्या कर|कैसे मदद|कौन सी दवा|कौनसी दवा|कौन सी दवाई|डॉक्टर के लिए तैयारी)/u.test(text)
    || /(మీరు ఏమి చేయ|ఎలా సహాయం|ఏ మందు|ఏ ఔషధం|డాక్టర్ కోసం సిద్ధం)/u.test(text)
}

function isGreeting(text) {
  return /^(?:hi+|hello+|hey+|good morning|good afternoon|good evening|namaste|namaskar|नमस्ते|नमस्कार|हैलो|हाय|నమస్కారం|నమస్తే|హలో|హాయ్)[.!?,।॥\s]*$/iu.test(text.trim())
}

function getConcerns(symptoms, severity, language) {
  const copy = COPY[language] || COPY.en
  const text = `${symptoms} ${severity}`.toLowerCase()
  const concerns = []

  if (ADDITIONAL_COPY[language]) {
    return [isEmergency(text) ? copy.concernEmergency : copy.concernGeneral]
  }

  if (/chest pain|difficulty breathing|trouble breathing|cannot breathe|shortness of breath|unconscious|severe bleeding|seizure|stroke|poisoning|overdose|सीने में दर्द|सांस लेने में तकलीफ|बेहोश|دौरा|ఛాతి నొప్పి|ఉపిరి|స్పృహ లేదు|మూర్ఛ/u.test(text)) {
    concerns.push(copy.concernEmergency)
  }
  if (/headache|head pain|migraine|सिरदर्द|తలనొప్పి/u.test(text)) concerns.push(copy.concernHeadache)
  if (/fever|temperature|bukum|bukhar|बुखार|తాపం|జ్వరం|వ్యాధి జ్వరం/u.test(text)) concerns.push(copy.concernFever)
  if (/breath|breathing|asthma|cough|sobbing|सांस|खांसी|ఉపిరి|శ్వాస|దగ్గు/u.test(text)) concerns.push(copy.concernBreathing)
  if (/pain|hurt|ache|दर्द|నొప్పి/u.test(text) && !/headache|head pain|సిర|తలనొప్పి/u.test(text)) concerns.push(copy.concernPain)
  if (/vomit|nausea|stomach|abdominal|diarrhea|loose motion|उल्टी|पेट|दस्त|వాంతి|ఉదర|విరేచన/u.test(text)) concerns.push(copy.concernDigestive)
  if (!concerns.length) concerns.push(copy.concernGeneral)

  return concerns
}

function askForMissingDetail(intake, language) {
  const copy = COPY[language] || COPY.en
  if (!intake.duration) {
    const updatedIntake = { ...intake, step: 'duration' }
    return { text: copy.duration, spokenText: copy.duration, intake: updatedIntake }
  }
  if (!intake.severity) {
    const updatedIntake = { ...intake, step: 'severity' }
    return { text: copy.severity, spokenText: copy.severity, intake: updatedIntake }
  }
  return makeSummary(intake, language)
}

function makeSummary(intake, language) {
  const copy = COPY[language]
  const summary = {
    symptoms: intake.symptoms,
    duration: intake.duration,
    severity: intake.severity,
    concerns: getConcerns(intake.symptoms, intake.severity, language),
    urgent: /severe|extreme|intense|असहनीय|गंभीर|తీవ్ర|చాలా తీవ్రం/iu.test(intake.severity),
    labels: {
      summaryTitle: copy.summaryTitle,
      symptoms: copy.symptoms,
      duration: copy.durationLabel,
      severity: copy.severityLabel,
      concernsTitle: copy.concernsTitle,
      careTitle: copy.careTitle,
      careGeneral: copy.careGeneral,
      emergencyCare: copy.emergencyCare,
      findHospital: copy.findHospital,
      emergencyNumber: copy.emergencyNumber,
      ambulanceNumber: copy.ambulanceNumber,
    },
  }
  const concernText = summary.concerns.join(' ')
  const careText = summary.urgent ? copy.emergencyCare : copy.careGeneral
  const spokenText = `${copy.summaryIntro} ${copy.symptoms}: ${summary.symptoms}. ${copy.durationLabel}: ${summary.duration}. ${copy.severityLabel}: ${summary.severity}. ${copy.concernsTitle}: ${concernText} ${copy.careTitle}: ${careText} ${copy.closing}`
  return {
    text: copy.summaryIntro,
    spokenText,
    summary,
    intake: null,
  }
}

export function getAssistantReply(text, language, intake = null) {
  const copy = COPY[language] || COPY.en
  if (isEmergency(text)) {
    return { text: copy.emergency, spokenText: copy.emergency, emergency: true, intake: null }
  }

  if (isGreeting(text)) {
    return intake
      ? askForMissingDetail(intake, language)
      : { text: copy.unclear, spokenText: copy.unclear, intake: null }
  }

  if (intake?.step === 'duration') {
    return askForMissingDetail({
      ...intake,
      duration: extractDuration(text, language) || text.trim(),
      severity: intake.severity || extractSeverity(text, language),
    }, language)
  }

  if (intake?.step === 'severity') {
    return makeSummary({ ...intake, severity: extractSeverity(text, language) || text.trim() }, language)
  }

  if (isEducationQuestion(text)) {
    return { text: copy.education, spokenText: copy.education, intake: null }
  }

  const symptomText = text.trim()
  if (!symptomText || /^(I would like to describe a symptom|मैं अपने लक्षण के बारे में बताना चाहता\/चाहती हूँ|నా లక్షణం గురించి చెప్పాలనుకుంటున్నాను)$/u.test(symptomText)) {
    return { text: copy.unclear, spokenText: copy.unclear, intake: null }
  }

  return askForMissingDetail({
    symptoms: symptomText,
    duration: extractDuration(symptomText, language),
    severity: extractSeverity(symptomText, language),
  }, language)
}
