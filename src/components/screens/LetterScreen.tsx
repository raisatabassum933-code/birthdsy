import { ScrapbookContent, ScrapbookPhotos } from '../../types/scrapbook';
import { EditableText } from '../EditableText';
import { ScrapbookImage } from '../ScrapbookImage';

interface LetterScreenProps {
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

export function LetterScreen({
  content,
  photoSrc,
  onUpdateContent,
  onUpdatePhoto,
  onBack,
  onNext,
}: LetterScreenProps) {
  return (
    <section
      aria-label="Personal Scrapbook Letter Screen"
      className="flex-1 flex flex-col justify-between p-6 paper-texture relative"
    >
      {/* Washi Tape */}
      <div className="washi-tape washi-tape-pink -top-2 right-8 w-28 rotate-1" />
      <div className="washi-tape washi-tape-blue top-8 left-4 w-20 -rotate-45" />

      {/* Top Navigation */}
      <div className="flex items-center justify-between z-10 mb-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back to cake ceremony"
          className="w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center text-stone-600 hover:bg-stone-50 active:scale-95 transition-transform cursor-pointer"
        >
          ←
        </button>
        <div className="font-hand text-xl font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
          Page 04 • Secret Letter
        </div>
        <div className="w-9" />
      </div>

      {/* Scrapbook Letter Container */}
      <div className="flex-1 overflow-y-auto pr-1 my-2">
        <div className="bg-[#FFFDF6] border-2 border-amber-200/90 rounded-2xl p-5 shadow-sm relative">
          {/* Stamp and Date in top right */}
          <div className="flex justify-between items-start mb-3 border-b border-amber-200/60 pb-3">
            <div>
              <EditableText
                as="span"
                value={content.letterHeaderLabel}
                onChange={(v) => onUpdateContent('letterHeaderLabel', v)}
                ariaLabel="Letter header label"
                className="text-xs uppercase tracking-widest font-sans font-black text-rose-400 inline-block"
              />
              <EditableText
                as="h4"
                value={content.letterSalutation}
                onChange={(v) => onUpdateContent('letterSalutation', v)}
                ariaLabel="Letter salutation"
                className="font-script text-2xl font-bold text-stone-800 block"
              />
            </div>

            {/* Vintage Postage Stamp */}
            <div className="w-14 h-16 border-2 border-dashed border-rose-300 bg-rose-50 rounded p-1 flex flex-col items-center justify-center text-center rotate-3 shadow-xs shrink-0">
              <span className="text-lg" aria-hidden="true">
                💌
              </span>
              <EditableText
                as="span"
                value={content.letterDate}
                onChange={(v) => onUpdateContent('letterDate', v)}
                ariaLabel="Postage stamp date"
                className="text-[9px] font-sans font-bold text-rose-500 leading-tight"
              />
            </div>
          </div>

          {/* Small friend's photo insert next to letter body */}
          <div className="float-right ml-3 mb-2 p-1.5 bg-white border border-stone-300 rounded-lg shadow-sm rotate-2 w-28 group relative">
            <div className="relative aspect-[4/5] rounded overflow-hidden bg-stone-100">
              <ScrapbookImage
                src={photoSrc}
                alt="Friend photo"
                fallbackTitle="Pure joy"
                overlayLabel="Change Photo"
                overlayClassName="text-[9px]"
                onUpload={(dataUrl) => onUpdatePhoto('letterFriend', dataUrl)}
                className="w-full h-full object-cover"
              />
            </div>
            <EditableText
              as="p"
              value={content.letterPhotoCaption}
              onChange={(v) => onUpdateContent('letterPhotoCaption', v)}
              ariaLabel="Letter photo caption"
              className="text-[10px] text-center font-hand text-pink-600 mt-1 block"
            />
          </div>

          {/* Handwritten Letter Body (Fully Editable) */}
          <div className="font-hand text-xl text-stone-800 space-y-3 leading-relaxed">
            <EditableText
              as="p"
              value={content.letterParagraph1}
              onChange={(v) => onUpdateContent('letterParagraph1', v)}
              multiline
              ariaLabel="Letter paragraph 1"
              className="block"
            />
            <EditableText
              as="p"
              value={content.letterParagraph2}
              onChange={(v) => onUpdateContent('letterParagraph2', v)}
              multiline
              ariaLabel="Letter paragraph 2"
              className="block"
            />
            <EditableText
              as="p"
              value={content.letterParagraph3}
              onChange={(v) => onUpdateContent('letterParagraph3', v)}
              multiline
              ariaLabel="Letter paragraph 3"
              className="block"
            />
            <EditableText
              as="p"
              value={content.letterSignature}
              onChange={(v) => onUpdateContent('letterSignature', v)}
              multiline
              ariaLabel="Letter signature"
              className="pt-2 font-script text-2xl text-purple-700 font-bold block"
            />
          </div>

          {/* Stickers on Letter */}
          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-amber-200/60">
            <span className="text-2xl animate-wiggle select-none" aria-hidden="true">
              🍒
            </span>
            <EditableText
              as="span"
              value={content.letterFooterSticker}
              onChange={(v) => onUpdateContent('letterFooterSticker', v)}
              ariaLabel="Letter footer sticker"
              className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-hand font-bold text-base"
            />
            <span className="text-2xl animate-float select-none" aria-hidden="true">
              ✨
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="w-full pb-4 pt-2 flex justify-between items-center gap-3 z-20">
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
          className="flex-1 py-3.5 px-6 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-fun font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
        >
          <span>Explore Photo Scrapbook</span>
          <span aria-hidden="true">📷 →</span>
        </button>
      </div>
    </section>
  );
}
