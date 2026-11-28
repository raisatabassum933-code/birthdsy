import React, { useState, useEffect } from 'react';

interface ScrapbookImageProps {
  src: string;
  alt: string;
  onUpload: (dataUrl: string) => void;
  className?: string;
  overlayLabel?: string;
  overlayClassName?: string;
  fallbackTitle?: string;
}

export function ScrapbookImage({
  src,
  alt,
  onUpload,
  className = 'w-full h-full object-cover',
  overlayLabel = 'Upload',
  overlayClassName = 'text-[10px]',
  fallbackTitle = 'Birthday Memory',
}: ScrapbookImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === 'string') {
        onUpload(result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-pink-100 via-amber-50 to-purple-100 flex flex-col items-center justify-center p-3 text-center">
          <svg
            className="w-10 h-10 text-pink-400 mb-1.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <circle cx="8.5" cy="9.5" r="1.5" />
            <path d="M21 15l-4.5-4.5a2 2 0 0 0-2.8 0L6 18" />
          </svg>
          <span className="font-hand text-sm font-bold text-stone-600 leading-tight">
            {fallbackTitle}
          </span>
        </div>
      )}
      <label
        className={`absolute inset-0 bg-black/40 text-white font-bold flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity cursor-pointer text-center px-2 ${overlayClassName}`}
      >
        <span>{overlayLabel}</span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileChange}
          aria-label={`Upload replacement image for ${alt}`}
        />
      </label>
    </>
  );
}
