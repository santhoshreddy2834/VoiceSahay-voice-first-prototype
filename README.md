# VoiceSahay – Your Voice-First Healthcare Companion

A React + Vite demo for voice-first symptom intake in 18 languages: English, Hindi, Telugu, Bengali, Tamil, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu, Nepali, Konkani, Kashmiri, Manipuri, and Sindhi. It uses browser speech recognition and speech synthesis where available, with a text-input fallback. Voice support varies by browser and device; select the language you are speaking before starting.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Microphone and location access require a secure browser context (localhost is supported) and permission from the browser. If location is denied, allow it for the site in browser and device settings, then select **Use my location** again. The app requests a fresh location fix each time.

## Try a conversation

1. Select your spoken language from the language menu.
2. Tap the large microphone and describe a symptom, or type it into the message box. If you start with a greeting, the assistant asks what symptom or health concern you are experiencing; if you give a symptom first, it proceeds with follow-up questions.
3. Review or edit the speech transcript, then send it.
4. Answer the assistant's spoken questions about how long symptoms have been occurring and how severe they feel.
5. Review the structured summary. Assistant responses are spoken automatically in the selected language; use the listen button to replay a response. Speech voices are supplied by the browser and device, so install a voice for the selected language if playback uses the wrong voice or is unavailable.
6. Choose a nearby service (hospitals, clinics, doctors, or pharmacies) and allow location access to view it on the embedded map or open Google Maps. Maps may show provider names, addresses, phone numbers, and hours; VoiceSahay does not verify listings or availability.
7. Choose **Share summary as a message** to open your device's share sheet, or copy the summary for pasting into a message. The transcript includes your symptom details and conversation. If you searched nearby, the map link can reveal your approximate location.
8. Try an emergency phrase such as “I have chest pain” to see the immediate emergency guidance. The demo advises seeking emergency care and contacting 112 in India.
9. Start a new conversation to see the previous conversation in the page-session history.

## Safety and privacy

- The assistant is a local, rule-based demonstration. It does not diagnose, prescribe medicines, or replace a healthcare professional.
- The assistant provides prepared responses for the selected language; it does not automatically identify or translate a different spoken language. Browser speech recognition and speech synthesis availability varies by language, browser, and device. Use the text box if voice input is unavailable.
- Emergency phrases trigger urgent-care guidance. For an emergency in India, seek emergency medical care and contact 112; do not wait for this demo.
- Nearby-provider search opens Google Maps and requires browser location permission for location-specific results. VoiceSahay does not retrieve or verify individual provider details; confirm details directly before travelling.
- Emergency numbers shown (112 and 108) are for India. If you are elsewhere, contact your local emergency services.
- The app does not send health conversation data to an app backend or external API. Conversations and history remain in page memory and are cleared when the page is closed or refreshed.
- Browser speech recognition is provided by the browser. Its handling of voice data depends on the browser and its configuration; review the browser's privacy settings before using voice input.
- Do not enter personally identifying or sensitive information into this demo.

## Checks

```sh
npm run lint
npm run build
```
