import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OCCASIONS_DATA } from '../data/mockData';
import { AtelierImage } from './AtelierImage';

export const OccasionDiscovery: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(OCCASIONS_DATA[0].id);

  const activeOccasion = OCCASIONS_DATA.find((o) => o.id === selectedId) || OCCASIONS_DATA[0];

  return (
    <section
      id="occasions"
      aria-label="Occasion Based Gifting Discovery"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/40"
    >
      {/* Section Header */}
      <div className="text-center max-w-xl mx-auto mb-14 sm:mb-16">
        <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
          Gifting by Occasion
        </h2>
        <p className="mt-2 text-sm sm:text-base text-atelier-text-secondary font-light">
          Arrangements tailored to the quiet sentiment of your moment.
        </p>
      </div>

      {/* Occasion Selection Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
        {OCCASIONS_DATA.map((occasion) => {
          const isSelected = occasion.id === selectedId;
          return (
            <button
              key={occasion.id}
              type="button"
              onClick={() => setSelectedId(occasion.id)}
              className={`px-5 py-2.5 rounded-full text-xs tracking-wider uppercase font-medium transition-colors duration-300 ${
                isSelected
                  ? 'bg-atelier-botanical-dark text-white'
                  : 'bg-transparent border border-atelier-border/80 text-atelier-text-secondary hover:text-atelier-text hover:border-atelier-text'
              }`}
            >
              {occasion.label}
            </button>
          );
        })}
      </div>

      {/* Photography-Led Occasion Pairing */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeOccasion.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Left Narrative Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
            <h3 className="font-serif text-3xl sm:text-4xl text-atelier-text font-normal mb-2">
              {activeOccasion.title}
            </h3>

            <p className="font-accent italic text-base sm:text-lg text-atelier-text-secondary mb-4">
              {activeOccasion.emotionSubtitle}
            </p>

            <p className="text-sm text-atelier-text-secondary leading-relaxed font-light mb-8">
              {activeOccasion.narrative}
            </p>

            {/* Handwritten Card Inscription Note */}
            <div className="border-l-2 border-atelier-ribbon/70 pl-4 py-2 bg-atelier-bg-secondary/40 rounded-r-sm mb-8">
              <span className="text-[10px] tracking-widest uppercase text-atelier-text-secondary/70 block mb-1">
                Handwritten Note Sample
              </span>
              <p className="font-serif italic text-sm text-atelier-text">
                {activeOccasion.sampleCardInscription}
              </p>
            </div>

            <div>
              <a
                href="#bespoke"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-wider uppercase font-medium hover:bg-atelier-text transition-colors"
              >
                <span>Inquire for {activeOccasion.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-atelier-ribbon" />
              </a>
            </div>
          </div>

          {/* Right Visual Column: Dominant Floral Image (7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="w-full relative shadow-[0_16px_40px_rgba(33,30,28,0.05)] rounded-sm overflow-hidden">
              <AtelierImage
                image={activeOccasion.image}
                className="w-full aspect-[4/5] sm:aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
