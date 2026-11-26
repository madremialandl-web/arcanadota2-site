import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [stage, setStage] = useState<'primary' | 'fallback' | 'failed'>('primary');

  useEffect(() => {
    setCurrentSrc(src);
    setStage('primary');
  }, [src]);

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc && fallbackSrc !== currentSrc) {
      setCurrentSrc(fallbackSrc);
      setStage('fallback');
    } else {
      setStage('failed');
    }
  };

  if (stage === 'failed') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-high via-surface-container-low to-surface text-on-surface-variant p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-accent-cyan" aria-hidden="true">
          swords
        </span>
        <span className="font-label text-label-md text-on-surface-variant line-clamp-2" dir="ltr">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
