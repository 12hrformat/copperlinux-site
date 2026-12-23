import { useEffect, useRef } from 'react';
import { assetUrl } from '../lib/assets';

interface LiquidLogoVideoProps {
  caption?: string;
}

export function LiquidLogoVideo({ caption }: LiquidLogoVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
    } else {
      video.play().catch(() => {
        /* autoplay may be blocked by browser policy; Cu fallback stays underneath */
      });
    }
  }, []);

  return (
    <figure className="flex flex-col items-center lg:items-end">
      <div className="relative aspect-square w-full max-w-[390px] overflow-hidden rounded-sm border border-[#262A35] bg-[#000000] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
        {/* Fallback Cu emblem shown if video fails to load */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-display text-6xl font-semibold tracking-tighter text-[#D77942]"
        >
          Cu
        </div>
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-label="Animated Copper Linux logo"
          className="relative h-full w-full bg-[#000000] object-cover"
        >
          <source src={assetUrl('/assets/liquid-logo.mp4')} type="video/mp4" />
        </video>
      </div>
      {caption && (
        <figcaption className="mt-2.5 max-w-[390px] text-center text-xs leading-relaxed text-[#89919D] lg:text-right">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
