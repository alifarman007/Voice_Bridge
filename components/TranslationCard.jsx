'use client';

import { languages } from './LanguageSelector';

export default function TranslationCard({
  originalText,
  translatedText,
  sourceLanguage,
  targetLanguage,
  audioBase64,
  isPlaying,
  onPlayAudio,
}) {
  const getLanguageInfo = (code) => {
    return languages.find((l) => l.code === code) || { flag: '🌐', name: 'Unknown' };
  };

  const sourceLang = getLanguageInfo(sourceLanguage);
  const targetLang = getLanguageInfo(targetLanguage);

  if (!originalText && !translatedText) {
    return null;
  }

  return (
    <div className="card">
      {/* Original Text */}
      <div className="mb-4">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
          {sourceLang.flag} Original ({sourceLang.name})
        </p>
        <p className="text-gray-800 text-lg">{originalText || '...'}</p>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 my-4" />

      {/* Translated Text */}
      <div className="mb-4">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
          {targetLang.flag} Translation ({targetLang.name})
        </p>
        <p className="text-gray-800 text-xl font-medium">{translatedText || '...'}</p>
      </div>

      {/* Audio Player */}
      {audioBase64 && (
        <button
          onClick={onPlayAudio}
          className="w-full bg-gray-100 hover:bg-gray-200 rounded-xl py-3 px-4 flex items-center justify-center gap-2 transition-all duration-200"
        >
          <span className="text-xl">{isPlaying ? '⏸️' : '▶️'}</span>
          <span className="font-medium text-gray-700">
            {isPlaying ? 'Playing...' : 'Play Audio'}
          </span>
        </button>
      )}
    </div>
  );
}
