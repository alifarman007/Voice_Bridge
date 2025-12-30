'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import LanguageSelector from '@/components/LanguageSelector';
import RecordButton from '@/components/RecordButton';
import TranslationCard from '@/components/TranslationCard';

export default function FaceToFacePage() {
  const router = useRouter();
  const audioRef = useRef(null);

  // State
  const [sourceLanguage, setSourceLanguage] = useState('bn-BD');
  const [targetLanguage, setTargetLanguage] = useState('cmn-Hans-CN');
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [result, setResult] = useState({
    originalText: '',
    translatedText: '',
    audioBase64: '',
  });
  const [error, setError] = useState('');

  // Swap languages
  const handleSwap = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
  };

  // Handle recording complete
  const handleRecordingComplete = async (audioBase64) => {
    setIsLoading(true);
    setError('');
    setResult({ originalText: '', translatedText: '', audioBase64: '' });

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          audio: audioBase64,
          sourceLanguage,
          targetLanguage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult({
          originalText: data.originalText,
          translatedText: data.translatedText,
          audioBase64: data.audioBase64,
        });
        
        // Auto-play audio
        if (data.audioBase64) {
          playAudio(data.audioBase64);
        }
      } else {
        setError(data.error || 'Translation failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Play audio
  const playAudio = (base64Audio) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(`data:audio/mp3;base64,${base64Audio || result.audioBase64}`);
    audioRef.current = audio;

    audio.onplay = () => setIsPlaying(true);
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);

    audio.play();
  };

  // Copy text to clipboard
  const handleCopyText = () => {
    if (result.translatedText) {
      navigator.clipboard.writeText(result.translatedText);
      alert('Text copied to clipboard!');
    }
  };

  // Download audio
  const handleDownloadAudio = () => {
    if (result.audioBase64) {
      const link = document.createElement('a');
      link.href = `data:audio/mp3;base64,${result.audioBase64}`;
      link.download = 'translation.mp3';
      link.click();
    }
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={() => router.push('/')}
          className="text-gray-600 hover:text-gray-800 flex items-center gap-1"
        >
          <span>←</span>
          <span>Back</span>
        </button>
        <h1 className="font-semibold text-gray-800">Face-to-Face</h1>
        <div className="w-16" /> {/* Spacer */}
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Language Selector */}
        <LanguageSelector
          sourceLanguage={sourceLanguage}
          targetLanguage={targetLanguage}
          onSourceChange={setSourceLanguage}
          onTargetChange={setTargetLanguage}
          onSwap={handleSwap}
        />

        {/* Record Button */}
        <div className="flex justify-center py-4">
          <RecordButton
            onRecordingComplete={handleRecordingComplete}
            disabled={isLoading}
          />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="card text-center">
            <div className="animate-spin text-4xl mb-2">⏳</div>
            <p className="text-gray-600">Translating...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Translation Result */}
        {!isLoading && (result.originalText || result.translatedText) && (
          <TranslationCard
            originalText={result.originalText}
            translatedText={result.translatedText}
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
            audioBase64={result.audioBase64}
            isPlaying={isPlaying}
            onPlayAudio={() => playAudio()}
          />
        )}

        {/* Action Buttons - Face to Face specific */}
        {result.translatedText && (
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleCopyText}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <span>📋</span>
              <span>Copy Text</span>
            </button>
            <button
              onClick={handleDownloadAudio}
              className="btn-secondary flex items-center justify-center gap-2"
              disabled={!result.audioBase64}
            >
              <span>⬇️</span>
              <span>Download Audio</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
