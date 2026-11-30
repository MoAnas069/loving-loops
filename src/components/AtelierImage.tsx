import React, { useState } from 'react';
import { ImageAsset } from '../types';

interface AtelierImageProps {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
  hoverZoom?: boolean;
}

export const AtelierImage: React.FC<AtelierImageProps> = ({
  image,
  className = '',
  priority = false,
  hoverZoom = true,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const getAspectClass = (aspect: ImageAsset['aspectRatio']) => {
    switch (aspect) {
      case '4/5':
        return 'aspect-[4/5]';
      case '1/1':
        return 'aspect-square';
      case '16/9':
        return 'aspect-[16/9]';
      case '3/4':
        return 'aspect-[3/4]';
      case '5/4':
        return 'aspect-[5/4]';
      default:
        return 'aspect-[4/5]';
    }
  };

  const getPaletteGradient = (theme: ImageAsset['paletteTheme'] = 'sand') => {
    switch (theme) {
      case 'blush':
        return 'from-[#FDF7F4] via-[#F6ECE8] to-[#EEDCD4]';
      case 'botanical':
        return 'from-[#F7F9F6] via-[#EDF2EB] to-[#DEE7DC]';
      case 'rose':
        return 'from-[#FCF6F4] via-[#F4EBE6] to-[#E9D9D2]';
      case 'earth':
        return 'from-[#FBF8F4] via-[#F2EDE4] to-[#E2D8C9]';
      case 'sand':
      default:
        return 'from-[#FCFAF7] via-[#F5EFE8] to-[#EAE2D7]';
    }
  };

  const hasRealImage = Boolean(image.src && !error);

  return (
    <div
      className={`relative overflow-hidden bg-atelier-bg-secondary ${getAspectClass(
        image.aspectRatio
      )} border border-atelier-border/60 transition-all duration-700 ${
        hoverZoom ? 'group' : ''
      } ${className}`}
    >
      {hasRealImage ? (
        <>
          <img
            src={image.src}
            alt={image.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            className={`w-full h-full object-cover transition-all duration-700 ${
              hoverZoom ? 'group-hover:scale-105' : ''
            } ${loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}
          />
          {!loaded && (
            <div className={`absolute inset-0 bg-gradient-to-br ${getPaletteGradient(image.paletteTheme)} animate-pulse`} />
          )}
        </>
      ) : (
        /* Architectural Atelier Placeholder Canvas */
        <div
          className={`absolute inset-0 bg-gradient-to-br ${getPaletteGradient(
            image.paletteTheme
          )} p-6 flex flex-col justify-between select-none transition-transform duration-700 ${
            hoverZoom ? 'group-hover:scale-[1.02]' : ''
          }`}
        >
          {/* Top Plate Index */}
          <div className="flex items-center justify-between text-[11px] tracking-widest uppercase font-mono text-atelier-text-secondary/70">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-atelier-ribbon inline-block" />
              Plate — Loving Loops
            </span>
            <span className="text-[10px] bg-white/70 backdrop-blur-sm px-2 py-0.5 rounded border border-atelier-border/50">
              {image.aspectRatio}
            </span>
          </div>

          {/* Central Botanical / Ribbon Motif */}
          <div className="my-auto flex flex-col items-center justify-center text-center px-4">
            <div className="w-16 h-16 mb-4 text-atelier-botanical/50 flex items-center justify-center">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" className="w-12 h-12 stroke-[1.2]">
                <path d="M24 6C24 6 16 16 16 26C16 32 20 38 24 42C28 38 32 32 32 26C32 16 24 6 24 6Z" />
                <path d="M24 12V38" strokeDasharray="2 3" />
                <path d="M18 20C21 21 24 21 27 18" />
                <path d="M19 28C22 29 25 28 29 25" />
              </svg>
            </div>
            <p className="font-serif text-lg md:text-xl text-atelier-text tracking-wide max-w-[220px] leading-snug">
              {image.placeholderLabel}
            </p>
            {image.caption && (
              <p className="text-xs text-atelier-text-secondary mt-2 max-w-[200px] font-light leading-relaxed">
                {image.caption}
              </p>
            )}
          </div>

          {/* Bottom Metatag */}
          <div className="flex items-center justify-between border-t border-atelier-border/50 pt-3 text-[10px] tracking-wider text-atelier-text-secondary/80">
            <span>Kasaragod Studio Creation</span>
            <span className="font-serif italic capitalize">Handcrafted by Nafiha</span>
          </div>
        </div>
      )}

      {/* Tactile Inner Border Sheen */}
      <div className="absolute inset-0 pointer-events-none border border-white/20" />
    </div>
  );
};
