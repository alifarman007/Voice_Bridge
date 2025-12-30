// Google Cloud Text-to-Speech using REST API

// Map language codes to TTS voice names
const voiceMap = {
  'bn-BD': { languageCode: 'bn-IN', name: 'bn-IN-Wavenet-A', ssmlGender: 'FEMALE' },
  'cmn-Hans-CN': { languageCode: 'cmn-CN', name: 'cmn-CN-Wavenet-A', ssmlGender: 'FEMALE' },
  'en-US': { languageCode: 'en-US', name: 'en-US-Wavenet-F', ssmlGender: 'FEMALE' },
  'hi-IN': { languageCode: 'hi-IN', name: 'hi-IN-Wavenet-A', ssmlGender: 'FEMALE' },
};

export async function textToSpeech(text, languageCode) {
  const apiKey = process.env.GOOGLE_API_KEY;
  
  const voiceConfig = voiceMap[languageCode] || voiceMap['en-US'];

  const requestBody = {
    input: {
      text: text,
    },
    voice: {
      languageCode: voiceConfig.languageCode,
      name: voiceConfig.name,
      ssmlGender: voiceConfig.ssmlGender,
    },
    audioConfig: {
      audioEncoding: 'MP3',
      speakingRate: 1.0,
      pitch: 0,
    },
  };

  const response = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    console.error('TTS Error:', error);
    throw new Error(`Text-to-Speech failed: ${error.error?.message || 'Unknown error'}`);
  }

  const data = await response.json();
  
  // Returns base64 encoded audio
  return data.audioContent;
}
