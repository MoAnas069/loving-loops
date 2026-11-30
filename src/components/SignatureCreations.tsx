import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles, X, Heart } from 'lucide-react';
import { CREATIONS_DATA } from '../data/mockData';
import { ProductCreation } from '../types';
import { AtelierImage } from './AtelierImage';

export const SignatureCreations: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activeCreation, setActiveCreation] = useState<ProductCreation | null>(null);

  const filterTags = ['All', 'Artisan Fresh', 'Everlasting', 'Curated Gift Box'];

  const filteredCreations = selectedTag === 'All'
    ? CREATIONS_DATA
    : CREATIONS_DATA.filter((item) => item.tag.toLowerCase().includes(selectedTag.toLowerCase()));

  const featured = filteredCreations.find((c) => c.isFeatured) || filteredCreations[0];
  const supporting = filteredCreations.filter((c) => c.id !== featured.id);

  return (
    <section
      id="creations"
      aria-label="Signature Handcrafted Creations"
      className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/50"
    >
      {/* Section Header with Editorial Index */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <div className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-atelier-text-secondary mb-2 font-medium">
            <span className="font-serif text-sm text-atelier-botanical">02</span>
            <span>— The Collection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
            Curated Creations
          </h2>
          <p className="mt-2 text-sm sm:text-base text-atelier-text-secondary font-light max-w-md">
            Each creation is prepared individually with seasonal botanicals and hand-dyed ribbons.
          </p>
        </div>

        {/* Tactile Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs tracking-wider uppercase transition-all duration-300 ${
                selectedTag === tag
                  ? 'bg-atelier-botanical-dark text-white font-medium shadow-sm'
                  : 'bg-atelier-bg-secondary text-atelier-text-secondary hover:text-atelier-text hover:bg-atelier-border/50'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Showcase Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Featured Left Plate (7 cols) */}
        {featured && (
          <motion.div
            layout
            key={featured.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white/70 border border-atelier-border/70 p-6 sm:p-8 rounded-sm shadow-[0_8px_30px_rgba(33,30,28,0.03)]"
          >
            <div className="flex items-center justify-between mb-4 text-xs tracking-widest uppercase text-atelier-text-secondary">
              <span className="inline-flex items-center gap-1.5 font-medium text-atelier-botanical">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Composition
              </span>
              <span className="border-b border-atelier-border pb-0.5">{featured.tag}</span>
            </div>

            {/* Large 4:5 Visual Frame */}
            <AtelierImage
              image={featured.image}
              className="rounded-sm mb-6 cursor-pointer"
              hoverZoom={true}
            />

            {/* Title & Description */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-atelier-text font-normal">
                  {featured.title}
                </h3>
                <p className="font-accent italic text-sm text-atelier-text-secondary mt-0.5">
                  {featured.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCreation(featured)}
                className="inline-flex items-center gap-1.5 text-xs tracking-wider uppercase text-atelier-botanical-dark font-medium border-b border-atelier-botanical-dark pb-0.5 hover:text-atelier-text transition-colors self-start"
              >
                <span>View Specifications</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-atelier-text-secondary leading-relaxed font-light">
              {featured.description}
            </p>

            {/* Botanical Notes Breakdown */}
            <div className="mt-6 pt-5 border-t border-atelier-border/50 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {featured.botanicalNotes.map((stem, i) => (
                <div key={i} className="flex items-center gap-1.5 text-atelier-text-secondary">
                  <span className="w-1 h-1 rounded-full bg-atelier-ribbon" />
                  <span className="truncate">{stem}</span>
                </div>
              ))}
            </div>

            {/* Availability Notice */}
            <div className="mt-6 pt-4 border-t border-atelier-border/40 flex items-center justify-between text-[11px] tracking-wide text-atelier-text-secondary/80">
              <span>{featured.availabilityNote}</span>
              <span className="font-serif italic text-atelier-text">Hand-delivered in Kasaragod</span>
            </div>
          </motion.div>
        )}

        {/* Supporting Right Plates (5 cols stacked) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="text-[11px] tracking-widest uppercase text-atelier-text-secondary mb-1">
            Complementary Atelier Studies
          </div>

          {supporting.map((creation, idx) => (
            <motion.div
              layout
              key={creation.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/60 border border-atelier-border/60 p-5 rounded-sm hover:border-atelier-ribbon/70 transition-all duration-300 group"
            >
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Thumbnail Frame */}
                <div className="col-span-4 sm:col-span-3">
                  <AtelierImage
                    image={creation.image}
                    className="rounded-sm shadow-sm"
                    hoverZoom={false}
                  />
                </div>

                {/* Content */}
                <div className="col-span-8 sm:col-span-9 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] tracking-widest uppercase text-atelier-text-secondary/70 mb-1">
                      <span>{creation.tag}</span>
                      <span className="font-mono">0{idx + 2}</span>
                    </div>
                    <h4 className="font-serif text-xl text-atelier-text font-normal leading-snug group-hover:text-atelier-botanical-dark transition-colors">
                      {creation.title}
                    </h4>
                    <p className="text-xs text-atelier-text-secondary line-clamp-2 mt-1 font-light">
                      {creation.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-atelier-border/40 flex items-center justify-between">
                    <span className="text-[11px] text-atelier-text-secondary">
                      {creation.dimensions}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCreation(creation)}
                      className="text-xs text-atelier-botanical-dark font-medium hover:underline flex items-center gap-1"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Custom Inquiry Callout Box */}
          <div className="bg-atelier-bg-secondary/70 border border-dashed border-atelier-border p-6 rounded-sm text-center flex flex-col items-center justify-center">
            <Heart className="w-5 h-5 text-atelier-ribbon mb-2" />
            <p className="font-serif text-lg text-atelier-text">Have a specific flower or color in mind?</p>
            <p className="text-xs text-atelier-text-secondary mt-1 max-w-xs font-light">
              Nafiha crafts custom bespoke arrangements for anniversaries, birthdays, and private events.
            </p>
            <a
              href="#bespoke"
              className="mt-4 px-5 py-2 rounded-full border border-atelier-border bg-white text-xs tracking-wider uppercase text-atelier-text hover:bg-atelier-botanical-dark hover:text-white transition-all duration-300 font-medium"
            >
              Request Custom Palette
            </a>
          </div>
        </div>
      </div>

      {/* Accessible Detail Modal Drawer */}
      <AnimatePresence>
        {activeCreation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-atelier-bg max-w-2xl w-full rounded-sm border border-atelier-border p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveCreation(null)}
                aria-label="Close details"
                className="absolute top-5 right-5 p-2 rounded-full text-atelier-text-secondary hover:text-atelier-text hover:bg-atelier-bg-secondary"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-[11px] tracking-widest uppercase text-atelier-botanical font-medium mb-1">
                Atelier Portfolio • {activeCreation.tag}
              </div>
              <h3 className="font-serif text-3xl text-atelier-text mb-1">
                {activeCreation.title}
              </h3>
              <p className="font-accent italic text-atelier-text-secondary mb-6">
                {activeCreation.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <AtelierImage image={activeCreation.image} />
                <div className="flex flex-col justify-between text-xs space-y-4">
                  <div>
                    <h5 className="font-medium text-atelier-text uppercase tracking-wider mb-1">
                      Botanical Composition
                    </h5>
                    <ul className="space-y-1 text-atelier-text-secondary">
                      {activeCreation.botanicalNotes.map((note, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-atelier-botanical" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-medium text-atelier-text uppercase tracking-wider mb-1">
                      Dimensions & Presence
                    </h5>
                    <p className="text-atelier-text-secondary">{activeCreation.dimensions}</p>
                  </div>

                  <div>
                    <h5 className="font-medium text-atelier-text uppercase tracking-wider mb-1">
                      Packaging & Wrapping
                    </h5>
                    <p className="text-atelier-text-secondary">{activeCreation.packagingDetails}</p>
                  </div>

                  <div className="p-3 bg-atelier-bg-secondary/70 border border-atelier-border/50 rounded text-atelier-text-secondary text-[11px]">
                    {activeCreation.availabilityNote}
                  </div>
                </div>
              </div>

              <div className="border-t border-atelier-border/60 pt-5 flex items-center justify-between">
                <span className="text-xs text-atelier-text-secondary">
                  Ready to reserve or customize with Nafiha?
                </span>
                <a
                  href="#bespoke"
                  onClick={() => setActiveCreation(null)}
                  className="px-6 py-2.5 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-widest uppercase font-medium hover:bg-atelier-text transition-colors shadow"
                >
                  Inquire For Order
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
