import React from 'react';
import { AtelierImage } from './AtelierImage';

export const TheArtist: React.FC = () => {
  return (
    <section
      id="artist"
      aria-label="About the Artist and Studio"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/40"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Visual Column: Studio Workbench Photographic Frame (7 cols) */}
        <div className="lg:col-span-7">
          <div className="w-full relative shadow-[0_16px_40px_rgba(33,30,28,0.05)] rounded-sm overflow-hidden">
            <AtelierImage
              image={{
                alt: 'Nafiha at her Kasaragod studio workbench crafting a floral bouquet',
                aspectRatio: '16/9',
                placeholderLabel: 'The Studio Workbench',
                paletteTheme: 'sand',
              }}
              className="w-full aspect-[4/3] sm:aspect-[16/10] object-cover"
            />
          </div>
        </div>

        {/* Right Narrative Column: Personal Story (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="text-[11px] tracking-[0.25em] uppercase text-atelier-text-secondary/70 font-medium mb-3">
            The Studio
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
            The Artist & <br />
            <span className="font-accent italic text-atelier-botanical-dark">The Workbench</span>
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-atelier-text-secondary leading-relaxed font-light">
            <p>
              Loving Loops is founded on the belief that flowers and gifts should never feel mass-produced.
              Working from her studio in Kasaragod, Nafiha composes each arrangement by hand—balancing
              seasonal stems, paper folds, and hand-dyed ribbons.
            </p>
            <p>
              Every bouquet is treated as an original piece of craftsmanship, created with patience
              and unhurried care for the person receiving it.
            </p>
          </div>

          {/* Minimal Founder Signature */}
          <div className="mt-8 pt-6 border-t border-atelier-border/50 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-atelier-border bg-white flex items-center justify-center font-serif italic text-sm text-atelier-text">
              N
            </div>
            <div>
              <p className="font-serif text-base text-atelier-text">Nafiha</p>
              <p className="text-[11px] text-atelier-text-secondary/70 tracking-wider uppercase font-light">
                Founder & Floral Artisan • Kasaragod
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
