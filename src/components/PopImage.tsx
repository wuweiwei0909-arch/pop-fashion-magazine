import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface PopImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackBg?: string;
}

export function PopImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackBg = 'bg-pop-yellow',
}: PopImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center halftone-subtle ${fallbackBg} text-comic-ink ${className}`}
      >
        <div className="w-10 h-10 rounded-full border-2 border-comic-ink bg-comic-paper flex items-center justify-center pop-shadow-sm">
          <Sparkles className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-label text-label-sm leading-tight max-w-[16ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
