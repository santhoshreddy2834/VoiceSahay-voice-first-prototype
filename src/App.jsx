import { useEffect, useRef, useState } from 'react'
import { getAssistantReply, LANGUAGES } from './data/assistant.js'
import { ADDITIONAL_COPY, ADDITIONAL_UI_COPY, EMERGENCY_DESCRIPTIONS } from './data/additionalLanguages.js'
import { findSpeechVoice } from './data/speech.js'
import Icon from './components/Icon.jsx'
import MessageBubble from './components/MessageBubble.jsx'
import './Healthcare.css'

const COPY = {
  en: {
    tagline: 'Your Voice-First Healthcare Companion',
    welcome: 'Healthcare, in your language.',
    intro: 'Tell me your symptoms. I’ll ask how many days they have been happening, then help you find nearby hospitals and prepare a detailed summary to share.',
    start: 'Start speaking',
    listening: 'Listening…',
    ready: 'Tap the microphone and speak naturally',
    type: 'Or type what you are feeling',
    input: 'Describe a symptom or ask a question…',
    send: 'Send message',
    newChat: 'New conversation',
    stop: 'Stop speaking',
    conversation: 'Your conversation',
    chatTitle: 'Let’s take it one step at a time.',
    statusListening: 'Listening… your words will appear here to review.',
    privacy: 'Your health details stay in this browser session. Voice input uses your browser’s speech service; its data handling depends on that browser.',
    disclaimer: 'VoiceSahay is a demo assistant, not a doctor. It does not diagnose or prescribe. For medical advice, speak with a qualified healthcare professional.',
    navigation: 'Healthcare navigation',
    navigationDesc: 'Know where to start',
    demo: 'DEMONSTRATION ONLY',
    navItem: 'Nearby hospitals and clinics',
    navCopy: 'Allow location access in the map below to search nearby healthcare services. VoiceSahay cannot verify listings or availability.',
    education: 'Helpful to know',
    educationTitle: 'Preparing for a health visit',
    educationCopy: 'Note what you noticed, when it began, how it has changed, and any questions you want to ask. Share these details with a qualified healthcare professional.',
    history: 'Recent conversations',
    noHistory: 'Conversations appear here when you start a new one. History stays only while this page is open.',
    micUnavailable: 'Voice input is not supported in this browser. You can type instead.',
    nothingHeard: 'No speech detected. Please try again or type your message.',
    micDenied: 'Microphone access was blocked. Allow it in your browser settings, or type instead.',
    micNoDevice: 'No microphone is available. Connect a microphone or type your message.',
    micNetwork: 'The browser speech service could not connect. Check your internet connection and try again.',
    micLanguage: 'Speech recognition is not available for this language in your browser. Choose another language or type your message.',
    micError: 'Voice input stopped. Try again or type your message.',
    micSecureContext: 'Microphone access requires HTTPS or localhost. Open this page over a secure connection and try again.',
    typedTranscript: 'You can review and edit the transcript before sending.',
    readAloud: 'Listen to this response',
    speaking: 'Speaking…',
    speechVoiceUnavailable: 'No text-to-speech voice for this language is installed in your browser or device. Add one in speech settings; the written reply is still available.',
    disclaimerShort: 'Demo only · Not medical advice',
    shareTranscript: 'Share summary as a message',
    transcriptShared: 'Your summary is ready to share.',
    transcriptCopied: 'Summary copied. Paste it into a message to send it.',
    transcriptShareError: 'Could not share or copy the summary. Please try again.',
    locationUnavailable: 'Your location was unavailable. Opening a general nearby-doctor search instead.',
    locationPopupBlocked: 'Your browser blocked the map. Allow pop-ups and try again.',
    doctorSearchSpoken: 'I opened a nearby healthcare search in Google Maps. When available, listings show names, addresses, phone numbers, and hours. I cannot verify those details, so please call the clinic to confirm before travelling.',
    locationPrivacy: 'If you allow location access, your approximate location is used to open a Google Maps search. Provider listings and details are supplied by Google Maps and are not verified by VoiceSahay. Sharing the map link may also share your approximate location.',
    mapTitle: 'Nearby healthcare services',
    mapDescription: 'Allow location access to view hospitals, clinics, doctors, and pharmacies on the map.',
    mapLocation: 'Use my location',
    mapLoading: 'Finding nearby services…',
    mapProvider: 'Map and listings by Google Maps · verify details before travelling.',
    mapLocationLabel: 'Approximate location',
    mapUnavailable: 'Location is unavailable. Showing a general nearby search instead.',
    mapSecureContext: 'Location access requires HTTPS or localhost. Open this page over a secure connection and try again.',
    mapPermissionDenied: 'Location permission was denied. Allow location access for this site in your browser and device settings, then try again.',
    mapPositionUnavailable: 'Your device could not determine your location. Turn on Location Services and check your network, then try again.',
    mapTimeout: 'Finding your location took too long. Check your location settings and try again.',
    mapUnsupported: 'This browser does not support location access.',
    hospitals: 'Hospitals',
    clinics: 'Clinics',
    doctors: 'Doctors',
    pharmacies: 'Pharmacies',
    mapOpen: 'Open in Google Maps',
    healthcareEmergency: 'Emergency services in India',
    ...EMERGENCY_DESCRIPTIONS.en,
    locationPermission: 'Your location is only used after you tap the button. The browser will ask for permission.',
    browserSpeechNote: 'Choose your spoken language above. Recognition and voice availability depend on your browser.',
    findHospital: 'Find nearby hospitals',
    user: 'You',
    urgent: 'Urgent',
    summaryAria: 'Symptom summary',
  },
  hi: {
    tagline: 'आपका आवाज़-आधारित स्वास्थ्य साथी',
    welcome: 'आपकी भाषा में स्वास्थ्य सहायता।',
    intro: 'अपने लक्षण बताएँ। मैं पूछूँगा कि यह कितने दिनों से है, फिर पास के अस्पताल खोजने और साझा करने के लिए विस्तृत सारांश बनाने में मदद करूँगा।',
    start: 'बोलना शुरू करें',
    listening: 'सुन रहा/रही हूँ…',
    ready: 'माइक दबाकर स्वाभाविक रूप से बोलें',
    type: 'या अपनी परेशानी लिखें',
    input: 'लक्षण बताएँ या सवाल पूछें…',
    send: 'संदेश भेजें',
    newChat: 'नई बातचीत',
    stop: 'बोलना रोकें',
    conversation: 'आपकी बातचीत',
    chatTitle: 'आइए, एक-एक कदम करके बात करें।',
    statusListening: 'सुन रहा/रही हूँ… आपके शब्द यहाँ दिखेंगे।',
    privacy: 'आपकी स्वास्थ्य जानकारी इसी ब्राउज़र सत्र में रहती है। आवाज़ के लिए ब्राउज़र की सेवा इस्तेमाल होती है; डेटा का प्रबंधन ब्राउज़र पर निर्भर करता है।',
    disclaimer: 'VoiceSahay एक डेमो सहायक है, डॉक्टर नहीं। यह बीमारी का निदान या दवा नहीं बताता। चिकित्सा सलाह के लिए योग्य स्वास्थ्यकर्मी से बात करें।',
    navigation: 'स्वास्थ्य सेवा की जानकारी',
    navigationDesc: 'कहाँ से शुरुआत करें',
    demo: 'केवल प्रदर्शन के लिए',
    navItem: 'आस-पास के अस्पताल और क्लिनिक',
    navCopy: 'नक्शे पर आस-पास की स्वास्थ्य सेवाएँ देखने के लिए नीचे स्थान की अनुमति दें। VoiceSahay सूची या उपलब्धता की पुष्टि नहीं करता।',
    education: 'काम की जानकारी',
    educationTitle: 'स्वास्थ्य केंद्र जाने की तैयारी',
    educationCopy: 'क्या महसूस हुआ, कब शुरू हुआ, इसमें क्या बदलाव आया और कौन से सवाल पूछने हैं—इन्हें लिख लें। ये बातें योग्य स्वास्थ्यकर्मी को बताएँ।',
    history: 'पिछली बातचीत',
    noHistory: 'नई बातचीत शुरू करने पर वह यहाँ दिखेगी। इतिहास केवल यह पेज खुला रहने तक रहता है।',
    micUnavailable: 'इस ब्राउज़र में आवाज़ से लिखना उपलब्ध नहीं है। आप टाइप कर सकते हैं।',
    nothingHeard: 'आवाज़ नहीं मिली। फिर से कोशिश करें या लिखें।',
    micDenied: 'माइक की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें या लिखें।',
    micNoDevice: 'माइक्रोफ़ोन उपलब्ध नहीं है। माइक्रोफ़ोन जोड़ें या अपना संदेश लिखें।',
    micNetwork: 'ब्राउज़र की आवाज़ सेवा से कनेक्ट नहीं हो पाया। इंटरनेट जाँचकर फिर कोशिश करें।',
    micLanguage: 'इस ब्राउज़र में इस भाषा के लिए आवाज़ पहचान उपलब्ध नहीं है। दूसरी भाषा चुनें या लिखें।',
    micError: 'आवाज़ से लिखना रुक गया। फिर से कोशिश करें या लिखें।',
    micSecureContext: 'माइक्रोफ़ोन के लिए HTTPS या localhost ज़रूरी है। इस पेज को सुरक्षित कनेक्शन पर खोलकर फिर कोशिश करें।',
    typedTranscript: 'भेजने से पहले लिखे हुए शब्द जाँच और बदल सकते हैं।',
    readAloud: 'जवाब सुनें',
    speaking: 'बोल रहा/रही हूँ…',
    speechVoiceUnavailable: 'इस भाषा की आवाज़ आपके ब्राउज़र या डिवाइस में उपलब्ध नहीं है। स्पीच सेटिंग में आवाज़ जोड़ें; लिखित जवाब यहाँ है।',
    disclaimerShort: 'डेमो · चिकित्सा सलाह नहीं',
    shareTranscript: 'सारांश संदेश के रूप में साझा करें',
    transcriptShared: 'आपका सारांश साझा करने के लिए तैयार है।',
    transcriptCopied: 'सारांश कॉपी हो गया। भेजने के लिए इसे संदेश में पेस्ट करें।',
    transcriptShareError: 'सारांश साझा या कॉपी नहीं हो सका। कृपया फिर कोशिश करें।',
    locationUnavailable: 'आपकी जगह नहीं मिल सकी। इसके बजाय पास के डॉक्टरों की सामान्य खोज खोल रहे हैं।',
    locationPopupBlocked: 'ब्राउज़र ने मैप नहीं खोला। पॉप-अप की अनुमति देकर फिर कोशिश करें।',
    doctorSearchSpoken: 'मैंने Google Maps में पास की स्वास्थ्य सेवाओं की खोज खोली है। उपलब्ध होने पर वहाँ नाम, पता, फ़ोन नंबर और समय दिख सकते हैं। मैं इन विवरणों की पुष्टि नहीं कर सकता, इसलिए जाने से पहले फ़ोन करके पूछें।',
    locationPrivacy: 'स्थान की अनुमति देने पर, Google Maps खोज खोलने के लिए आपके अनुमानित स्थान का उपयोग होगा। डॉक्टरों की सूची और विवरण Google Maps से आते हैं; VoiceSahay उनकी पुष्टि नहीं करता। मैप लिंक साझा करने पर आपका अनुमानित स्थान भी साझा हो सकता है।',
    mapTitle: 'आस-पास की स्वास्थ्य सेवाएँ',
    mapDescription: 'नक्शे पर अस्पताल, क्लिनिक, डॉक्टर और फ़ार्मेसी देखने के लिए स्थान की अनुमति दें।',
    mapLocation: 'मेरी जगह का उपयोग करें',
    mapLoading: 'आस-पास की सेवाएँ खोज रहे हैं…',
    mapProvider: 'नक्शा और सूची Google Maps से हैं · जाने से पहले जानकारी की पुष्टि करें।',
    mapLocationLabel: 'अनुमानित जगह',
    mapUnavailable: 'जगह उपलब्ध नहीं है। इसके बजाय सामान्य आस-पास की खोज दिखाई जा रही है।',
    mapSecureContext: 'स्थान की अनुमति के लिए HTTPS या localhost ज़रूरी है। इस पेज को सुरक्षित कनेक्शन पर खोलकर फिर कोशिश करें।',
    mapPermissionDenied: 'स्थान की अनुमति नहीं मिली। ब्राउज़र और डिवाइस सेटिंग में इस साइट के लिए स्थान की अनुमति दें, फिर कोशिश करें।',
    mapPositionUnavailable: 'डिवाइस आपकी जगह नहीं ढूँढ सका। Location Services चालू करें और नेटवर्क जाँचकर फिर कोशिश करें।',
    mapTimeout: 'जगह ढूँढने में बहुत समय लगा। स्थान सेटिंग जाँचकर फिर कोशिश करें।',
    mapUnsupported: 'यह ब्राउज़र स्थान की सुविधा का समर्थन नहीं करता।',
    hospitals: 'अस्पताल',
    clinics: 'क्लिनिक',
    doctors: 'डॉक्टर',
    pharmacies: 'फ़ार्मेसी',
    mapOpen: 'Google Maps में खोलें',
    healthcareEmergency: 'भारत में आपातकालीन सेवाएँ',
    ...EMERGENCY_DESCRIPTIONS.hi,
    locationPermission: 'जगह का उपयोग केवल बटन दबाने के बाद होगा। ब्राउज़र अनुमति माँगेगा।',
    browserSpeechNote: 'ऊपर अपनी बोली जाने वाली भाषा चुनें। आवाज़ पहचान और आवाज़ की उपलब्धता ब्राउज़र पर निर्भर करती है।',
    findHospital: 'पास के अस्पताल खोजें',
    user: 'आप',
    urgent: 'तुरंत सहायता',
    summaryAria: 'लक्षणों का सारांश',
  },
  te: {
    tagline: 'మీ వాయిస్ ఆరోగ్య సహచరుడు',
    welcome: 'మీ భాషలో ఆరోగ్య సహాయం.',
    intro: 'మీ లక్షణాలను చెప్పండి. అవి ఎన్ని రోజులుగా ఉన్నాయో అడిగి, సమీప ఆసుపత్రులను కనుగొనడంలో మరియు పంచుకోవడానికి వివరమైన సారాంశం తయారు చేయడంలో సహాయం చేస్తాను.',
    start: 'మాట్లాడటం ప్రారంభించండి',
    listening: 'వింటున్నాను…',
    ready: 'మైక్ నొక్కి సహజంగా మాట్లాడండి',
    type: 'లేదా మీ సమస్యను టైప్ చేయండి',
    input: 'లక్షణం వివరించండి లేదా ప్రశ్న అడగండి…',
    send: 'సందేశం పంపండి',
    newChat: 'కొత్త సంభాషణ',
    stop: 'మాట్లాడటం ఆపండి',
    conversation: 'మీ సంభాషణ',
    chatTitle: 'ఒక్కో విషయం నెమ్మదిగా తెలుసుకుందాం.',
    statusListening: 'వింటున్నాను… మీ మాటలు ఇక్కడ కనిపిస్తాయి.',
    privacy: 'మీ ఆరోగ్య వివరాలు ఈ బ్రౌజర్ సెషన్‌లోనే ఉంటాయి. వాయిస్ ఇన్‌పుట్ బ్రౌజర్ సేవను ఉపయోగిస్తుంది; డేటా విధానం బ్రౌజర్‌పై ఆధారపడి ఉంటుంది.',
    disclaimer: 'VoiceSahay ఒక డెమో సహాయకుడు, వైద్యుడు కాదు. రోగ నిర్ధారణ లేదా మందుల సూచన ఇవ్వదు. వైద్య సలహా కోసం అర్హత కలిగిన ఆరోగ్య నిపుణుడిని సంప్రదించండి.',
    navigation: 'ఆరోగ్య సేవల సమాచారం',
    navigationDesc: 'ఎక్కడ ప్రారంభించాలి',
    demo: 'ప్రదర్శన కోసం మాత్రమే',
    navItem: 'సమీప ఆసుపత్రులు మరియు క్లినిక్‌లు',
    navCopy: 'మ్యాప్‌లో సమీప ఆరోగ్య సేవలను చూడటానికి దిగువన స్థాన అనుమతి ఇవ్వండి. VoiceSahay జాబితాలు లేదా లభ్యతను నిర్ధారించదు.',
    education: 'తెలుసుకోవాల్సిన విషయం',
    educationTitle: 'ఆరోగ్య కేంద్రానికి వెళ్లే ముందు',
    educationCopy: 'మీరు గమనించిన విషయం, ఎప్పుడు మొదలైంది, ఎలా మారింది, అడగాలనుకున్న ప్రశ్నలను రాసుకోండి. ఈ వివరాలను అర్హత కలిగిన ఆరోగ్య నిపుణుడితో పంచుకోండి.',
    history: 'ఇటీవలి సంభాషణలు',
    noHistory: 'కొత్త సంభాషణ ప్రారంభించినప్పుడు ఇక్కడ కనిపిస్తుంది. ఈ పేజీ తెరిచి ఉన్నంతవరకే చరిత్ర ఉంటుంది.',
    micUnavailable: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. టైప్ చేయవచ్చు.',
    nothingHeard: 'మాట వినిపించలేదు. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.',
    micDenied: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్‌లలో అనుమతించండి లేదా టైప్ చేయండి.',
    micNoDevice: 'మైక్రోఫోన్ అందుబాటులో లేదు. మైక్రోఫోన్‌ను కనెక్ట్ చేయండి లేదా సందేశాన్ని టైప్ చేయండి.',
    micNetwork: 'బ్రౌజర్ వాయిస్ సేవకు కనెక్ట్ కాలేదు. ఇంటర్నెట్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    micLanguage: 'ఈ బ్రౌజర్‌లో ఈ భాషకు వాయిస్ గుర్తింపు అందుబాటులో లేదు. మరో భాషను ఎంచుకోండి లేదా టైప్ చేయండి.',
    micError: 'వాయిస్ ఇన్‌పుట్ ఆగింది. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.',
    micSecureContext: 'మైక్రోఫోన్‌కు HTTPS లేదా localhost అవసరం. ఈ పేజీని సురక్షిత కనెక్షన్‌లో తెరిచి మళ్లీ ప్రయత్నించండి.',
    typedTranscript: 'పంపే ముందు వాయిస్ టెక్స్ట్‌ను సరిచూసి మార్చవచ్చు.',
    readAloud: 'ఈ సమాధానం వినండి',
    speaking: 'మాట్లాడుతోంది…',
    speechVoiceUnavailable: 'ఈ భాషకు వాయిస్ మీ బ్రౌజర్ లేదా పరికరంలో లేదు. స్పీచ్ సెట్టింగ్‌లలో వాయిస్‌ను జోడించండి; రాత సమాధానం ఇక్కడ ఉంది.',
    disclaimerShort: 'డెమో · వైద్య సలహా కాదు',
    shareTranscript: 'సారాంశాన్ని సందేశంగా పంచుకోండి',
    transcriptShared: 'మీ సారాంశం పంచుకోవడానికి సిద్ధంగా ఉంది.',
    transcriptCopied: 'సారాంశం కాపీ అయింది. పంపడానికి సందేశంలో పేస్ట్ చేయండి.',
    transcriptShareError: 'సారాంశాన్ని పంచుకోవడం లేదా కాపీ చేయడం సాధ్యం కాలేదు. మళ్లీ ప్రయత్నించండి.',
    locationUnavailable: 'మీ స్థానాన్ని పొందలేకపోయాం. బదులుగా సమీప వైద్యుల సాధారణ శోధనను తెరుస్తున్నాం.',
    locationPopupBlocked: 'బ్రౌజర్ మ్యాప్‌ను నిరోధించింది. పాప్-అప్‌లను అనుమతించి మళ్లీ ప్రయత్నించండి.',
    doctorSearchSpoken: 'Google Maps‌లో సమీప ఆరోగ్య సేవల శోధనను తెరిచాను. అందుబాటులో ఉంటే, అక్కడ పేర్లు, చిరునామాలు, ఫోన్ నంబర్లు, సమయాలు కనిపిస్తాయి. ఈ వివరాలను నేను నిర్ధారించలేను, కాబట్టి వెళ్లే ముందు ఫోన్ చేసి నిర్ధారించండి.',
    locationPrivacy: 'మీరు స్థాన అనుమతి ఇస్తే, Google Maps శోధనను తెరవడానికి మీ సుమారు స్థానాన్ని ఉపయోగిస్తాం. వైద్యుల జాబితా, వివరాలు Google Maps నుంచి వస్తాయి; VoiceSahay వాటిని నిర్ధారించదు. మ్యాప్ లింక్‌ను పంచుకుంటే మీ సుమారు స్థానం కూడా పంచబడవచ్చు.',
    mapTitle: 'సమీప ఆరోగ్య సేవలు',
    mapDescription: 'మ్యాప్‌లో ఆసుపత్రులు, క్లినిక్‌లు, వైద్యులు, ఫార్మసీలను చూడటానికి స్థాన అనుమతి ఇవ్వండి.',
    mapLocation: 'నా స్థానాన్ని ఉపయోగించండి',
    mapLoading: 'సమీప సేవలను వెతుకుతున్నాం…',
    mapProvider: 'మ్యాప్, జాబితాలు Google Maps‌వి · వెళ్లే ముందు వివరాలను నిర్ధారించండి.',
    mapLocationLabel: 'సుమారు స్థానం',
    mapUnavailable: 'స్థానం అందుబాటులో లేదు. బదులుగా సాధారణ సమీప శోధనను చూపిస్తున్నాం.',
    mapSecureContext: 'స్థాన అనుమతికి HTTPS లేదా localhost అవసరం. ఈ పేజీని సురక్షిత కనెక్షన్‌లో తెరిచి మళ్లీ ప్రయత్నించండి.',
    mapPermissionDenied: 'స్థాన అనుమతి నిరాకరించబడింది. బ్రౌజర్, పరికర సెట్టింగ్‌లలో ఈ సైట్‌కు స్థాన అనుమతి ఇచ్చి మళ్లీ ప్రయత్నించండి.',
    mapPositionUnavailable: 'మీ పరికరం స్థానాన్ని గుర్తించలేకపోయింది. Location Services ఆన్ చేసి, నెట్‌వర్క్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    mapTimeout: 'స్థానాన్ని గుర్తించడానికి ఎక్కువ సమయం పట్టింది. స్థాన సెట్టింగ్‌లను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    mapUnsupported: 'ఈ బ్రౌజర్ స్థాన సదుపాయానికి మద్దతు ఇవ్వదు.',
    hospitals: 'ఆసుపత్రులు',
    clinics: 'క్లినిక్‌లు',
    doctors: 'వైద్యులు',
    pharmacies: 'ఫార్మసీలు',
    mapOpen: 'Google Maps‌లో తెరవండి',
    healthcareEmergency: 'భారతదేశ అత్యవసర సేవలు',
    ...EMERGENCY_DESCRIPTIONS.te,
    locationPermission: 'బటన్ నొక్కిన తర్వాత మాత్రమే మీ స్థానాన్ని ఉపయోగిస్తాం. బ్రౌజర్ అనుమతి అడుగుతుంది.',
    browserSpeechNote: 'పై భాగంలో మీరు మాట్లాడే భాషను ఎంచుకోండి. వాయిస్ గుర్తింపు, ప్లేబ్యాక్ బ్రౌజర్‌పై ఆధారపడి ఉంటాయి.',
    findHospital: 'సమీప ఆసుపత్రులను కనుగొనండి',
    user: 'మీరు',
    urgent: 'అత్యవసరం',
    summaryAria: 'లక్షణాల సారాంశం',
  },
}

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

