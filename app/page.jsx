'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const modes = [
    {
      id: 'face-to-face',
      icon: '🗣️',
      title: 'Face-to-Face Translator',
      description: 'Translate for in-person conversations',
      subtext: 'Copy text or download audio',
    },
    {
      id: 'whatsapp-chat',
      icon: '💬',
      title: 'WhatsApp Chat Translator',
      description: 'Send translation to a contact',
      subtext: 'Text or voice message',
    },
    {
      id: 'whatsapp-group',
      icon: '👥',
      title: 'WhatsApp Group Translator',
      description: 'Send translation to a group',
      subtext: 'Text or voice message',
    },
  ];

  return (
    <div className="px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🌐 VoiceBridge</h1>
        <p className="text-gray-500">Real-Time Translator</p>
      </div>

      {/* Mode Selection */}
      <div className="mb-8">
        <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4 text-center">
          Select Translation Mode
        </h2>

        <div className="space-y-4">
          {modes.map((mode) => (
            <div
              key={mode.id}
              onClick={() => router.push(`/${mode.id}`)}
              className="mode-card"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{mode.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg">
                    {mode.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">{mode.description}</p>
                  <p className="text-gray-400 text-xs mt-1">{mode.subtext}</p>
                </div>
                <span className="text-gray-300 text-xl">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings Link */}
      <div className="text-center">
        <button className="text-gray-400 hover:text-gray-600 text-sm">
          ⚙️ Settings
        </button>
      </div>
    </div>
  );
}
