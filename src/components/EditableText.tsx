import React, { useEffect, useRef } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (next: string) => void;
  as?: 'p' | 'span' | 'h2' | 'h3' | 'h4' | 'h5';
  className?: string;
  multiline?: boolean;
  ariaLabel?: string;
}

export function EditableText({
  value,
  onChange,
  as: Tag = 'span',
  className = '',
  multiline = false,
  ariaLabel = 'Editable text',
}: EditableTextProps) {
  const elRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (el && document.activeElement !== el && el.innerText !== value) {
      el.innerText = value;
    }
  }, [value]);

  const handleBlur = () => {
    const el = elRef.current;
    if (!el) return;
    const next = el.innerText.trim();
    if (next && next !== value) {
      onChange(next);
    } else if (!next) {
      el.innerText = value;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!multiline && e.key === 'Enter') {
      e.preventDefault();
      elRef.current?.blur();
    }
  };

  return (
    <Tag
      ref={elRef as React.RefObject<never>}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-label={ariaLabel}
      title="Click to customize text"
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className={`editable-text focus-visible:outline-pink-500 ${className}`}
    >
      {value}
    </Tag>
  );
}
