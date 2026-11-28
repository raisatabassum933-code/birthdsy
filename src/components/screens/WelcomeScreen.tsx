import { ScrapbookContent } from '../../types/scrapbook';
import { EditableText } from '../EditableText';

interface WelcomeScreenProps {
  content: ScrapbookContent;
  onUpdateContent: <K extends keyof ScrapbookContent>(
    key: K,
    value: ScrapbookContent[K],
  ) => void;
  onNext: () => void;
}

export function WelcomeScreen({
  content,
  onUpdateContent,
  onNext,
}: WelcomeScreenProps) {
  return (
    <section
      aria-label="Welcome Screen"
      className="flex-1 flex flex-col items-center justify-between p-6 blue-gingham relative"
    >
      {/* Decorative Washi Tapes */}
      <div className="washi-tape washi-tape-pink top-3 left-6 w-28 -rotate-6 rounded-sm" />
      <div className="washi-tape washi-tape-yellow top-4 right-6 w-24 rotate-3 rounded-sm" />

      {/* Cute Sticker Badge */}
      <div className="mt-4 bg-white/90 px-4 py-1.5 rounded-full border border-pink-300 shadow-sm flex items-center gap-2 z-10">
        <span className="text-sm" aria-hidden="true">
          🍒
        </span>
        <EditableText
          as="span"
          value={content.editionBadge}
          onChange={(v) => onUpdateContent('editionBadge', v)}
          ariaLabel="Edition badge"
          className="font-bold text-pink-700 tracking-wider uppercase font-hand text-base"
        />
        <span className="text-sm" aria-hidden="true">
          ✨
        </span>
      </div>

      {/* Centerpiece Gift Box & Scrapbook Card */}
      <div className="my-auto w-full flex flex-col items-center text-center py-4">
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Floating Stars & Ribbons */}
          <span
            className="absolute top-2 left-4 text-2xl animate-float select-none"
            aria-hidden="true"
          >
            ⭐
          </span>
          <span
            className="absolute top-8 right-6 text-2xl animate-float select-none"
            aria-hidden="true"
          >
            💖
          </span>
          <span
            className="absolute bottom-6 left-6 text-xl animate-float select-none"
            aria-hidden="true"
          >
            🎀
          </span>
          <span
            className="absolute bottom-8 right-4 text-2xl animate-float select-none"
            aria-hidden="true"
          >
            🧸
          </span>

          {/* Gift Box Illustration (SVG Kawaii Style) */}
          <button
            type="button"
            onClick={onNext}
            aria-label="Tap the gift box to open your surprise"
            className="relative cursor-pointer transition-transform hover:scale-105 active:scale-95 group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 rounded-3xl"
          >
            <svg
              className="w-48 h-48 drop-shadow-xl"
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="boxPattern"
                  width="16"
                  height="16"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="8" cy="8" r="2.2" fill="#FEF9C3" opacity="0.55" />
                </pattern>
              </defs>
              {/* Box Shadow */}
              <ellipse cx="100" cy="180" rx="60" ry="12" fill="#000" opacity="0.08" />
              {/* Gift Base */}
              <rect
                x="40"
                y="80"
                width="120"
                height="90"
                rx="16"
                fill="#FDE047"
                stroke="#33272A"
                strokeWidth="3.5"
              />
              <rect
                x="40"
                y="80"
                width="120"
                height="90"
                rx="16"
                fill="url(#boxPattern)"
              />
              {/* Vertical Ribbon */}
              <rect
                x="88"
                y="80"
                width="24"
                height="90"
                fill="#FF6B8B"
                stroke="#33272A"
                strokeWidth="3"
              />
              {/* Box Lid */}
              <rect
                x="32"
                y="65"
                width="136"
                height="26"
                rx="8"
                fill="#FBBF24"
                stroke="#33272A"
                strokeWidth="3.5"
              />
              <rect
                x="86"
                y="65"
                width="28"
                height="26"
                fill="#FF6B8B"
                stroke="#33272A"
                strokeWidth="3"
              />
              {/* Big Cute Ribbon Bow */}
              <path
                d="M100,65 C70,30 40,40 60,65 C75,70 95,65 100,65 Z"
                fill="#FF6B8B"
                stroke="#33272A"
                strokeWidth="3.5"
              />
              <path
                d="M100,65 C130,30 160,40 140,65 C125,70 105,65 100,65 Z"
                fill="#FF6B8B"
                stroke="#33272A"
                strokeWidth="3.5"
              />
              <ellipse
                cx="100"
                cy="65"
                rx="11"
                ry="9"
                fill="#FA5252"
                stroke="#33272A"
                strokeWidth="3"
              />
              <path
                d="M93,72 C80,95 65,105 55,108"
                fill="none"
                stroke="#FF6B8B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M107,72 C120,95 135,105 145,108"
                fill="none"
                stroke="#FF6B8B"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Cute Smiling Face on Gift Box */}
              <circle cx="75" cy="120" r="4" fill="#33272A" />
              <circle cx="125" cy="120" r="4" fill="#33272A" />
              <ellipse cx="68" cy="126" rx="6" ry="3.5" fill="#FF8FAB" opacity="0.75" />
              <ellipse cx="132" cy="126" rx="6" ry="3.5" fill="#FF8FAB" opacity="0.75" />
              <path
                d="M96,128 Q100,134 104,128"
                fill="none"
                stroke="#33272A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/95 px-3 py-1 rounded-full text-xs font-hand text-pink-600 font-bold border border-pink-200 shadow-sm animate-bounce">
              Tap the box! 🎁
            </div>
          </button>
        </div>

        {/* Greeting Headings (Editable) */}
        <div className="mt-4 bg-white/80 p-4 rounded-3xl border-2 border-dashed border-pink-300 shadow-md max-w-xs w-full">
          <EditableText
            as="p"
            value={content.welcomeKicker}
            onChange={(v) => onUpdateContent('welcomeKicker', v)}
            ariaLabel="Welcome kicker"
            className="font-hand text-2xl text-pink-500 font-bold tracking-wide block"
          />
          <EditableText
            as="h2"
            value={content.welcomeTitle}
            onChange={(v) => onUpdateContent('welcomeTitle', v)}
            ariaLabel="Welcome title"
            className="font-script text-3xl font-extrabold text-stone-800 my-1 leading-tight block"
          />
          <EditableText
            as="p"
            value={content.welcomeSubtitle}
            onChange={(v) => onUpdateContent('welcomeSubtitle', v)}
            multiline
            ariaLabel="Welcome subtitle"
            className="font-hand text-xl text-stone-600 block"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="w-full pb-4 flex flex-col items-center gap-2 z-20">
        <button
          type="button"
          onClick={onNext}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 text-white font-fun text-lg font-bold shadow-lg shadow-pink-200/80 hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 border-2 border-white cursor-pointer"
        >
          <span>Open Your Surprise</span>
          <span className="text-xl" aria-hidden="true">
            💌
          </span>
        </button>
        <span className="text-[11px] text-stone-500 font-sans">
          Swipe or tap to explore scrapbook
        </span>
      </div>
    </section>
  );
}
