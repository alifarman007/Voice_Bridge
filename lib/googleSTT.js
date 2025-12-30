// Google Cloud Speech-to-Text using REST API

export async function speechToText(audioBase64, languageCode) {
  const apiKey = process.env.GOOGLE_API_KEY;
  
  const requestBody = {
    config: {
      encoding: 'WEBM_OPUS',
      sampleRateHertz: 48000,
      languageCode: languageCode,
      enableAutomaticPunctuation: true,
    },
    audio: {
      content: audioBase64,
    },
  };

  const response = await fetch(
    `https://speech.googleapis.com/v1/speech:recognize?key=${apiKey}`,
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
    console.error('STT Error:', error);
    throw new Error(`Speech-to-Text failed: ${error.error?.message || 'Unknown error'}`);
  }

  const data = await response.json();
  
  // Extract transcript from response
  if (data.results && data.results.length > 0) {
    const transcript = data.results
      .map((result) => result.alternatives[0]?.transcript || '')
      .join(' ');
    return transcript;
  }
  
  return '';
}
