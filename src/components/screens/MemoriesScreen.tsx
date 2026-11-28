import React from 'react';
import { ScrapbookContent, ScrapbookPhotos } from '../../types/scrapbook';
import { EditableText } from '../EditableText';
import { ScrapbookImage } from '../ScrapbookImage';

interface MemoriesScreenProps {
  content: ScrapbookContent;
  photos: ScrapbookPhotos;
  onUpdateContent: <K extends keyof ScrapbookContent>(
    key: K,
    value: ScrapbookContent[K],
  ) => void;
  onUpdatePhoto: (key: keyof ScrapbookPhotos, dataUrl: string | null) => void;
  onBack: () => void;
  onNext: () => void;
}

const EXTRA_SLOTS: Array<{
  key: 'extra7' | 'extra8' | 'extra9' | 'extra10';
  label: string;
  colorClass: string;
}> = [
  {
    key: 'extra7',
    label: '+ Photo 7',
    colorClass:
      'bg-pink-50 border-pink-300 text-pink-500 hover:bg-pink-100',
  },
  {
    key: 'extra8',
    label: '+ Photo 8',
    colorClass:
      'bg-blue-50 border-blue-300 text-blue-500 hover:bg-blue-100',
  },
  {
    key: 'extra9',
    label: '+ Photo 9',
    colorClass:
      'bg-yellow-50 border-yellow-300 text-yellow-600 hover:bg-yellow-100',
  },
  {
    key: 'extra10',
    label: '+ Photo 10',
    colorClass:
      'bg-purple-50 border-purple-300 text-purple-600 hover:bg-purple-100',
  },
];

