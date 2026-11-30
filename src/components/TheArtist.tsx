import React from 'react';
import { STUDIO_VALUES } from '../data/mockData';
import { AtelierImage } from './AtelierImage';

export const TheArtist: React.FC = () => {
  return (
    <section
      id="artist"
      aria-label="About the Artist and Studio"
      className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/50"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Visual Column: Studio & Workbench Compositions (5 cols) */}
        <div className="lg:col-span-5 relative flex flex-col items-center">
          {/* Main Workbench Shot (4:5) */}
          <div className="w-full max-w-sm sm:max-w-md">
            <AtelierImage
              image={{
                alt: 'Nafiha at her Kasaragod studio workbench crafting a floral bouquet',
                aspectRatio: '4/5',
                placeholderLabel: 'The Studio Workbench',
                paletteTheme: 'sand',
                caption: 'Handcrafted by Nafiha in Kasaragod, Kerala',
              }}
              className="rounded-sm shadow-[0_12px_36px_rgba(33,30,28,0.05)]"
            />
          </div>

          {/* Secondary Detail Floating Card (1:1) */}
          <div className="hidden sm:block absolute -bottom-6 -right-6 w-40 h-40 shadow-xl border-4 border-atelier-bg rounded-sm">
            <AtelierImage
              image={{
                alt: 'Hand-tying silk ribbons in the studio',
                aspectRatio: '1/1',
                placeholderLabel: 'Slow Craft',
                paletteTheme: 'earth',
                caption: 'Curated packaging & ribbons',
              }}
            />
          </div>
        </div>

        {/* Right Narrative Column: Artisan Story & Values (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-atelier-text-secondary mb-2 font-medium">
            <span className="font-serif text-sm text-atelier-botanical">04</span>
            <span>— The Artist & Studio</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
            Behind the Loops: <br />
            <span className="font-accent italic text-atelier-botanical-dark">An Artist’s Workbench</span>
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-atelier-text-secondary leading-relaxed font-light">
            <p>
              Loving Loops began with a simple creative conviction: flowers should not be treated as
              mass-produced commodities. Founded by Nafiha in Kasaragod, the brand was born out of an
              intimate love for floral arranging, handcrafted wrapping, and the delicate art of gifting.
            </p>
            <p>
              Here, there are no generic conveyer belts. Every single bouquet is composed petal by petal,
              sculpted with negative space, and tied with bespoke ribbons. We believe that when you give
              someone flowers, you are trusting us with an unrepeatable human moment.
            </p>
          </div>

          {/* Studio Principles List */}
          <div className="mt-10 pt-8 border-t border-atelier-border/60 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {STUDIO_VALUES.map((val) => (
              <div key={val.number} className="flex flex-col">
                <span className="font-serif text-xl text-atelier-botanical font-medium mb-1">
                  {val.number}
                </span>
                <h4 className="font-serif text-lg text-atelier-text font-normal mb-1">
                  {val.title}
                </h4>
                <p className="text-xs text-atelier-text-secondary font-light leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          {/* Artisan Signature Stamp */}
          <div className="mt-10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-atelier-border bg-atelier-bg-secondary flex items-center justify-center font-serif italic text-base text-atelier-text">
              N
            </div>
            <div>
              <p className="font-serif text-base text-atelier-text">Nafiha</p>
              <p className="text-[11px] text-atelier-text-secondary tracking-wider uppercase">
                Founder & Floral Artisan • Kasaragod
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