function getPageCopy(language) {
  return {
    ...COPY.en,
    ...(COPY[language] || {}),
    ...(ADDITIONAL_COPY[language] || {}),
    ...(ADDITIONAL_UI_COPY[language] || {}),
    ...(EMERGENCY_DESCRIPTIONS[language] || {}),
  }
}

function App() {
  const [language, setLanguage] = useState('en')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const [history, setHistory] = useState([])
  const [doctorSearchUrl, setDoctorSearchUrl] = useState('')
  const [mapEmbedUrl, setMapEmbedUrl] = useState('')
  const [mapOpenUrl, setMapOpenUrl] = useState('')
  const [locationLabel, setLocationLabel] = useState('')
  const [locationMessage, setLocationMessage] = useState('')
  const [mapLoading, setMapLoading] = useState(false)
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [recognitionAvailable] = useState(() => Boolean(window.SpeechRecognition || window.webkitSpeechRecognition))
  const [speechVoices, setSpeechVoices] = useState(() => window.speechSynthesis?.getVoices() || [])
  const [speakingId, setSpeakingId] = useState(null)
  const recognitionRef = useRef(null)
  const listeningRef = useRef(false)
  const responseTimeoutRef = useRef(null)
  const recognitionRestartRef = useRef(null)
  const transcriptRef = useRef(null)
  const messageListRef = useRef(null)
  const intakeRef = useRef(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return undefined

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.maxAlternatives = 1
    recognitionRef.current = recognition
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results, (result) => result[0]?.transcript || '')
        .filter(Boolean)
        .join(' ')
        .trim()
      if (transcript) {
        setDraft(transcript)
        setStatusMessage('')
      }
    }
    recognition.onerror = (event) => {
      if (event.error === 'aborted' || event.error === 'no-speech') return
      listeningRef.current = false
      if (recognitionRestartRef.current) {
        window.clearTimeout(recognitionRestartRef.current)
        recognitionRestartRef.current = null
      }
      setStatus('idle')
      const currentCopy = getPageCopy(language)
      const errorMessages = {
        'not-allowed': currentCopy.micDenied,
        'service-not-allowed': currentCopy.micDenied,
        'audio-capture': currentCopy.micNoDevice,
        network: currentCopy.micNetwork,
        'language-not-supported': currentCopy.micLanguage,
      }
      setStatusMessage(errorMessages[event.error] || currentCopy.micError)
    }
    recognition.onend = () => {
      if (listeningRef.current) {
        recognitionRestartRef.current = window.setTimeout(() => {
          recognitionRestartRef.current = null
          if (!listeningRef.current) return
          try {
            recognition.start()
          } catch {
            listeningRef.current = false
            setStatus('idle')
            setStatusMessage(getPageCopy(language).micError)
          }
        }, 150)
        return
      }
      setStatus((current) => current === 'listening' ? 'idle' : current)
    }

    return () => {
      if (recognitionRestartRef.current) {
        window.clearTimeout(recognitionRestartRef.current)
        recognitionRestartRef.current = null
      }
      recognition.abort()
      listeningRef.current = false
      recognitionRef.current = null
      if (responseTimeoutRef.current) window.clearTimeout(responseTimeoutRef.current)
      window.speechSynthesis?.cancel()
    }
  }, [language])

  useEffect(() => {
    const synthesis = window.speechSynthesis
    if (!synthesis) return undefined

    const updateVoices = () => setSpeechVoices(synthesis.getVoices())
    updateVoices()
    synthesis.addEventListener('voiceschanged', updateVoices)
    return () => synthesis.removeEventListener('voiceschanged', updateVoices)
  }, [])

  useEffect(() => {
    if (messages.length) {
      messageListRef.current?.scrollTo({ top: messageListRef.current.scrollHeight, behavior: 'smooth' })
    }
  }, [messages, status])

  useEffect(() => {
    if (recognitionRef.current) recognitionRef.current.lang = LANGUAGES[language].speechCode
    document.documentElement.lang = LANGUAGES[language].speechCode
    document.documentElement.dir = ['ur', 'ks', 'sd'].includes(language) ? 'rtl' : 'ltr'
  }, [language])

  function changeLanguage(nextLanguage) {
    if (status === 'listening') {
      recognitionRef.current?.stop()
      listeningRef.current = false
      if (recognitionRestartRef.current) {
        window.clearTimeout(recognitionRestartRef.current)
        recognitionRestartRef.current = null
      }
      setStatus('idle')
      setStatusMessage('')
    }
    window.speechSynthesis?.cancel()
    setSpeakingId(null)
    setLanguage(nextLanguage)
  }

  function startListening() {
    if (status === 'processing') return
    if (!window.isSecureContext) {
      setStatusMessage(getPageCopy(language).micSecureContext)
      return
    }
    const recognition = recognitionRef.current
    if (!recognition) {
      setStatusMessage(getPageCopy(language).micUnavailable)
      return
    }
    if (status === 'listening') {
      listeningRef.current = false
      if (recognitionRestartRef.current) {
        window.clearTimeout(recognitionRestartRef.current)
        recognitionRestartRef.current = null
      }
      recognition.stop()
      setStatus('idle')
      setStatusMessage(getPageCopy(language).typedTranscript)
      return
    }
    window.speechSynthesis?.cancel()
    setSpeakingId(null)
    setDraft('')
    setStatusMessage('')
    listeningRef.current = true
    recognition.lang = LANGUAGES[language].speechCode
    try {
      recognition.start()
      setStatus('listening')
    } catch {
      listeningRef.current = false
      setStatus('idle')
      setStatusMessage(getPageCopy(language).micError)
    }
  }

  function submitMessage(text = draft) {
    const content = text.trim()
    if (!content || status === 'processing') return
    if (status === 'listening') {
      listeningRef.current = false
      if (recognitionRestartRef.current) {
        window.clearTimeout(recognitionRestartRef.current)
        recognitionRestartRef.current = null
      }
      recognitionRef.current?.stop()
    }
    window.speechSynthesis?.cancel()
    setSpeakingId(null)
    setStatus('processing')
    setStatusMessage('')
    setDraft('')
    const userMessage = { id: newId(), role: 'user', text: content }
    setMessages((current) => [...current, userMessage])

    responseTimeoutRef.current = window.setTimeout(() => {
      responseTimeoutRef.current = null
      const result = getAssistantReply(content, language, intakeRef.current)
      const assistantMessage = {
        id: newId(),
        role: 'assistant',
        text: result.text,
        spokenText: result.spokenText,
        summary: result.summary,
        languageId: language,
        emergency: result.emergency,
      }
      if (result.intake) {
        intakeRef.current = result.intake
      } else {
        intakeRef.current = null
      }
      setMessages((current) => [...current, assistantMessage])
      setStatus('idle')
      speakMessage(assistantMessage)
    }, 250)
  }

  function speakMessage(message) {
    const messageCopy = getPageCopy(message.languageId || language)
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      setStatusMessage(messageCopy.speechVoiceUnavailable)
      return
    }
    window.speechSynthesis.cancel()
    setSpeakingId(null)
    const responseLanguage = LANGUAGES[message.languageId] || LANGUAGES[language]
    const utterance = new SpeechSynthesisUtterance(message.spokenText || message.text)
    utterance.lang = responseLanguage.speechCode
    const voice = findSpeechVoice(
      [...speechVoices, ...window.speechSynthesis.getVoices()],
      responseLanguage.speechCode,
    )
    if (!voice) {
      setStatusMessage(messageCopy.speechVoiceUnavailable)
      return
    }
    utterance.voice = voice
    utterance.onstart = () => {
      setSpeakingId(message.id)
      setStatusMessage('')
    }
    utterance.onend = () => setSpeakingId(null)
    utterance.onerror = () => {
      setSpeakingId(null)
      setStatusMessage(messageCopy.speechVoiceUnavailable)
    }
    try {
      window.speechSynthesis.speak(utterance)
    } catch {
      setSpeakingId(null)
      setStatusMessage(messageCopy.speechVoiceUnavailable)
    }
  }

  function findNearbyCare(service = 'hospitals') {
    setMapLoading(true)
    setLocationMessage('')
    const showMap = (query, label, coords = null, message = '') => {
      const mapQuery = coords ? `${query} near ${coords.latitude},${coords.longitude}` : `${query} near me`
      const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`
      const openUrl = coords
        ? `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${coords.latitude},${coords.longitude},14z`
        : `https://www.google.com/maps/search/${encodeURIComponent(mapQuery)}`
      setMapEmbedUrl(embedUrl)
      setMapOpenUrl(openUrl)
      setDoctorSearchUrl(openUrl)
      setLocationLabel(label)
      setLocationMessage(message)
      setMapLoading(false)
      speakMessage({
        id: 'nearby-healthcare-search',
        spokenText: coords
          ? copy.doctorSearchSpoken
          : `${message || copy.mapUnavailable} ${copy.doctorSearchSpoken}`,
        languageId: language,
      })
    }

    if (!window.isSecureContext) {
      showMap(service, copy.mapUnavailable, null, copy.mapSecureContext)
      return
    }

    if (!navigator.geolocation) {
      showMap(service, copy.mapUnavailable, null, copy.mapUnsupported)
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        showMap(service, `${copy.mapLocationLabel}: ${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`, coords)
      },
      (error) => {
        const message = error.code === 1
          ? copy.mapPermissionDenied
          : error.code === 3
            ? copy.mapTimeout
            : copy.mapPositionUnavailable
        showMap(service, copy.mapUnavailable, null, message)
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 },
    )
  }

  async function shareTranscript(summary) {
    const conversation = messages.map((message) => {
      const speaker = message.role === 'assistant' ? 'VoiceSahay' : copy.user
      return `${speaker}: ${message.text}`
    }).join('\n')
    const details = [
      'VoiceSahay - Symptom summary',
      `Date: ${new Date().toLocaleString()}`,
      '',
      `${summary.labels.symptoms}: ${summary.symptoms}`,
      `${summary.labels.duration}: ${summary.duration}`,
      `${summary.labels.severity}: ${summary.severity}`,
      `${summary.labels.concernsTitle}: ${summary.concerns.join(' ')}`,
      `${summary.labels.careTitle}: ${summary.urgent ? summary.labels.emergencyCare : summary.labels.careGeneral}`,
      copy.disclaimer,
      doctorSearchUrl ? `${copy.mapTitle}: ${doctorSearchUrl}` : `${copy.mapTitle}: ${copy.mapDescription}`,
      '',
      'Conversation transcript:',
      conversation,
    ].join('\n')

    try {
      if (navigator.share) {
        await navigator.share({ title: 'VoiceSahay symptom summary', text: details })
        setStatusMessage(copy.transcriptShared)
        return
      }
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard sharing is unavailable')
      await navigator.clipboard.writeText(details)
      setStatusMessage(copy.transcriptCopied)
    } catch (error) {
      if (error?.name === 'AbortError') return
      setStatusMessage(copy.transcriptShareError)
    }
  }

  function stopSpeaking() {
    window.speechSynthesis?.cancel()
    setSpeakingId(null)
  }

  function startNewConversation() {
    if (responseTimeoutRef.current) {
      window.clearTimeout(responseTimeoutRef.current)
      responseTimeoutRef.current = null
    }
    if (status === 'listening') recognitionRef.current?.stop()
    listeningRef.current = false
    window.speechSynthesis?.cancel()
    setSpeakingId(null)
    if (messages.length) {
      const firstUserMessage = messages.find((message) => message.role === 'user')
      setHistory((current) => [{
        id: newId(),
        label: firstUserMessage?.text.slice(0, 58) || getPageCopy(language).conversation,
        messages,
      }, ...current].slice(0, 5))
    }
    setMessages([])
    setDraft('')
    setStatus('idle')
    setStatusMessage('')
    intakeRef.current = null
    setDoctorSearchUrl('')
    setMapEmbedUrl('')
    setMapOpenUrl('')
    setLocationLabel('')
    setLocationMessage('')
    setMapLoading(false)
    transcriptRef.current?.focus()
  }

  function restoreConversation(conversation) {
    startNewConversation()
    setMessages(conversation.messages)
    setHistory((current) => current.filter((item) => item.id !== conversation.id))
    intakeRef.current = null
  }

  const copy = getPageCopy(language)
  const isConversation = messages.length > 0

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label={`VoiceSahay · ${copy.welcome}`}>
          <span className="brand-mark"><Icon name="voice" size={23} /></span>
          <span className="brand-copy">
            <strong>VoiceSahay</strong>
            <span>{copy.tagline}</span>
          </span>
        </a>
        <div className="topbar-actions">
          {speakingId && (
            <button type="button" className="stop-speaking" onClick={stopSpeaking}>
              <Icon name="stop" size={17} /> {copy.stop}
            </button>
          )}
          {isConversation && (
            <button type="button" className="new-chat-button" onClick={startNewConversation}>
              <Icon name="plus" size={18} /> <span>{copy.newChat}</span>
            </button>
          )}
          <label className="language-select">
            <Icon name="globe" size={18} />
            <select aria-label="Select language" value={language} onChange={(event) => changeLanguage(event.target.value)}>
              {Object.values(LANGUAGES).map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
            <span className="language-current">{LANGUAGES[language].label}</span>
            <Icon name="chevron" size={15} />
          </label>
        </div>
      </header>

      <main className="main-layout">
        <section className={`conversation-panel ${isConversation ? 'has-conversation' : ''}`} aria-label={copy.welcome}>
          {!isConversation ? (
            <div className="welcome-screen">
              <div className="welcome-copy">
                <span className="eyebrow"><span className="eyebrow-dot" /> {copy.disclaimerShort}</span>
                <h1>{copy.welcome}</h1>
                <p>{copy.intro}</p>
              </div>
              <div className="voice-card">
                <div className="voice-card-top">
                  <span className="voice-card-label">VOICESAHAY</span>
                  <span className={`connection-status ${status === 'listening' ? 'is-listening' : ''}`}>
                    <span /> {status === 'listening' ? copy.listening : copy.ready}
                  </span>
                </div>
                <button
                  type="button"
                  className={`voice-orb ${status === 'listening' ? 'voice-orb-listening' : ''}`}
                  onClick={startListening}
                  disabled={status === 'processing'}
                  aria-label={status === 'listening' ? copy.listening : copy.start}
                  aria-pressed={status === 'listening'}
                >
                  <span className="orb-ring orb-ring-one" />
                  <span className="orb-ring orb-ring-two" />
                  <span className="orb-inner"><Icon name="mic" size={34} /></span>
                </button>
                <strong className="voice-prompt">{status === 'listening' ? copy.listening : copy.start}</strong>
                <span className="voice-hint">{copy.ready}</span>
                <span className="voice-hint language-note">{copy.browserSpeechNote}</span>
                {!recognitionAvailable && <span className="inline-hint">{copy.micUnavailable}</span>}
                <div className="voice-divider"><span>{copy.type}</span></div>
                <form className="composer welcome-composer" onSubmit={(event) => { event.preventDefault(); submitMessage() }}>
                  <label className="sr-only" htmlFor="welcome-message">{copy.input}</label>
                  <input
                    id="welcome-message"
                    ref={transcriptRef}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder={copy.input}
                    disabled={status === 'processing'}
                  />
                  <button type="submit" className="send-button" disabled={!draft.trim() || status === 'processing'} aria-label={copy.send}>
                    <Icon name="send" size={19} />
                  </button>
                </form>
                {statusMessage && <p className="status-message" role="status">{statusMessage}</p>}
              </div>
              <div className="privacy-note"><Icon name="shield" size={16} /> {copy.privacy}</div>
              <div className="safety-banner"><Icon name="info" size={19} /><p>{copy.disclaimer}</p></div>
            </div>
          ) : (
            <>
              <div className="conversation-heading">
                <div>
                  <span className="eyebrow"><span className="eyebrow-dot" /> {copy.conversation}</span>
                  <h1>{copy.chatTitle}</h1>
                </div>
                <span className="conversation-language"><Icon name="globe" size={16} /> {LANGUAGES[language].nativeName}</span>
              </div>
              <div className="message-list" ref={messageListRef} aria-live="polite">
                {messages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    language={LANGUAGES[message.languageId] || LANGUAGES[language]}
                    speaking={speakingId === message.id}
                    onSpeak={() => speakMessage(message)}
                    onFindNearbyCare={() => findNearbyCare('hospitals')}
                    onShareTranscript={() => shareTranscript(message.summary)}
                    copy={copy}
                  />
                ))}
                {status === 'processing' && (
                  <div className="typing-indicator" role="status"><span /><span /><span /><span>{copy.listening}</span></div>
                )}
              </div>
              <div className="conversation-composer-wrap">
                {statusMessage && <p className="status-message" role="status">{statusMessage}</p>}
                {status === 'listening' && <p className="transcript-hint"><Icon name="wave" size={16} /> {copy.statusListening}</p>}
                <form className="composer conversation-composer" onSubmit={(event) => { event.preventDefault(); submitMessage() }}>
                  <button
                    type="button"
                    className={`composer-mic ${status === 'listening' ? 'is-active' : ''}`}
                    onClick={startListening}
                    disabled={status === 'processing'}
                    aria-label={status === 'listening' ? copy.listening : copy.start}
                  >
                    <Icon name="mic" size={21} />
                  </button>
                  <label className="sr-only" htmlFor="conversation-message">{copy.input}</label>
                  <input
                    id="conversation-message"
                    ref={transcriptRef}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder={status === 'listening' ? copy.listening : copy.input}
                    disabled={status === 'processing'}
                  />
                  <button type="submit" className="send-button" disabled={!draft.trim() || status === 'processing'} aria-label={copy.send}>
                    <Icon name="send" size={19} />
                  </button>
                </form>
                <p className="composer-footnote">{copy.disclaimer}</p>
              </div>
            </>
          )}
        </section>

        <aside className="side-panel">
          <section className="navigation-card">
            <div className="section-title-row">
              <span className="side-icon"><Icon name="landmark" size={21} /></span>
              <div><h2>{copy.navigation}</h2><p>{copy.navigationDesc}</p></div>
            </div>
            <span className="demo-badge">{copy.demo}</span>
            <h3>{copy.navItem}</h3>
            <p>{copy.navCopy}</p>
          </section>

          <section className="map-card">
            <div className="section-title-row">
              <span className="side-icon"><Icon name="landmark" size={21} /></span>
              <div><h2>{copy.mapTitle}</h2><p>{copy.mapDescription}</p></div>
            </div>
            <p className="location-permission-note">{copy.locationPermission}</p>
            <button type="button" className="map-location-button" onClick={() => findNearbyCare('hospitals')} disabled={mapLoading}>
              {copy.mapLocation}
            </button>
            <div className="map-service-actions">
              <button type="button" onClick={() => findNearbyCare('hospitals')} disabled={mapLoading}>{copy.findHospital}</button>
              <button type="button" onClick={() => findNearbyCare('clinics')} disabled={mapLoading}>{copy.clinics}</button>
              <button type="button" onClick={() => findNearbyCare('doctors')} disabled={mapLoading}>{copy.doctors}</button>
              <button type="button" onClick={() => findNearbyCare('pharmacies')} disabled={mapLoading}>{copy.pharmacies}</button>
            </div>
            {mapLoading && <p className="map-status" role="status">{copy.mapLoading}</p>}
            {locationMessage && <p className="map-status" role="status">{locationMessage}</p>}
            {locationLabel && <p className="map-location-label">{locationLabel}</p>}
            {mapEmbedUrl && (
              <>
                <iframe
                  className="nearby-map"
                  title={copy.mapTitle}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a className="map-open-link" href={mapOpenUrl} target="_blank" rel="noreferrer">
                  {copy.mapOpen} <Icon name="arrow" size={16} />
                </a>
              </>
            )}
            <p className="map-provider-note">{copy.mapProvider}</p>
          </section>

          <section className="emergency-services-card">
            <span className="section-kicker">{copy.healthcareEmergency}</span>
            <div className="emergency-service-actions">
              <a href="tel:112"><strong>112</strong><span>{copy.emergencyNumberDescription}</span></a>
              <a href="tel:108"><strong>108</strong><span>{copy.ambulanceNumberDescription}</span></a>
            </div>
          </section>

          <section className="education-card">
            <span className="section-kicker">{copy.education}</span>
            <h2>{copy.educationTitle}</h2>
            <p>{copy.educationCopy}</p>
          </section>

          <section className="quick-card">
            <span className="section-kicker">{copy.navigationDesc}</span>
            <button type="button" className="quick-action" onClick={startListening} disabled={status === 'processing'}>
              <span className="quick-icon"><Icon name="wave" size={21} /></span>
              <span><strong>{copy.start}</strong><small>{copy.ready}</small></span>
              <Icon name="arrow" size={18} />
            </button>
          </section>

          <section className="history-card">
            <h2>{copy.history}</h2>
            {history.length ? (
              <ul>
                {history.map((conversation) => (
                  <li key={conversation.id}>
                    <button type="button" onClick={() => restoreConversation(conversation)}>
                      <Icon name="clock" size={17} /><span>{conversation.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p>{copy.noHistory}</p>}
          </section>

          <div className="sample-note">
            <Icon name="shield" size={17} />
            <p>{copy.browserSpeechNote}</p>
          </div>
        </aside>
      </main>
      <footer className="app-footer">
        <span><span className="footer-mark"><Icon name="voice" size={14} /></span> VoiceSahay <span className="footer-separator">·</span> Scaler × Wispr Flow hackathon demo</span>
        <span>{copy.disclaimerShort}</span>
      </footer>
    </div>
  )
}

export default App
