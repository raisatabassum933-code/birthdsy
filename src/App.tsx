import React, { useEffect, useRef, useState } from 'react';
import { CakeScreen } from './components/screens/CakeScreen';
import { IntroScreen } from './components/screens/IntroScreen';
import { LetterScreen } from './components/screens/LetterScreen';
import { MemoriesScreen } from './components/screens/MemoriesScreen';
import { SurpriseScreen } from './components/screens/SurpriseScreen';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import {
  DEFAULT_SCRAPBOOK_CONTENT,
  DEFAULT_SCRAPBOOK_PHOTOS,
} from './data/defaultScrapbook';
import {
  CandleId,
  ScrapbookContent,
  ScrapbookPhotos,
  ScreenId,
} from './types/scrapbook';
import {
  HappyBirthdayPlayer,
  triggerConfettiCannon,
  triggerSparkles,
} from './utils/effects';

const SCREEN_TABS: Array<{ id: ScreenId; label: string }> = [
  { id: 1, label: '1. Welcome' },
  { id: 2, label: '2. Greeting' },
  { id: 3, label: '3. Blow Cake 🕯️' },
  { id: 4, label: '4. Letter 💌' },
  { id: 5, label: '5. Memories 📷' },
  { id: 6, label: '6. Surprise 🎁' },
];

const CONTENT_STORAGE_KEY = 'kawaii_scrapbook_content_v1';
const LOVE_STORAGE_KEY = 'kawaii_scrapbook_love_v1';

function loadInitialContent(): ScrapbookContent {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return DEFAULT_SCRAPBOOK_CONTENT;
    return { ...DEFAULT_SCRAPBOOK_CONTENT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SCRAPBOOK_CONTENT;
  }
}

function loadInitialLoveCount(): number {
  try {
    const raw = localStorage.getItem(LOVE_STORAGE_KEY);
    const parsed = raw ? Number(raw) : NaN;
    return Number.isFinite(parsed) && parsed >= 99 ? parsed : 99;
  } catch {
    return 99;
  }
}

