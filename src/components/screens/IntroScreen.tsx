import { ScrapbookContent, ScrapbookPhotos } from '../../types/scrapbook';
import { EditableText } from '../EditableText';
import { ScrapbookImage } from '../ScrapbookImage';

interface IntroScreenProps {
  content: ScrapbookContent;
  photoSrc: string;
  onUpdateContent: <K extends keyof ScrapbookContent>(
    key: K,
    value: ScrapbookContent[K],
  ) => void;
  onUpdatePhoto: (key: keyof ScrapbookPhotos, dataUrl: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function IntroScreen({
  content,
  photoSrc,
  onUpdateContent,
  onUpdatePhoto,
  onBack,
  onNext,
}: IntroScreenProps) {
  return (
    <section
      aria-label="Birthday Introduction Screen"
      className="flex-1 flex flex-col justify-between p-6 paper-texture relative"
    >
      {/* Decorative Washi Tapes */}
      <div className="washi-tape washi-tape-blue -top-2 right-12 w-32 rotate-2" />
      <div className="washi-tape washi-tape-dots bottom-3 left-4 w-28 -rotate-3" />

      {/* Top Header Navigation */}
      <div className="flex items-center justify-between z-10">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back to welcome screen"
          className="w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center text-stone-600 hover:bg-stone-50 active:scale-95 transition-transform cursor-pointer"
        >
          ←
        </button>
        <div className="font-hand text-xl font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          Page 02 • Introduction
        </div>
        <div className="w-9" />
      </div>

      {/* Scrapbook Collage Greeting */}
      <div className="my-auto flex flex-col items-center py-4">
        {/* Polaroid Frame with Birthday Girl's Image */}
        <div className="polaroid -rotate-3 relative mb-5 max-w-[240px] w-full">
          <div className="washi-tape washi-tape-pink -top-3 left-1/2 -translate-x-1/2 w-20" />
          <div className="overflow-hidden rounded-lg aspect-[4/5] bg-stone-100 relative group">
            <ScrapbookImage
              src={photoSrc}
              alt="Birthday Friend"
              fallbackTitle="Birthday Queen"
              overlayLabel="📷 Click to change photo"
              overlayClassName="text-[11px]"
              onUpload={(dataUrl) => onUpdatePhoto('introHero', dataUrl)}
              className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
            />
          </div>
          {/* Cute Handwritten caption below polaroid */}
          <div className="mt-3 text-center">
            <EditableText
              as="p"
              value={content.introGreeting}
              onChange={(v) => onUpdateContent('introGreeting', v)}
              ariaLabel="Birthday greeting"
              className="font-script text-2xl font-bold text-stone-800 block"
            />
            <EditableText
              as="p"
              value={content.introSubcaption}
              onChange={(v) => onUpdateContent('introSubcaption', v)}
              ariaLabel="Polaroid subcaption"
              className="font-hand text-lg text-pink-500 font-bold block"
            />
          </div>
        </div>

        {/* Korean Scrapbook Message Box */}
        <div className="bg-amber-50/90 border-2 border-stone-800/80 rounded-2xl p-4 shadow-[4px_4px_0px_#33272A] w-full text-center relative mt-1">
          <div className="absolute -top-5 -right-3 text-3xl select-none" aria-hidden="true">
            🧸
          </div>
          <EditableText
            as="p"
            value={content.introQuote}
            onChange={(v) => onUpdateContent('introQuote', v)}
            multiline
            ariaLabel="Birthday quote"
            className="font-hand text-2xl text-stone-800 leading-snug font-bold block"
          />
          <div className="flex items-center justify-center gap-2 mt-2 pt-2 border-t border-amber-200 flex-wrap">
            <EditableText
              as="span"
              value={content.introTag1}
              onChange={(v) => onUpdateContent('introTag1', v)}
              ariaLabel="First tag"
              className="text-xs bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded-full font-sans"
            />
            <EditableText
              as="span"
              value={content.introTag2}
              onChange={(v) => onUpdateContent('introTag2', v)}
              ariaLabel="Second tag"
              className="text-xs bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full font-sans"
            />
          </div>
        </div>
      </div>

      {/* Bottom Next CTA */}
      <div className="w-full pb-4 flex justify-between items-center gap-3 z-20">
        <button
          type="button"
          onClick={onBack}
          className="py-3 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-sm border border-stone-300 cursor-pointer transition-colors"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="flex-1 py-3.5 px-6 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-fun font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
        >
          <span>Make a Wish &amp; Blow Cake</span>
          <span aria-hidden="true">🎂 →</span>
        </button>
      </div>
    </section>
  );
}
