// Main Translation API Route
// POST /api/translate
// Input: { audio: base64, sourceLanguage: string, targetLanguage: string }
// Output: { originalText, translatedText, audioBase64, success }

import { NextResponse } from 'next/server';
import { speechToText } from '@/lib/googleSTT';
import { translateText } from '@/lib/geminiTranslate';
import { textToSpeech } from '@/lib/googleTTS';

export async function POST(request) {
  try {
    const body = await request.json();
    const { audio, sourceLanguage, targetLanguage } = body;

    // Validate input
    if (!audio) {
      return NextResponse.json(
        { success: false, error: 'No audio provided' },
        { status: 400 }
      );
    }

    if (!sourceLanguage || !targetLanguage) {
      return NextResponse.json(
        { success: false, error: 'Languages not specified' },
        { status: 400 }
      );
    }

    console.log(`Translating from ${sourceLanguage} to ${targetLanguage}`);

    // Step 1: Speech-to-Text
    console.log('Step 1: Converting speech to text...');
    const originalText = await speechToText(audio, sourceLanguage);
    
    if (!originalText) {
      return NextResponse.json(
        { success: false, error: 'Could not recognize speech. Please try again.' },
        { status: 400 }
      );
    }
    console.log('Original text:', originalText);

    // Step 2: Translate text
    console.log('Step 2: Translating text...');
    const translatedText = await translateText(originalText, sourceLanguage, targetLanguage);
    console.log('Translated text:', translatedText);

    // Step 3: Text-to-Speech
    console.log('Step 3: Converting translation to speech...');
    const audioBase64 = await textToSpeech(translatedText, targetLanguage);
    console.log('Audio generated successfully');

    return NextResponse.json({
      success: true,
      originalText,
      translatedText,
      audioBase64,
    });

  } catch (error) {
    console.error('Translation API Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Translation failed' },
      { status: 500 }
    );
  }
}