export function MemoriesScreen({
  content,
  photos,
  onUpdateContent,
  onUpdatePhoto,
  onBack,
  onNext,
}: MemoriesScreenProps) {
  const handleExtraUpload = (
    key: 'extra7' | 'extra8' | 'extra9' | 'extra10',
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === 'string') {
        onUpdatePhoto(key, result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <section
      aria-label="Scrapbook Photo Memories Collage"
      className="flex-1 flex flex-col justify-between p-4 paper-texture relative"
    >
      {/* Washi Tape */}
      <div className="washi-tape washi-tape-yellow -top-2 left-1/3 w-36 rotate-1" />

      {/* Top Bar */}
      <div className="flex items-center justify-between z-10 px-2 pt-1 mb-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back to personal letter"
          className="w-9 h-9 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center text-stone-600 hover:bg-stone-50 active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          ←
        </button>
        <div className="text-center px-2">
          <EditableText
            as="h3"
            value={content.memoriesTitle}
            onChange={(v) => onUpdateContent('memoriesTitle', v)}
            ariaLabel="Memories scrapbook title"
            className="font-hand text-2xl font-bold text-purple-700 block"
          />
          <EditableText
            as="p"
            value={content.memoriesSubtitle}
            onChange={(v) => onUpdateContent('memoriesSubtitle', v)}
            ariaLabel="Memories scrapbook subtitle"
            className="text-[11px] text-stone-500 font-sans block"
          />
        </div>
        <div className="w-9 shrink-0" />
      </div>

      {/* Scrollable Scrapbook Collage Grid */}
      <div className="flex-1 overflow-y-auto px-1 py-2 space-y-4 max-h-[640px]">
        {/* Photo Row 1: Two Polaroids with Washi Tape */}
        <div className="grid grid-cols-2 gap-3">
          {/* Photo 1 */}
          <div className="polaroid -rotate-3 relative group">
            <div className="washi-tape washi-tape-pink -top-2.5 left-4 w-16" />
            <div className="aspect-[3/4] overflow-hidden rounded bg-stone-100 relative">
              <ScrapbookImage
                src={photos.memory1}
                alt="Memory 1"
                fallbackTitle="Floral Gardens"
                onUpload={(dataUrl) => onUpdatePhoto('memory1', dataUrl)}
              />
            </div>
            <EditableText
              as="p"
              value={content.memory1Caption}
              onChange={(v) => onUpdateContent('memory1Caption', v)}
              ariaLabel="Memory 1 caption"
              className="font-hand text-lg text-center text-stone-700 mt-2 font-bold leading-tight block"
            />
          </div>

          {/* Photo 2 */}
          <div className="polaroid rotate-3 relative group">
            <div className="washi-tape washi-tape-blue -top-2.5 right-4 w-16" />
            <div className="aspect-[3/4] overflow-hidden rounded bg-stone-100 relative">
              <ScrapbookImage
                src={photos.memory2}
                alt="Memory 2"
                fallbackTitle="That Glow"
                onUpload={(dataUrl) => onUpdatePhoto('memory2', dataUrl)}
              />
            </div>
            <EditableText
              as="p"
              value={content.memory2Caption}
              onChange={(v) => onUpdateContent('memory2Caption', v)}
              ariaLabel="Memory 2 caption"
              className="font-hand text-lg text-center text-stone-700 mt-2 font-bold leading-tight block"
            />
          </div>
        </div>

        {/* Photo Row 2: Wide Film Strip Style with Flowers & Gift Box */}
        <div className="bg-white p-3 rounded-2xl border-2 border-stone-800 shadow-[3px_3px_0px_#33272A] relative">
          <div className="washi-tape washi-tape-yellow -top-3 right-6 w-24" />
          <div className="flex items-center gap-3">
            <div className="w-1/2 aspect-square rounded-xl overflow-hidden relative group bg-stone-100">
              <ScrapbookImage
                src={photos.memory3}
                alt="Memory 3"
                fallbackTitle="Flower Surprise"
                onUpload={(dataUrl) => onUpdatePhoto('memory3', dataUrl)}
              />
            </div>
            <div className="w-1/2">
              <EditableText
                as="span"
                value={content.memory3Badge}
                onChange={(v) => onUpdateContent('memory3Badge', v)}
                ariaLabel="Memory 3 badge"
                className="text-xs bg-pink-100 text-pink-700 font-bold px-2 py-0.5 rounded-full font-sans inline-block"
              />
              <EditableText
                as="h5"
                value={content.memory3Title}
                onChange={(v) => onUpdateContent('memory3Title', v)}
                ariaLabel="Memory 3 title"
                className="font-script text-xl font-bold text-stone-800 mt-1 block"
              />
              <EditableText
                as="p"
                value={content.memory3Quote}
                onChange={(v) => onUpdateContent('memory3Quote', v)}
                multiline
                ariaLabel="Memory 3 quote"
                className="font-hand text-base text-stone-600 leading-snug mt-1 block"
              />
            </div>
          </div>
        </div>

        {/* Photo Row 3: Two Polaroids */}
        <div className="grid grid-cols-2 gap-3">
          {/* Photo 4 */}
          <div className="polaroid rotate-2 relative group">
            <div className="washi-tape washi-tape-dots -top-2.5 left-4 w-16" />
            <div className="aspect-[3/4] overflow-hidden rounded bg-stone-100 relative">
              <ScrapbookImage
                src={photos.memory4}
                alt="Memory 4"
                fallbackTitle="Cafe Cozy Vibes"
                onUpload={(dataUrl) => onUpdatePhoto('memory4', dataUrl)}
              />
            </div>
            <EditableText
              as="p"
              value={content.memory4Caption}
              onChange={(v) => onUpdateContent('memory4Caption', v)}
              ariaLabel="Memory 4 caption"
              className="font-hand text-lg text-center text-stone-700 mt-2 font-bold leading-tight block"
            />
          </div>

          {/* Photo 5 */}
          <div className="polaroid -rotate-2 relative group">
            <div className="washi-tape washi-tape-pink -top-2.5 right-4 w-16" />
            <div className="aspect-[3/4] overflow-hidden rounded bg-stone-100 relative">
              <ScrapbookImage
                src={photos.memory5}
                alt="Memory 5"
                fallbackTitle="Mehndi Days"
                onUpload={(dataUrl) => onUpdatePhoto('memory5', dataUrl)}
              />
            </div>
            <EditableText
              as="p"
              value={content.memory5Caption}
              onChange={(v) => onUpdateContent('memory5Caption', v)}
              ariaLabel="Memory 5 caption"
              className="font-hand text-lg text-center text-stone-700 mt-2 font-bold leading-tight block"
            />
          </div>
        </div>

        {/* Photo Row 4: Elegance Collage Card */}
        <div className="bg-amber-50/90 border-2 border-stone-800 rounded-2xl p-3 shadow-[3px_3px_0px_#33272A] flex items-center gap-3 relative">
          <div className="w-1/3 aspect-[3/4] rounded-xl overflow-hidden relative group shadow-sm bg-stone-100">
            <ScrapbookImage
              src={photos.memory6}
              alt="Memory 6"
              fallbackTitle="Traditional Grace"
              overlayClassName="text-[9px]"
              onUpload={(dataUrl) => onUpdatePhoto('memory6', dataUrl)}
            />
          </div>
          <div className="w-2/3">
            <EditableText
              as="span"
              value={content.memory6Badge}
              onChange={(v) => onUpdateContent('memory6Badge', v)}
              ariaLabel="Memory 6 badge"
              className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full font-sans inline-block"
            />
            <EditableText
              as="h5"
              value={content.memory6Title}
              onChange={(v) => onUpdateContent('memory6Title', v)}
              ariaLabel="Memory 6 title"
              className="font-script text-xl font-bold text-stone-800 mt-1 block"
            />
            <EditableText
              as="p"
              value={content.memory6Caption}
              onChange={(v) => onUpdateContent('memory6Caption', v)}
              multiline
              ariaLabel="Memory 6 caption"
              className="font-hand text-base text-stone-600 leading-snug mt-1 block"
            />
          </div>
        </div>

        {/* Scrapbook Photo Slots (Up to 10 photos supported) */}
        <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-sm text-center">
          <p className="font-hand text-lg text-stone-600 mb-2 font-bold">
            Add More Polaroids to Your Scrapbook 📷
          </p>
          <div className="grid grid-cols-4 gap-2">
            {EXTRA_SLOTS.map((slot) => {
              const slotSrc = photos[slot.key];
              if (slotSrc) {
                return (
                  <div
                    key={slot.key}
                    className="aspect-square rounded-lg border-2 border-stone-200 overflow-hidden relative group bg-stone-100 shadow-xs"
                  >
                    <img
                      src={slotSrc}
                      alt={slot.label}
                      className="w-full h-full object-cover"
                    />
                    <label className="absolute inset-0 bg-black/45 text-white text-[9px] font-bold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <span>Replace</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleExtraUpload(slot.key, e)}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => onUpdatePhoto(slot.key, null)}
                      aria-label={`Remove ${slot.label}`}
                      className="absolute top-1 right-1 w-4 h-4 rounded-full bg-stone-900/70 text-white text-[10px] leading-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                );
              }
              return (
                <label
                  key={slot.key}
                  className={`aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer text-xs font-hand font-bold transition-colors ${slot.colorClass}`}
                >
                  <span>{slot.label}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleExtraUpload(slot.key, e)}
                  />
                </label>
              );
            })}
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
          className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-95 text-white font-fun font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
        >
          <span>Open Final Surprise!</span>
          <span aria-hidden="true">🎁 ✨</span>
        </button>
      </div>
    </section>
  );
}
