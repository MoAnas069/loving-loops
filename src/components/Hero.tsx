import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { AtelierImage } from './AtelierImage';

export const Hero: React.FC = () => {
  return (
    <section
      id="opening"
      aria-label="Welcome to Loving Loops Atelier"
      className="relative min-h-[92vh] pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col justify-center"
    >
      {/* Asymmetric Editorial Composition: Photography-Led */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Left Column: Typographic Opening (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
          {/* Quiet Provenance Indicator */}
          <div className="mb-6">
            <span className="text-[11px] tracking-[0.25em] uppercase text-atelier-text-secondary/70 font-medium">
              Kasaragod, Kerala
            </span>
          </div>

          {/* Confident Editorial Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.06] tracking-tight text-atelier-text font-normal"
          >
            Some feelings <br />
            deserve to be <br />
            <span className="font-accent italic text-atelier-botanical-dark font-normal">
              wrapped.
            </span>
          </motion.h1>

          {/* Single Focused Brand Narrative */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 text-base sm:text-lg text-atelier-text-secondary leading-relaxed max-w-md font-light"
          >
            Handcrafted bouquets, everlasting botanicals, and bespoke celebration gifts—conceived
            and tied by hand by Nafiha.
          </motion.p>

          {/* Clear, Uncluttered Action */}
          <div className="mt-8 flex items-center gap-6">
            <a
              href="#creations"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-widest uppercase font-medium hover:bg-atelier-text transition-colors duration-300 shadow-sm group"
            >
              <span>Explore Creations</span>
              <ArrowDownRight className="w-3.5 h-3.5 text-atelier-ribbon transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#bespoke"
              className="text-xs tracking-wider uppercase text-atelier-text-secondary hover:text-atelier-text transition-colors font-medium border-b border-atelier-border/80 pb-0.5 hover:border-atelier-text"
            >
              Custom Gifting
            </a>
          </div>
        </div>

        {/* Right Column: Dominant Large Photographic Subject (7 cols) */}
        <div className="lg:col-span-7 relative order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full relative shadow-[0_20px_50px_rgba(33,30,28,0.06)]"
          >
            <AtelierImage
              priority={true}
              image={{
                alt: 'Handcrafted floral arrangement by Loving Loops',
                aspectRatio: '4/5',
                placeholderLabel: 'The Alabaster Whisper',
                paletteTheme: 'blush',
              }}
              className="w-full max-h-[75vh] object-cover rounded-sm"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
