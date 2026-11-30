import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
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

  const featured = filteredCreations[0];
  const supporting = filteredCreations.slice(1);

  return (
    <section
      id="creations"
      aria-label="Signature Handcrafted Creations"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/40"
    >
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
        <div>
          <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
            Curated Creations
          </h2>
          <p className="mt-2 text-sm sm:text-base text-atelier-text-secondary font-light max-w-md">
            Prepared to order with seasonal botanicals and hand-tied silk ribbons.
          </p>
        </div>

        {/* Quiet Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs tracking-wider uppercase transition-colors duration-300 ${
                selectedTag === tag
                  ? 'bg-atelier-botanical-dark text-white font-medium'
                  : 'bg-transparent text-atelier-text-secondary hover:text-atelier-text border border-atelier-border/60'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Photography-Led Editorial Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Featured Creation (6 cols) */}
        {featured && (
          <motion.div
            layout
            key={featured.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col cursor-pointer group"
            onClick={() => setActiveCreation(featured)}
          >
            <div className="overflow-hidden rounded-sm shadow-[0_12px_36px_rgba(33,30,28,0.04)] mb-5">
              <AtelierImage
                image={featured.image}
                className="w-full aspect-[4/5]"
                hoverZoom={true}
              />
            </div>

            <div className="flex items-baseline justify-between pt-1">
              <div>
                <h3 className="font-serif text-2xl text-atelier-text font-normal group-hover:text-atelier-botanical-dark transition-colors">
                  {featured.title}
                </h3>
                <p className="font-accent italic text-sm text-atelier-text-secondary mt-0.5">
                  {featured.subtitle}
                </p>
              </div>

              <span className="text-xs uppercase tracking-wider text-atelier-botanical-dark font-medium flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>View</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <p className="mt-2 text-xs sm:text-sm text-atelier-text-secondary font-light line-clamp-2">
              {featured.description}
            </p>
          </motion.div>
        )}

        {/* Supporting Creations (6 cols, staggered vertical stack) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
          {supporting.map((creation, idx) => (
            <motion.div
              layout
              key={creation.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col cursor-pointer group"
              onClick={() => setActiveCreation(creation)}
            >
              <div className="overflow-hidden rounded-sm shadow-sm mb-4">
                <AtelierImage
                  image={creation.image}
                  className="w-full aspect-[4/5]"
                  hoverZoom={true}
                />
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <h4 className="font-serif text-lg text-atelier-text font-normal group-hover:text-atelier-botanical-dark transition-colors">
                  {creation.title}
                </h4>
                <ArrowUpRight className="w-3.5 h-3.5 text-atelier-text-secondary opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </div>

              <p className="font-accent italic text-xs text-atelier-text-secondary mt-0.5">
                {creation.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Accessible Detail Modal */}
      <AnimatePresence>
        {activeCreation && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setActiveCreation(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-atelier-bg max-w-xl w-full rounded-sm border border-atelier-border p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveCreation(null)}
                aria-label="Close details"
                className="absolute top-5 right-5 p-2 rounded-full text-atelier-text-secondary hover:text-atelier-text hover:bg-atelier-bg-secondary"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-3xl text-atelier-text mb-1">
                {activeCreation.title}
              </h3>
              <p className="font-accent italic text-atelier-text-secondary text-sm mb-6">
                {activeCreation.subtitle}
              </p>

              <div className="mb-6">
                <AtelierImage image={activeCreation.image} className="w-full aspect-[4/5] rounded-sm" />
              </div>

              <p className="text-sm text-atelier-text-secondary leading-relaxed font-light mb-6">
                {activeCreation.description}
              </p>

              <div className="border-t border-atelier-border/50 pt-4 space-y-3 text-xs mb-6">
                <div>
                  <span className="font-medium text-atelier-text uppercase tracking-wider block mb-1">
                    Botanical Elements
                  </span>
                  <div className="flex flex-wrap gap-2 text-atelier-text-secondary">
                    {activeCreation.botanicalNotes.map((stem, i) => (
                      <span key={i} className="inline-flex items-center gap-1">
                        <Check className="w-3 h-3 text-atelier-botanical" />
                        <span>{stem}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-medium text-atelier-text uppercase tracking-wider block mb-0.5">
                    Dimensions
                  </span>
                  <p className="text-atelier-text-secondary">{activeCreation.dimensions}</p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-atelier-text-secondary font-light">
                  Handcrafted in Kasaragod
                </span>
                <a
                  href="#bespoke"
                  onClick={() => setActiveCreation(null)}
                  className="px-6 py-2.5 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-wider uppercase font-medium hover:bg-atelier-text transition-colors shadow-sm"
                >
                  Inquire With Studio
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
