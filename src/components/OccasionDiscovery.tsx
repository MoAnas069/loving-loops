import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Feather } from 'lucide-react';
import { OCCASIONS_DATA } from '../data/mockData';
import { AtelierImage } from './AtelierImage';

export const OccasionDiscovery: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(OCCASIONS_DATA[0].id);

  const activeOccasion = OCCASIONS_DATA.find((o) => o.id === selectedId) || OCCASIONS_DATA[0];

  return (
    <section
      id="occasions"
      aria-label="Occasion Based Gifting Discovery"
      className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/50"
    >
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <div className="flex items-center justify-center gap-2 text-[11px] tracking-widest uppercase text-atelier-text-secondary mb-2 font-medium">
          <span className="font-serif text-sm text-atelier-botanical">03</span>
          <span>— The Art of Giving</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
          Curated by Occasion & Emotion
        </h2>
        <p className="mt-3 text-sm sm:text-base text-atelier-text-secondary font-light">
          No two celebrations call for the same flowers. Choose your intention and discover arrangements tailored to the sentiment.
        </p>
      </div>

      {/* Interactive Occasion Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
        {OCCASIONS_DATA.map((occasion) => {
          const isSelected = occasion.id === selectedId;
          return (
            <button
              key={occasion.id}
              type="button"
              onClick={() => setSelectedId(occasion.id)}
              className={`px-5 py-2.5 rounded-full text-xs tracking-wider uppercase font-medium transition-all duration-300 ${
                isSelected
                  ? 'bg-atelier-botanical-dark text-white shadow-md'
                  : 'bg-white/80 border border-atelier-border/80 text-atelier-text-secondary hover:text-atelier-text hover:border-atelier-ribbon'
              }`}
            >
              {occasion.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Occasion Plate Narrative */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeOccasion.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/80 border border-atelier-border/70 rounded-sm p-6 sm:p-12 shadow-[0_12px_40px_rgba(33,30,28,0.04)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Narrative Column (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] tracking-widest uppercase text-atelier-botanical font-medium">
                  Intention & Sentiment
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-atelier-text font-normal mt-1 mb-2">
                  {activeOccasion.title}
                </h3>
                <p className="font-accent italic text-base sm:text-lg text-atelier-text-secondary mb-6">
                  {activeOccasion.emotionSubtitle}
                </p>

                <p className="text-sm text-atelier-text-secondary leading-relaxed font-light mb-8">
                  {activeOccasion.narrative}
                </p>

                {/* Suggested Palette */}
                <div className="mb-6 p-4 rounded-sm bg-atelier-bg-secondary/60 border border-atelier-border/50">
                  <div className="flex items-center gap-2 text-xs font-medium text-atelier-text uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-atelier-ribbon" />
                    <span>Recommended Palette Harmony</span>
                  </div>
                  <p className="text-xs text-atelier-text-secondary font-light">
                    {activeOccasion.suggestedPalette}
                  </p>
                </div>

                {/* Ideal For Tags */}
                <div className="mb-8">
                  <span className="text-[11px] uppercase tracking-wider text-atelier-text-secondary font-medium block mb-2">
                    Ideal Gifting Moments
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeOccasion.idealFor.map((moment, i) => (
                      <span
                        key={i}
                        className="text-xs bg-white border border-atelier-border px-3 py-1 rounded-full text-atelier-text-secondary"
                      >
                        {moment}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sample Card Inscription Callout */}
              <div className="border-l-2 border-atelier-ribbon pl-4 py-1 bg-atelier-ribbon-light/30 rounded-r-sm">
                <div className="flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-atelier-text-secondary mb-1">
                  <Feather className="w-3 h-3 text-atelier-botanical" />
                  <span>Complimentary Calligraphy Inscription</span>
                </div>
                <p className="font-serif italic text-sm text-atelier-text">
                  {activeOccasion.sampleCardInscription}
                </p>
              </div>
            </div>

            {/* Right Visual Column: Studio Pairing (6 cols) */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="w-full max-w-md relative">
                <AtelierImage
                  image={activeOccasion.image}
                  className="rounded-sm shadow-md"
                />

                {/* Floating Creation Pairing Pill */}
                <div className="mt-4 p-4 bg-atelier-bg border border-atelier-border/80 rounded-sm flex items-center justify-between">
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-atelier-text-secondary">
                      Suggested Atelier Study
                    </span>
                    <h4 className="font-serif text-lg text-atelier-text">
                      {activeOccasion.featuredCreationTitle}
                    </h4>
                  </div>
                  <a
                    href="#bespoke"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-wider uppercase font-medium hover:bg-atelier-text transition-colors"
                  >
                    <span>Reserve</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
