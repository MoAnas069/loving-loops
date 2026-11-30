import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { AtelierImage } from './AtelierImage';

export const Hero: React.FC = () => {
  return (
    <section
      id="opening"
      aria-label="Welcome to Loving Loops Atelier"
      className="relative min-h-[92vh] pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col justify-center"
    >
      {/* Background Subtle Ribbon Path */}
      <div className="absolute top-1/4 right-0 -z-10 w-96 h-96 opacity-30 pointer-events-none select-none">
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full stroke-atelier-ribbon">
          <path
            d="M 50 150 C 150 50, 300 100, 350 250 C 400 350, 250 400, 150 350 C 50 300, 100 200, 250 200"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      {/* Main Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Editorial Headline & Narrative (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
          {/* Provenance & Status Badge */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-atelier-bg-secondary text-atelier-text-secondary border border-atelier-border text-[11px] tracking-widest uppercase font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              Studio Kasaragod, Kerala
            </span>
            <span className="text-atelier-text-secondary/70 text-xs tracking-wider font-light flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-atelier-ribbon" />
              Conceived & Handcrafted by Nafiha
            </span>
          </div>

          {/* Editorial Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-atelier-text font-normal"
          >
            Some feelings <br className="hidden sm:inline" />
            deserve to be <br className="hidden sm:inline" />
            <span className="font-accent italic font-normal text-atelier-botanical-dark relative inline-block">
              wrapped.
              {/* Subtle Hand-Drawn Underline SVG */}
              <svg
                viewBox="0 0 160 18"
                fill="none"
                className="absolute -bottom-2 left-0 w-full h-3 stroke-atelier-ribbon/70 pointer-events-none"
              >
                <path d="M 4 12 C 40 4, 110 5, 156 10" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          {/* Poetic Narrative Body */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-6 sm:mt-8 text-base sm:text-lg text-atelier-text-secondary leading-relaxed max-w-xl font-light"
          >
            Loving Loops is an independent floral and gifting atelier. We create
            slow-crafted bouquets, everlasting botanicals, and bespoke celebration keepsakes—tied
            by hand with intention, delicacy, and unhurried care.
          </motion.p>

          {/* Action CTAs & Quick Highlights */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#creations"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-widest uppercase font-medium shadow-md hover:bg-atelier-text transition-all duration-300 group"
            >
              <span>Explore The Atelier</span>
              <ArrowDownRight className="w-4 h-4 text-atelier-ribbon transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#bespoke"
              className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-atelier-text hover:text-atelier-botanical transition-colors font-medium py-2 border-b border-atelier-border hover:border-atelier-botanical"
            >
              <span>Commission Custom Creation</span>
            </a>
          </div>

          {/* Editorial Footnote */}
          <div className="mt-10 pt-6 border-t border-atelier-border/60 flex items-center gap-6 text-[11px] tracking-wider text-atelier-text-secondary uppercase">
            <div className="flex items-center gap-2">
              <span className="font-serif text-base text-atelier-text font-medium">01</span>
              <span>Fresh Florals</span>
            </div>
            <span className="text-atelier-border">•</span>
            <div className="flex items-center gap-2">
              <span className="font-serif text-base text-atelier-text font-medium">02</span>
              <span>Everlasting Keepsakes</span>
            </div>
            <span className="text-atelier-border">•</span>
            <div className="flex items-center gap-2">
              <span className="font-serif text-base text-atelier-text font-medium">03</span>
              <span>Bespoke Ribbons</span>
            </div>
          </div>
        </div>

        {/* Right Column: Tactile Asymmetric Visual Composition (5 cols) */}
        <div className="lg:col-span-5 relative order-1 lg:order-2 flex flex-col items-center">
          {/* Main Hero Bouquet Portrait (4:5 Ratio) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm sm:max-w-md relative z-10"
          >
            <AtelierImage
              priority={true}
              image={{
                alt: 'Signature Loving Loops handcrafted bouquet composition',
                aspectRatio: '4/5',
                placeholderLabel: 'The Alabaster Whisper',
                paletteTheme: 'blush',
                caption: 'Hand-tied fresh bouquet with garden roses & raw silk ribbon',
              }}
              className="shadow-[0_16px_40px_rgba(33,30,28,0.06)] rounded-sm"
            />

            {/* Overlapping Secondary Tactile Macro Detail (1:1 Ratio) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:block absolute -bottom-8 -left-10 w-36 h-36 z-20 shadow-xl border-4 border-atelier-bg rounded-sm"
            >
              <AtelierImage
                image={{
                  alt: 'Macro detail of hand-dyed silk ribbon knot',
                  aspectRatio: '1/1',
                  placeholderLabel: 'The Loop',
                  paletteTheme: 'rose',
                  caption: 'Tied by hand in Kasaragod',
                }}
              />
            </motion.div>

            {/* Floating Editorial Stamp Badge */}
            <div className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md border border-atelier-border/80 px-3 py-1.5 rounded-full shadow-sm text-[10px] tracking-widest uppercase text-atelier-text-secondary flex items-center gap-1.5 z-20">
              <span className="w-1.5 h-1.5 rounded-full bg-atelier-ribbon" />
              Edition 2026 • Nafiha
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
