import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AtelierImage } from './AtelierImage';

export const BespokeStudio: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState('Romantic Pastels');
  const [recipientNote, setRecipientNote] = useState('');
  const [occasionInput, setOccasionInput] = useState('Anniversary');

  const moods = [
    { label: 'Romantic Pastels', color: '#E8D2CB', theme: 'blush' as const },
    { label: 'Botanical Wild', color: '#586A55', theme: 'botanical' as const },
    { label: 'Warm Earth & Dried', color: '#D4B098', theme: 'earth' as const },
    { label: 'Classic Elegance', color: '#EAE5DC', theme: 'sand' as const },
  ];

  const handleWhatsAppConsultation = () => {
    const text = encodeURIComponent(
      `Hello Nafiha! I would like to consult with Loving Loops about a bespoke creation.\n\nOccasion: ${occasionInput}\nPreferred Mood: ${selectedMood}\nPersonal Note: ${recipientNote || 'To be discussed'}\n\nCould you please let me know availability for Kasaragod?`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const activeMoodTheme = moods.find((m) => m.label === selectedMood)?.theme || 'blush';

  return (
    <section
      id="bespoke"
      aria-label="Bespoke Floral and Gifting Commissions"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/40"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Interactive Bespoke Selection (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <span className="text-[11px] tracking-[0.25em] uppercase text-atelier-text-secondary/70 font-medium mb-3">
            Custom Commissions
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
            Crafted for <br />
            <span className="font-accent italic text-atelier-botanical-dark">a Single Story</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-atelier-text-secondary font-light max-w-md">
            Collaborate with Nafiha on a personalized floral arrangement or curated gift tailored to your recipient.
          </p>

          {/* Color Palette Selector */}
          <div className="mt-8">
            <span className="text-xs uppercase tracking-wider text-atelier-text font-medium block mb-3">
              1. Choose a Palette Direction
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {moods.map((m) => {
                const isSelected = selectedMood === m.label;
                return (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setSelectedMood(m.label)}
                    className={`p-3 rounded text-left text-xs transition-all flex items-center gap-2.5 border ${
                      isSelected
                        ? 'border-atelier-botanical-dark bg-white font-medium text-atelier-text shadow-sm'
                        : 'border-atelier-border/70 hover:border-atelier-border text-atelier-text-secondary bg-transparent'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                      style={{ backgroundColor: m.color }}
                    />
                    <span className="truncate">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Occasion & Note Inputs */}
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="occasionSelect" className="block text-xs uppercase tracking-wider text-atelier-text font-medium mb-1.5">
                2. Occasion
              </label>
              <select
                id="occasionSelect"
                value={occasionInput}
                onChange={(e) => setOccasionInput(e.target.value)}
                className="w-full text-xs p-3 bg-white border border-atelier-border/80 rounded text-atelier-text focus:outline-none focus:border-atelier-botanical shadow-sm"
              >
                <option value="Anniversary">Anniversary or Proposal</option>
                <option value="Birthday">Birthday Celebration</option>
                <option value="Celebration">Milestone or Achievement</option>
                <option value="Sympathy">Quiet Sympathy or Solace</option>
                <option value="Just Because">Spontaneous Thoughtfulness</option>
              </select>
            </div>

            <div>
              <label htmlFor="personalNote" className="block text-xs uppercase tracking-wider text-atelier-text font-medium mb-1.5">
                3. Personal Card Note (Optional)
              </label>
              <textarea
                id="personalNote"
                rows={2}
                value={recipientNote}
                onChange={(e) => setRecipientNote(e.target.value)}
                placeholder="Message to be handwritten on paper card..."
                className="w-full text-xs p-3 bg-white border border-atelier-border/80 rounded text-atelier-text placeholder:text-atelier-text-secondary/50 focus:outline-none focus:border-atelier-botanical shadow-sm"
              />
            </div>
          </div>

          {/* Direct Consultation Action */}
          <div className="mt-8">
            <button
              type="button"
              onClick={handleWhatsAppConsultation}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-widest uppercase font-medium hover:bg-atelier-text transition-colors flex items-center justify-center gap-2.5 shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-atelier-ribbon" />
              <span>Consult on WhatsApp</span>
            </button>
            <p className="mt-3 text-[11px] text-atelier-text-secondary/70 font-light">
              Requires 24–48 hours advance studio preparation in Kasaragod.
            </p>
          </div>
        </div>

        {/* Right Column: Visual Palette & Floral Studio Preview (6 cols) */}
        <div className="lg:col-span-6">
          <div className="w-full relative shadow-[0_16px_40px_rgba(33,30,28,0.05)] rounded-sm overflow-hidden">
            <AtelierImage
              image={{
                alt: `Bespoke floral creation in ${selectedMood} mood`,
                aspectRatio: '4/5',
                placeholderLabel: `Bespoke — ${selectedMood}`,
                paletteTheme: activeMoodTheme,
              }}
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
