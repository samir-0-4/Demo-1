import { useEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';

/**
 * Resilient image component with graceful loading state, cached-image sync,
 * and architectural fallback card if an asset fails to load.
 */
export function ImageWithFallback({
  src,
  alt,
  fallbackLabel = 'Academic Visual Placeholder',
  fallbackSubtext = 'Replace with institute campus or faculty photograph',
  className = '',
  containerClassName = '',
  priority = false,
}) {
  const imgRef = useRef(null);
  const [hasError, setHasError] = useState(!src);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setIsLoaded(true);
      } else {
        setHasError(true);
      }
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#172648] p-6 text-center text-slate-200 ${containerClassName}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-[#101B35] text-[#F59E0B]">
          <BookOpen className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-medium text-white">{fallbackLabel}</p>
        <p className="mt-1 max-w-xs text-xs text-slate-300">{fallbackSubtext}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#172648]/10 ${containerClassName}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#E8E0D2]/60"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
