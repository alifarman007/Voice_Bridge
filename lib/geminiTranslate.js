// Google Cloud Translation API (using same API key as STT/TTS)

const languageCodeMap = {
  'bn-BD': 'bn',
  'cmn-Hans-CN': 'zh-CN',
  'en-US': 'en',
  'hi-IN': 'hi',
};

export async function translateText(text, sourceLanguage, targetLanguage) {
  const apiKey = process.env.GOOGLE_API_KEY;
  
  if (!apiKey) {
    throw new Error('GOOGLE_API_KEY is not configured');
  }

  const sourceLang = languageCodeMap[sourceLanguage] || 'bn';
  const targetLang = languageCodeMap[targetLanguage] || 'zh-CN';

  const response = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text',
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    console.error('Translation Error:', error);
    throw new Error(`Translation failed: ${error.error?.message || 'Unknown error'}`);
  }

  const data = await response.json();
  
  if (data.data?.translations?.[0]?.translatedText) {
    return data.data.translations[0].translatedText;
  }
  
  throw new Error('No translation returned');
}