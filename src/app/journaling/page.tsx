'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ScrollReveal from '@/components/ScrollReveal';
import MaterialIcon from '@/components/MaterialIcon';

const EMOTIONS = [
  { emoji: '😌', label: 'Calm', x: 50, y: 50, size: 'lg' },
  { emoji: '🍃', label: '', x: 35, y: 25, size: 'sm' },
  { emoji: '🎯', label: '', x: 65, y: 20, size: 'sm' },
  { emoji: '😄', label: '', x: 25, y: 40, size: 'sm' },
  { emoji: '✨', label: '', x: 75, y: 40, size: 'sm' },
  { emoji: '🤩', label: '', x: 30, y: 65, size: 'sm' },
  { emoji: '🥰', label: '', x: 70, y: 65, size: 'sm' },
  { emoji: '🌧️', label: '', x: 45, y: 75, size: 'sm' },
];

const NUMPAD = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['.', '0', '⌫'],
];

export default function JournalingPage() {
  const router = useRouter();
  const [amount, setAmount] = useState('0.00');
  const [selectedEmotion, setSelectedEmotion] = useState('Calm');
  const [story, setStory] = useState('');

  const goBack = () => {
    router.push('/');
  };

  const handleNumpad = (key: string) => {
    if (key === '⌫') {
      setAmount((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0.00'));
    } else if (key === '.') {
      if (!amount.includes('.')) {
        setAmount((prev) => prev + '.');
      }
    } else {
      setAmount((prev) => {
        if (prev === '0.00') return key;
        return prev + key;
      });
    }
  };

  return (
    <>
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-joy-pink blur-[120px] animate-breathe mix-blend-multiply opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-sad-blue blur-[100px] animate-breathe mix-blend-multiply opacity-30" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/50 backdrop-blur-[24px] border-b border-glass-border shadow-sm">
        <div className="flex justify-between items-center px-6 py-4 max-w-[800px] mx-auto">
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="text-primary hover:opacity-80 active:scale-95 transition-all">
              <MaterialIcon name="arrow_back" />
            </button>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg text-text-ink">
              封存一段记忆
            </h1>
          </div>
          <button onClick={goBack} className="text-on-surface-variant hover:opacity-80 active:scale-95 transition-all">
            <MaterialIcon name="close" />
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-[500px] mx-auto pt-24 pb-12 px-6 flex flex-col gap-6">
        {/* Emotion Selector */}
        <ScrollReveal>
          <div className="glass-panel rounded-[24px] p-6 text-center">
            <h3 className="font-headline-lg text-lg text-text-ink mb-6">此刻心情</h3>
            <div className="relative w-full h-[240px]">
              {EMOTIONS.map((emotion) => {
                const isSelected = selectedEmotion === emotion.label;
                return (
                  <button
                    key={emotion.label || emotion.emoji}
                    className={`absolute rounded-full flex flex-col items-center justify-center transition-all duration-300 ${
                      emotion.size === 'lg'
                        ? `w-20 h-20 ${isSelected ? 'bg-primary/20 scale-110 shadow-lg' : 'bg-surface-container'}`
                        : `w-12 h-12 bg-surface-container hover:scale-110`
                    }`}
                    style={{
                      left: `${emotion.x}%`,
                      top: `${emotion.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    onClick={() => emotion.label && setSelectedEmotion(emotion.label)}
                  >
                    <span className={`${emotion.size === 'lg' ? 'text-2xl' : 'text-lg'}`}>
                      {emotion.emoji}
                    </span>
                    {emotion.label && (
                      <span className="font-label-sm text-[10px] text-primary mt-0.5">{emotion.label}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Story Input */}
        <ScrollReveal delay={0.1}>
          <div className="glass-panel rounded-[24px] p-6">
            <h3 className="font-headline-lg text-lg text-text-ink mb-4">记下故事</h3>
            <textarea
              placeholder="今天发生了什么触动你的事？..."
              value={story}
              onChange={(e) => setStory(e.target.value)}
              className="w-full h-32 bg-surface-container-low rounded-xl p-4 font-body-md text-body-md text-text-ink placeholder:text-on-surface-variant/50 border-none outline-none resize-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </ScrollReveal>

        {/* Amount Input */}
        <ScrollReveal delay={0.2}>
          <div className="glass-panel rounded-[24px] p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-lg text-lg text-text-ink">封存金额</h3>
              <span className="font-amount-display text-amount-display text-primary">¥{amount}</span>
            </div>

            {/* Number Pad */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {NUMPAD.flat().map((key) => (
                <button
                  key={key}
                  onClick={() => handleNumpad(key)}
                  className={`h-14 rounded-xl font-body-lg text-body-lg text-text-ink transition-all active:scale-95 ${
                    key === '⌫'
                      ? 'bg-surface-container-high hover:bg-surface-container-highest'
                      : 'bg-surface-container hover:bg-surface-container-high'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>

            {/* Seal Button */}
            <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-full font-label-sm text-label-sm flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-[0_4px_20px_rgba(77,65,223,0.3)]">
              <MaterialIcon name="lock" size={18} />
              Seal Memory
            </button>
          </div>
        </ScrollReveal>
      </main>
    </>
  );
}
