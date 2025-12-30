'use client';

const languages = [
  { code: 'bn-BD', name: 'Bangla', flag: '🇧🇩', ttsCode: 'bn-IN' },
  { code: 'cmn-Hans-CN', name: 'Chinese', flag: '🇨🇳', ttsCode: 'cmn-CN' },
  { code: 'en-US', name: 'English', flag: '🇺🇸', ttsCode: 'en-US' },
  { code: 'hi-IN', name: 'Hindi', flag: '🇮🇳', ttsCode: 'hi-IN' },
];

export default function LanguageSelector({
  sourceLanguage,
  targetLanguage,
  onSourceChange,
  onTargetChange,
  onSwap,
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      {/* Source Language */}
      <div className="flex-1">
        <select
          value={sourceLanguage}
          onChange={(e) => onSourceChange(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.flag} {lang.name}
            </option>
          ))}
        </select>
      </div>

      {/* Swap Button */}
      <button
        onClick={onSwap}
        className="bg-gray-100 hover:bg-gray-200 rounded-full p-3 transition-all duration-200 active:scale-90"
        title="Swap languages"
      >
        <span className="text-xl">🔄</span>
      </button>

      {/* Target Language */}
      <div className="flex-1">
        <select
          value={targetLanguage}
          onChange={(e) => onTargetChange(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.flag} {lang.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export { languages };
