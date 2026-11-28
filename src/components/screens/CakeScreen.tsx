import { CandleId, ScrapbookContent } from '../../types/scrapbook';
import { EditableText } from '../EditableText';

interface CakeScreenProps {
  content: ScrapbookContent;
  candleStates: Record<CandleId, boolean>;
  onToggleCandle: (id: CandleId) => void;
  onBlowOrRelight: () => void;
  onUpdateContent: <K extends keyof ScrapbookContent>(
    key: K,
    value: ScrapbookContent[K],
  ) => void;
  onBack: () => void;
  onNext: () => void;
}

export function CakeScreen({
  content,
  candleStates,
  onToggleCandle,
  onBlowOrRelight,
  onUpdateContent,
  onBack,
  onNext,
}: CakeScreenProps) {
  const anyLit = candleStates[1] || candleStates[2] || candleStates[3];

  const instructionText = anyLit
    ? "Tap each candle to light, or press 'Blow Candles' to make your wish come true! ✨"
    : 'Hooray! The candles have been blown and your wish is flying up to the stars! 🌟';

  return (
    <section
      aria-label="Cake Ceremony Screen"
      className="flex-1 flex flex-col justify-between p-6 gingham-pattern relative"
    >
      {/* Washi Tape */}
      <div className="washi-tape washi-tape-yellow -top-2 left-10 w-28 -rotate-2" />

      {/* Top Bar */}
      <div className="flex items-center justify-between z-10">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back to introduction screen"
          className="w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center text-stone-600 hover:bg-stone-50 active:scale-95 transition-transform cursor-pointer"
        >
          ←
        </button>
        <div className="font-hand text-xl font-bold text-pink-600 bg-pink-100 px-3 py-1 rounded-full border border-pink-200">
          Page 03 • Cake Ceremony
        </div>
        <div className="w-9" />
      </div>

      {/* Main Cake Stage */}
      <div className="my-auto flex flex-col items-center text-center w-full py-4">
        <div className="bg-white/90 backdrop-blur-sm border-2 border-stone-800 rounded-3xl p-5 shadow-[4px_4px_0px_#33272A] w-full max-w-sm relative">
          <EditableText
            as="h3"
            value={content.cakeTitle}
            onChange={(v) => onUpdateContent('cakeTitle', v)}
            ariaLabel="Cake ceremony title"
            className="font-script text-2xl font-black text-purple-700 mb-1 block"
          />
          <p className="font-hand text-lg text-stone-600 mb-4 min-h-[3rem] flex items-center justify-center">
            {instructionText}
          </p>

          {/* SVG Big Illustrated Tier Cake with Candles */}
          <div className="relative w-64 h-56 mx-auto my-2 select-none">
            <svg className="w-full h-full" viewBox="0 0 240 220" role="img" aria-label="Three-tier birthday cake with three interactive candles">
              {/* Cake Stand Plate */}
              <ellipse
                cx="120"
                cy="205"
                rx="95"
                ry="12"
                fill="#E2DCF7"
                stroke="#33272A"
                strokeWidth="3"
              />
              <path
                d="M100,205 L105,218 L135,218 L140,205 Z"
                fill="#C4B5FD"
                stroke="#33272A"
                strokeWidth="2.5"
              />

              {/* Bottom Cake Tier (Strawberry Pink with Cream Frosting) */}
              <path
                d="M35,150 Q120,165 205,150 L205,190 Q120,205 35,190 Z"
                fill="#F472B6"
                stroke="#33272A"
                strokeWidth="3"
              />
              <path
                d="M35,150 Q45,168 55,150 Q65,168 75,150 Q85,168 95,150 Q105,168 115,150 Q125,168 135,150 Q145,168 155,150 Q165,168 175,150 Q185,168 195,150 Q205,168 205,150"
                fill="#FFFBEB"
                stroke="#33272A"
                strokeWidth="2"
              />
              <circle cx="60" cy="180" r="4" fill="#FEF08A" />
              <circle cx="90" cy="183" r="4" fill="#BAE6FD" />
              <circle cx="120" cy="184" r="4" fill="#FBCFE8" />
              <circle cx="150" cy="183" r="4" fill="#FEF08A" />
              <circle cx="180" cy="180" r="4" fill="#BAE6FD" />

              {/* Middle Cake Tier (Soft Lavender & Berries) */}
              <path
                d="M55,105 Q120,120 185,105 L185,145 Q120,160 55,145 Z"
                fill="#C084FC"
                stroke="#33272A"
                strokeWidth="3"
              />
              <path
                d="M55,105 Q68,122 80,105 Q92,122 105,105 Q118,122 132,105 Q145,122 160,105 Q172,122 185,105"
                fill="#FFFFFF"
                stroke="#33272A"
                strokeWidth="2"
              />
              <circle
                cx="80"
                cy="100"
                r="7"
                fill="#EF4444"
                stroke="#33272A"
                strokeWidth="1.5"
              />
              <circle
                cx="120"
                cy="98"
                r="8"
                fill="#EF4444"
                stroke="#33272A"
                strokeWidth="1.5"
              />
              <circle
                cx="160"
                cy="100"
                r="7"
                fill="#EF4444"
                stroke="#33272A"
                strokeWidth="1.5"
              />

              {/* Top Cake Tier (Pastel Butter Yellow) */}
              <path
                d="M75,65 Q120,78 165,65 L165,100 Q120,112 75,100 Z"
                fill="#FDE047"
                stroke="#33272A"
                strokeWidth="3"
              />
              <ellipse
                cx="120"
                cy="65"
                rx="45"
                ry="12"
                fill="#FEF9C3"
                stroke="#33272A"
                strokeWidth="2.5"
              />

              {/* Candle 1 (Left - Blue Striped) */}
              <g
                className="cursor-pointer"
                onClick={() => onToggleCandle(1)}
                role="button"
                tabIndex={0}
                aria-label={`Toggle Candle 1 (${candleStates[1] ? 'lit' : 'blown out'})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleCandle(1);
                  }
                }}
              >
                <rect
                  x="90"
                  y="30"
                  width="8"
                  height="35"
                  rx="3"
                  fill="#60A5FA"
                  stroke="#33272A"
                  strokeWidth="2"
                />
                <line x1="90" y1="38" x2="98" y2="35" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="90" y1="48" x2="98" y2="45" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="90" y1="58" x2="98" y2="55" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="94" y1="30" x2="94" y2="22" stroke="#33272A" strokeWidth="2" />
                {candleStates[1] ? (
                  <g className="flame-anim">
                    <ellipse cx="94" cy="14" rx="5.5" ry="9" fill="#FB923C" />
                    <ellipse cx="94" cy="15" rx="3" ry="5.5" fill="#FEF08A" />
                  </g>
                ) : (
                  <text x="88" y="15" fontSize="14">
                    💨
                  </text>
                )}
              </g>

              {/* Candle 2 (Center - Pink Striped) */}
              <g
                className="cursor-pointer"
                onClick={() => onToggleCandle(2)}
                role="button"
                tabIndex={0}
                aria-label={`Toggle Candle 2 (${candleStates[2] ? 'lit' : 'blown out'})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleCandle(2);
                  }
                }}
              >
                <rect
                  x="116"
                  y="24"
                  width="8"
                  height="40"
                  rx="3"
                  fill="#F472B6"
                  stroke="#33272A"
                  strokeWidth="2"
                />
                <line x1="116" y1="34" x2="124" y2="31" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="116" y1="44" x2="124" y2="41" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="116" y1="54" x2="124" y2="51" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="120" y1="24" x2="120" y2="16" stroke="#33272A" strokeWidth="2" />
                {candleStates[2] ? (
                  <g className="flame-anim">
                    <ellipse cx="120" cy="8" rx="6" ry="10" fill="#FB923C" />
                    <ellipse cx="120" cy="9" rx="3.5" ry="6" fill="#FEF08A" />
                  </g>
                ) : (
                  <text x="114" y="9" fontSize="14">
                    💨
                  </text>
                )}
              </g>

              {/* Candle 3 (Right - Mint Green Striped) */}
              <g
                className="cursor-pointer"
                onClick={() => onToggleCandle(3)}
                role="button"
                tabIndex={0}
                aria-label={`Toggle Candle 3 (${candleStates[3] ? 'lit' : 'blown out'})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleCandle(3);
                  }
                }}
              >
                <rect
                  x="142"
                  y="30"
                  width="8"
                  height="35"
                  rx="3"
                  fill="#34D399"
                  stroke="#33272A"
                  strokeWidth="2"
                />
                <line x1="142" y1="38" x2="150" y2="35" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="142" y1="48" x2="150" y2="45" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="142" y1="58" x2="150" y2="55" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="146" y1="30" x2="146" y2="22" stroke="#33272A" strokeWidth="2" />
                {candleStates[3] ? (
                  <g className="flame-anim">
                    <ellipse cx="146" cy="14" rx="5.5" ry="9" fill="#FB923C" />
                    <ellipse cx="146" cy="15" rx="3" ry="5.5" fill="#FEF08A" />
                  </g>
                ) : (
                  <text x="140" y="14" fontSize="14">
                    💨
                  </text>
                )}
              </g>
            </svg>
          </div>

          {/* Candle Status Controls */}
          <div className="flex justify-center gap-2 mt-2">
            <button
              type="button"
              onClick={() => onToggleCandle(1)}
              className="text-xs px-2.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold hover:bg-blue-100 cursor-pointer transition-colors"
            >
              Candle 1 {candleStates[1] ? '🔥' : '💨'}
            </button>
            <button
              type="button"
              onClick={() => onToggleCandle(2)}
              className="text-xs px-2.5 py-1.5 rounded-full bg-pink-50 border border-pink-200 text-pink-700 font-bold hover:bg-pink-100 cursor-pointer transition-colors"
            >
              Candle 2 {candleStates[2] ? '🔥' : '💨'}
            </button>
            <button
              type="button"
              onClick={() => onToggleCandle(3)}
              className="text-xs px-2.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold hover:bg-emerald-100 cursor-pointer transition-colors"
            >
              Candle 3 {candleStates[3] ? '🔥' : '💨'}
            </button>
          </div>

          {/* Blow Out Candles CTA Button */}
          <button
            type="button"
            onClick={onBlowOrRelight}
            className="mt-4 w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-stone-900 font-fun text-base sm:text-lg font-bold shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 border-2 border-stone-800 cursor-pointer"
          >
            {anyLit ? (
              <span>🌬️ Blow the Candles!</span>
            ) : (
              <span>✨ All Wishes Made! Relight Candles 🕯️</span>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="w-full pb-4 flex justify-between items-center gap-3 z-20">
        <button
          type="button"
          onClick={onBack}
          className="py-3 px-4 rounded-xl bg-white hover:bg-stone-50 text-stone-700 font-bold text-sm border border-stone-300 cursor-pointer transition-colors"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="flex-1 py-3.5 px-6 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-fun font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
        >
          <span>Read Personal Letter</span>
          <span aria-hidden="true">💌 →</span>
        </button>
      </div>
    </section>
  );
}
