import { useState } from 'react';
import { ScrapbookContent } from '../../types/scrapbook';
import { EditableText } from '../EditableText';

interface SurpriseScreenProps {
  content: ScrapbookContent;
  loveCount: number;
  onSendLove: () => void;
  onConfettiCannon: () => void;
  onUpdateContent: <K extends keyof ScrapbookContent>(
    key: K,
    value: ScrapbookContent[K],
  ) => void;
  onBack: () => void;
  onReplay: () => void;
}

interface FloatingHeart {
  id: number;
  xOffset: number;
  emoji: string;
}

export function SurpriseScreen({
  content,
  loveCount,
  onSendLove,
  onConfettiCannon,
  onUpdateContent,
  onBack,
  onReplay,
}: SurpriseScreenProps) {
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);

  const handleLoveClick = () => {
    onSendLove();
    const id = Date.now() + Math.random();
    const emojis = ['💖', '❤️', '💕', '🌸'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const xOffset = Math.round((Math.random() - 0.5) * 60);
    setFloatingHearts((prev) => [...prev.slice(-8), { id, xOffset, emoji }]);
    window.setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((item) => item.id !== id));
    }, 900);
  };

  return (
    <section
      aria-label="Final Surprise and Wish Screen"
      className="flex-1 flex flex-col justify-between p-6 blue-gingham relative"
    >
      {/* Washi Tape */}
      <div className="washi-tape washi-tape-pink -top-2 left-8 w-28 -rotate-3" />
      <div className="washi-tape washi-tape-yellow top-4 right-8 w-24 rotate-4" />

      {/* Top Bar */}
      <div className="flex items-center justify-between z-10">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back to photo scrapbook"
          className="w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center text-stone-600 hover:bg-stone-50 active:scale-95 transition-transform cursor-pointer"
        >
          ←
        </button>
        <div className="font-hand text-xl font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          Page 06 • Final Wish
        </div>
        <div className="w-9" />
      </div>

      {/* Celebration Card */}
      <div className="my-auto flex flex-col items-center text-center py-4">
        {/* Floating Celebratory Icon */}
        <div className="relative w-28 h-28 mb-3 flex items-center justify-center">
          <div className="absolute inset-0 bg-yellow-200/50 rounded-full animate-ping" />
          <div className="w-24 h-24 bg-white rounded-full border-4 border-stone-800 flex items-center justify-center shadow-[4px_4px_0px_#33272A] z-10">
            <span className="text-5xl animate-bounce select-none" aria-hidden="true">
              💖
            </span>
          </div>
        </div>

        <div className="bg-white/95 border-2 border-stone-800 rounded-3xl p-6 shadow-[5px_5px_0px_#33272A] w-full max-w-sm relative">
          {/* Decorative Tape on card */}
          <div className="washi-tape washi-tape-dots -top-3 left-1/2 -translate-x-1/2 w-28" />

          <EditableText
            as="span"
            value={content.finalBadge}
            onChange={(v) => onUpdateContent('finalBadge', v)}
            ariaLabel="Final celebration badge"
            className="inline-block bg-pink-100 text-pink-700 text-xs font-bold px-3 py-1 rounded-full font-sans mb-2"
          />

          <EditableText
            as="h2"
            value={content.finalTitle}
            onChange={(v) => onUpdateContent('finalTitle', v)}
            ariaLabel="Final birthday heading"
            className="font-script text-3xl font-black text-stone-900 leading-tight block"
          />

          <EditableText
            as="p"
            value={content.finalQuote}
            onChange={(v) => onUpdateContent('finalQuote', v)}
            multiline
            ariaLabel="Final birthday wish quote"
            className="font-hand text-2xl text-purple-600 font-bold my-3 leading-snug block"
          />

          <EditableText
            as="p"
            value={content.finalBody}
            onChange={(v) => onUpdateContent('finalBody', v)}
            multiline
            ariaLabel="Final birthday message"
            className="font-sans text-xs text-stone-500 leading-relaxed block"
          />

          {/* Interactive Love Counter / Heart Tap */}
          <div className="mt-4 pt-4 border-t-2 border-dashed border-stone-200 flex flex-col items-center gap-2 relative">
            {floatingHearts.map((heart) => (
              <span
                key={heart.id}
                aria-hidden="true"
                style={{ transform: `translateX(${heart.xOffset}px)` }}
                className="absolute -top-2 pointer-events-none text-xl animate-float-up select-none"
              >
                {heart.emoji}
              </span>
            ))}

            <button
              type="button"
              onClick={handleLoveClick}
              className="px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-fun text-sm font-bold shadow-md active:scale-90 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span className="animate-pulse" aria-hidden="true">
                ❤️
              </span>
              <span>
                Send Birthday Love (<span className="tabular-nums">{loveCount}</span>)
              </span>
            </button>
            <span className="text-[11px] text-stone-500 font-sans">
              Tap the heart to send warm hugs!
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full pb-4 flex flex-col gap-2 z-20">
        <button
          type="button"
          onClick={onConfettiCannon}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-400 to-purple-400 text-white font-fun text-lg font-bold shadow-lg shadow-pink-200 border-2 border-white active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Explode Confetti! 🎊</span>
        </button>
        <button
          type="button"
          onClick={onReplay}
          className="w-full py-2.5 text-center text-xs font-bold text-stone-600 hover:text-stone-900 font-sans cursor-pointer transition-colors"
        >
          ↺ Replay Birthday Scrapbook from Start
        </button>
      </div>
    </section>
  );
}
