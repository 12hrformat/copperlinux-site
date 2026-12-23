import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  surface?: 'dark' | 'light';
  priority?: boolean;
  className?: string;
}

export function MediaFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/9]',
  surface = 'dark',
  priority = false,
  className = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  const borderClass = surface === 'dark' ? 'border-[#262A35]' : 'border-[#D2C5B2]';
  const bgClass = surface === 'dark' ? 'bg-[#090B10]' : 'bg-[#E6DAC8]';
  const captionClass = surface === 'dark' ? 'text-[#89919D]' : 'text-[#545A66]';

  return (
    <figure className={className}>
      <div className={`relative w-full overflow-hidden border ${borderClass} ${bgClass} rounded-sm ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center drafting-grid-dark">
            <Layers className="h-7 w-7 text-[#D77942]" aria-hidden="true" />
            <p className="max-w-sm text-sm text-[#B8B2A9]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className={`mt-2.5 text-xs leading-relaxed ${captionClass}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
