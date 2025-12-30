# VoiceBridge - Real-Time Multilingual Translator

A web application that translates voice in real-time across languages and enables sharing via WhatsApp.

## Features

- **Face-to-Face Translator**: For in-person conversations with copy text and download audio
- **WhatsApp Chat Translator**: Send translated text/voice to WhatsApp contacts
- **WhatsApp Group Translator**: Send translated text/voice to WhatsApp groups

## Supported Languages

- 🇧🇩 Bangla
- 🇨🇳 Chinese (Mandarin)
- 🇺🇸 English
- 🇮🇳 Hindi

## Tech Stack

- **Frontend**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **Speech-to-Text**: Google Cloud Speech API
- **Translation**: Gemini API
- **Text-to-Speech**: Google Cloud TTS API

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_API_KEY=your_google_cloud_api_key
GOOGLE_CLOUD_PROJECT=your_project_id
```

### 3. Enable Google Cloud APIs

Go to [Google Cloud Console](https://console.cloud.google.com/apis/library) and enable:
- Cloud Speech-to-Text API
- Cloud Text-to-Speech API

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### Option 1: Deploy from GitHub

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables in Vercel dashboard
6. Click "Deploy"

### Option 2: Deploy from CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts and add environment variables when asked
```

## Project Structure

```
voicebridge/
├── app/
│   ├── page.jsx                 # Home (mode selection)
│   ├── face-to-face/page.jsx    # Face-to-Face translator
│   ├── whatsapp-chat/page.jsx   # WhatsApp Chat translator
│   ├── whatsapp-group/page.jsx  # WhatsApp Group translator
│   └── api/translate/route.js   # Translation API
├── components/
│   ├── LanguageSelector.jsx
│   ├── RecordButton.jsx
│   └── TranslationCard.jsx
├── lib/
│   ├── googleSTT.js             # Speech-to-Text helper
│   ├── geminiTranslate.js       # Gemini translation helper
│   └── googleTTS.js             # Text-to-Speech helper
└── .env.local                   # Environment variables
```

## Usage

1. Select a translation mode from the home screen
2. Choose source and target languages
3. Tap the microphone button and speak
4. Wait for translation
5. Copy text, download audio, or share to WhatsApp

## License

MIT