function formatClock(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${mins}`;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(1);
  const [content, setContent] = useState<ScrapbookContent>(loadInitialContent);
  const [photos, setPhotos] = useState<ScrapbookPhotos>(DEFAULT_SCRAPBOOK_PHOTOS);
  const [candleStates, setCandleStates] = useState<Record<CandleId, boolean>>({
    1: true,
    2: true,
    3: true,
  });
  const [loveCount, setLoveCount] = useState<number>(loadInitialLoveCount);
  const [musicStatus, setMusicStatus] = useState<'idle' | 'playing' | 'finished'>(
    'idle',
  );
  const [clockText, setClockText] = useState<string>(() =>
    formatClock(new Date()),
  );

  const playerRef = useRef<HappyBirthdayPlayer | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(formatClock(new Date()));
    }, 1000);
    return () => {
      window.clearInterval(timer);
      playerRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Ignore storage quota errors
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(LOVE_STORAGE_KEY, String(loveCount));
    } catch {
      // Ignore storage quota errors
    }
  }, [loveCount]);

  const goToScreen = (screen: ScreenId, withEffect?: 'sparkles' | 'confetti') => {
    setCurrentScreen(screen);
    if (withEffect === 'sparkles') {
      triggerSparkles();
    } else if (withEffect === 'confetti') {
      triggerConfettiCannon();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateContent = <K extends keyof ScrapbookContent>(
    key: K,
    value: ScrapbookContent[K],
  ) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpdatePhoto = (
    key: keyof ScrapbookPhotos,
    dataUrl: string | null,
  ) => {
    setPhotos((prev) => ({
      ...prev,
      [key]: dataUrl,
    }));
  };

  const handleToggleCandle = (id: CandleId) => {
    setCandleStates((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const anyLit = next[1] || next[2] || next[3];
      if (!anyLit && (prev[1] || prev[2] || prev[3])) {
        triggerConfettiCannon();
      }
      return next;
    });
  };

  const handleBlowOrRelight = () => {
    const anyLit = candleStates[1] || candleStates[2] || candleStates[3];
    if (anyLit) {
      setCandleStates({ 1: false, 2: false, 3: false });
      triggerConfettiCannon();
    } else {
      setCandleStates({ 1: true, 2: true, 3: true });
    }
  };

  const handleSendLove = () => {
    setLoveCount((prev) => prev + 1);
    triggerSparkles();
  };

  const handleToggleMusic = () => {
    if (!playerRef.current) {
      playerRef.current = new HappyBirthdayPlayer();
    }
    if (musicStatus === 'playing') {
      playerRef.current.stop();
      setMusicStatus('idle');
    } else {
      setMusicStatus('playing');
      playerRef.current.play(() => {
        setMusicStatus('finished');
      });
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX;
    touchStartXRef.current = null;
    if (startX === null || endX === undefined) return;
    const delta = endX - startX;
    if (delta < -60 && currentScreen < 6) {
      goToScreen((currentScreen + 1) as ScreenId);
    } else if (delta > 60 && currentScreen > 1) {
      goToScreen((currentScreen - 1) as ScreenId);
    }
  };

  const musicLabel =
    musicStatus === 'playing'
      ? 'BGM Playing'
      : musicStatus === 'finished'
        ? 'Replay BGM'
        : 'Play BGM';

  const musicIcon = musicStatus === 'playing' ? '🎶' : '🎵';

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-2 sm:p-6 lg:p-10">
      {/* Desktop Header & Mode Controls */}
      <header className="w-full max-w-5xl mb-6 flex flex-wrap items-center justify-between gap-4 px-4 py-3 bg-white/80 backdrop-blur-md rounded-2xl border-2 border-amber-100 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-3xl animate-bounce select-none" aria-hidden="true">
            🎂
          </span>
          <div>
            <h1 className="text-xl font-bold text-pink-600 font-script tracking-wide flex items-center gap-2 flex-wrap">
              <span>Kawaii Scrapbook Birthday Surprise</span>
              <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full font-sans font-semibold">
                Interactive
              </span>
            </h1>
            <p className="text-xs text-stone-500 font-sans">
              Inspired by cutie-page &amp; Japanese diary scrapbooking • Click any
              text to customize
            </p>
          </div>
        </div>

        {/* Quick Navigation / Step Indicator */}
        <nav
          aria-label="Scrapbook pages"
          className="flex items-center gap-1.5 overflow-x-auto py-1 px-2 bg-amber-50/70 rounded-full border border-amber-200/60 max-w-full"
        >
          {SCREEN_TABS.map((tab) => {
            const isActive = currentScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => goToScreen(tab.id)}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-pink-500 text-white shadow-sm'
                    : 'text-stone-600 hover:bg-pink-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Music & Sparkle Quick Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleMusic}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 text-xs font-bold rounded-full transition-all border border-yellow-300 shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
          >
            <span aria-hidden="true">{musicIcon}</span>
            <span>{musicLabel}</span>
          </button>
          <button
            type="button"
            onClick={triggerConfettiCannon}
            className="px-3 py-1.5 bg-purple-100 hover:bg-purple-200 text-purple-800 text-xs font-bold rounded-full transition-all border border-purple-300 shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
          >
            🎉 Confetti!
          </button>
        </div>
      </header>

      {/* Interactive Smartphone Viewport Container */}
      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="phone-mockup relative overflow-hidden bg-[#FFFDF9] flex flex-col justify-between my-2"
      >
        {/* Phone Notch & Dynamic Island Bar */}
        <div className="sticky top-0 z-50 bg-[#FFFDF9]/90 backdrop-blur-sm px-7 pt-3 pb-2 flex justify-between items-center border-b border-pink-100/60">
          <span className="text-xs font-black text-stone-600 font-sans tabular-nums">
            {clockText}
          </span>
          {/* Dynamic Island Pill */}
          <div
            className="w-24 h-4 bg-stone-900 rounded-full flex items-center justify-center gap-1.5 px-2"
            aria-hidden="true"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-stone-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
          </div>
          <div className="flex items-center gap-1 text-[11px] text-stone-500 font-bold tabular-nums">
            <span>5G</span>
            <span>100% 🔋</span>
          </div>
        </div>

        {/* Hanging Birthday Bunting Garland at top */}
        <div className="relative w-full h-8 overflow-hidden pointer-events-none select-none z-30">
          <svg
            className="w-full h-8"
            viewBox="0 0 400 30"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,5 Q50,18 100,5 Q150,18 200,5 Q250,18 300,5 Q350,18 400,5"
              fill="none"
              stroke="#e2b998"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <polygon points="20,7 35,24 50,7" fill="#FCD5CE" />
            <polygon points="70,10 85,27 100,10" fill="#BAE6FD" />
            <polygon points="120,8 135,25 150,8" fill="#FEF08A" />
            <polygon points="170,10 185,27 200,10" fill="#E9D5FF" />
            <polygon points="220,8 235,25 250,8" fill="#FBCFE8" />
            <polygon points="270,10 285,27 300,10" fill="#BAE6FD" />
            <polygon points="320,8 335,25 350,8" fill="#FEF08A" />
            <polygon points="370,10 385,27 400,10" fill="#FCD5CE" />
          </svg>
        </div>

        {/* Active Scrapbook Screen */}
        {currentScreen === 1 && (
          <WelcomeScreen
            content={content}
            onUpdateContent={handleUpdateContent}
            onNext={() => goToScreen(2, 'sparkles')}
          />
        )}

        {currentScreen === 2 && (
          <IntroScreen
            content={content}
            photoSrc={photos.introHero}
            onUpdateContent={handleUpdateContent}
            onUpdatePhoto={(key, val) => handleUpdatePhoto(key, val)}
            onBack={() => goToScreen(1)}
            onNext={() => goToScreen(3, 'sparkles')}
          />
        )}

        {currentScreen === 3 && (
          <CakeScreen
            content={content}
            candleStates={candleStates}
            onToggleCandle={handleToggleCandle}
            onBlowOrRelight={handleBlowOrRelight}
            onUpdateContent={handleUpdateContent}
            onBack={() => goToScreen(2)}
            onNext={() => goToScreen(4, 'sparkles')}
          />
        )}

        {currentScreen === 4 && (
          <LetterScreen
            content={content}
            photoSrc={photos.letterFriend}
            onUpdateContent={handleUpdateContent}
            onUpdatePhoto={(key, val) => handleUpdatePhoto(key, val)}
            onBack={() => goToScreen(3)}
            onNext={() => goToScreen(5, 'sparkles')}
          />
        )}

        {currentScreen === 5 && (
          <MemoriesScreen
            content={content}
            photos={photos}
            onUpdateContent={handleUpdateContent}
            onUpdatePhoto={handleUpdatePhoto}
            onBack={() => goToScreen(4)}
            onNext={() => goToScreen(6, 'confetti')}
          />
        )}

        {currentScreen === 6 && (
          <SurpriseScreen
            content={content}
            loveCount={loveCount}
            onSendLove={handleSendLove}
            onConfettiCannon={triggerConfettiCannon}
            onUpdateContent={handleUpdateContent}
            onBack={() => goToScreen(5)}
            onReplay={() => goToScreen(1)}
          />
        )}

        {/* Bottom Indicator Bar (iPhone Home Bar) */}
        <div
          className="py-2 flex justify-center items-center bg-transparent z-40"
          aria-hidden="true"
        >
          <div className="w-32 h-1 bg-stone-400/60 rounded-full" />
        </div>
      </main>
    </div>
  );
}
