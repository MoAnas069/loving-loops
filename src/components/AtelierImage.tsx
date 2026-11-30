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

  const getThemeStyling = (theme: ImageAsset['paletteTheme'] = 'sand') => {
    switch (theme) {
      case 'blush':
        return {
          bg: 'from-[#FDF7F5] via-[#F5ECE7] to-[#E9D9D2]',
          stroke: '#C48A7A',
          ribbon: '#D4A999',
          accent: '#7D584F',
        };
      case 'botanical':
        return {
          bg: 'from-[#F8FAF7] via-[#EDF2EB] to-[#DDE6DA]',
          stroke: '#586A55',
          ribbon: '#8A9E86',
          accent: '#334430',
        };
      case 'rose':
        return {
          bg: 'from-[#FCF5F3] via-[#F3E7E2] to-[#E5D4CD]',
          stroke: '#B87868',
          ribbon: '#D49B8E',
          accent: '#6E4338',
        };
      case 'earth':
        return {
          bg: 'from-[#FAF7F3] via-[#EFE8DD] to-[#DDD2C1]',
          stroke: '#7E6B56',
          ribbon: '#AF9D85',
          accent: '#473A2B',
        };
      case 'sand':
      default:
        return {
          bg: 'from-[#FCFAF7] via-[#F3ECE3] to-[#E6DCD0]',
          stroke: '#827463',
          ribbon: '#B0A290',
          accent: '#4D4233',
        };
    }
  };

  const hasRealImage = Boolean(image.src && !error);
  const theme = getThemeStyling(image.paletteTheme);

  return (
    <div
      className={`relative overflow-hidden bg-atelier-bg-secondary ${getAspectClass(
        image.aspectRatio
      )} transition-all duration-700 ${hoverZoom ? 'group' : ''} ${className}`}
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
            <div className={`absolute inset-0 bg-gradient-to-br ${theme.bg} animate-pulse`} />
          )}
        </>
      ) : (
        /* Atmospheric Botanical Still-Life Canvas */
        <div
          className={`absolute inset-0 bg-gradient-to-br ${theme.bg} flex flex-col justify-between p-6 sm:p-8 select-none transition-transform duration-700 ${
            hoverZoom ? 'group-hover:scale-[1.02]' : ''
          }`}
        >
          {/* Subtle Studio Corner Mark */}
          <div className="flex justify-between items-start opacity-40">
            <span className="font-serif italic text-xs tracking-wider text-atelier-text">
              Loving Loops
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-atelier-ribbon" />
          </div>

          {/* Central Botanical Illustration */}
          <div className="my-auto flex items-center justify-center relative w-full h-3/5">
            <svg
              viewBox="0 0 240 280"
              fill="none"
              className="w-full h-full max-h-56 stroke-[1.1] transition-transform duration-700 group-hover:scale-105"
              style={{ stroke: theme.stroke }}
            >
              {/* Organic Stems */}
              <path d="M120 250 C120 190, 110 130, 95 70" strokeLinecap="round" />
              <path d="M120 250 C125 180, 140 120, 150 80" strokeLinecap="round" />
              <path d="M120 250 C118 200, 122 150, 120 50" strokeLinecap="round" />

              {/* Foliage & Petals */}
              <ellipse cx="90" cy="65" rx="18" ry="12" transform="rotate(-30 90 65)" fill={theme.stroke} fillOpacity="0.08" />
              <ellipse cx="152" cy="75" rx="20" ry="14" transform="rotate(25 152 75)" fill={theme.stroke} fillOpacity="0.08" />
              <circle cx="120" cy="45" r="22" fill={theme.stroke} fillOpacity="0.12" />

              {/* Subtle Stamen Details */}
              <path d="M115 45 C118 40, 122 40, 125 45" strokeLinecap="round" />
              <circle cx="120" cy="38" r="1.5" fill={theme.accent} />
              <circle cx="114" cy="42" r="1.2" fill={theme.accent} />
              <circle cx="126" cy="42" r="1.2" fill={theme.accent} />

              {/* Graceful Flowing Ribbon Tie */}
              <path
                d="M100 205 C115 198, 125 198, 140 205"
                stroke={theme.ribbon}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M115 204 C100 215, 85 240, 90 260"
                stroke={theme.ribbon}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M125 204 C140 218, 150 235, 145 260"
                stroke={theme.ribbon}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Minimal Clean Labeling (No metadata clutter) */}
          <div className="pt-3 border-t border-black/5 flex items-baseline justify-between">
            <span className="font-serif text-sm tracking-wide text-atelier-text/80 font-normal">
              {image.placeholderLabel}
            </span>
            <span className="text-[10px] tracking-widest uppercase font-mono text-atelier-text-secondary/60">
              Studio Study
            </span>
          </div>
        </div>
      )}

      {/* Tactile Edge Shadow */}
      <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/[0.04]" />
    </div>
  );
};
