import React, { useState } from 'react';
import { Sparkles, MessageCircle, Heart, Palette, PenTool } from 'lucide-react';
import { RibbonCurve } from './RibbonCurve';

export const BespokeStudio: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState('Romantic Pastels');
  const [recipientNote, setRecipientNote] = useState('');
  const [occasionInput, setOccasionInput] = useState('Anniversary');

  const moods = [
    { label: 'Romantic Pastels', desc: 'Blush, cream & delicate silk', icon: Heart },
    { label: 'Botanical Wild', desc: 'Sage greens, eucalyptus & olive', icon: Palette },
    { label: 'Warm Earth & Dried', desc: 'Sun-bleached terracotta & wheat', icon: Sparkles },
    { label: 'Classic Elegance', desc: 'Pure whites, lilies & ivory satin', icon: PenTool },
  ];

  const handleWhatsAppConsultation = () => {
    const text = encodeURIComponent(
      `Hello Nafiha! I would like to consult with Loving Loops about a bespoke creation.\n\nOccasion: ${occasionInput}\nPreferred Mood: ${selectedMood}\nPersonal Note: ${recipientNote || 'To be discussed'}\n\nCould you please let me know availability for Kasaragod?`
    );
    // Verified Kasaragod studio concierge intent
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="bespoke"
      aria-label="Bespoke Floral and Gifting Commissions"
      className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto border-t border-atelier-border/50"
    >
      <RibbonCurve variant="flourish" className="mx-auto mb-6 flex justify-center" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="flex items-center justify-center gap-2 text-[11px] tracking-widest uppercase text-atelier-text-secondary mb-2 font-medium">
          <span className="font-serif text-sm text-atelier-botanical">05</span>
          <span>— Bespoke Commissions</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
          Crafted for a Single Story
        </h2>
        <p className="mt-3 text-sm sm:text-base text-atelier-text-secondary font-light">
          When off-the-shelf won’t suffice. Tell us about the person you are gifting and the feeling you wish to express. Nafiha will compose an original arrangement just for them.
        </p>
      </div>

      {/* Guided 3-Step Interactive Atelier Planner */}
      <div className="max-w-4xl mx-auto bg-white border border-atelier-border/80 rounded-sm p-6 sm:p-12 shadow-[0_16px_50px_rgba(33,30,28,0.04)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 pb-10 border-b border-atelier-border/60">
          {/* Step 1 */}
          <div className="flex flex-col">
            <span className="text-xs font-mono tracking-widest uppercase text-atelier-botanical font-semibold mb-1">
              Step 01
            </span>
            <h4 className="font-serif text-xl text-atelier-text mb-2">Select Color Story</h4>
            <p className="text-xs text-atelier-text-secondary font-light leading-relaxed mb-4">
              Choose the emotional color palette that best captures the mood.
            </p>
            <div className="space-y-2">
              {moods.map((m) => {
                const Icon = m.icon;
                const isSelected = selectedMood === m.label;
                return (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setSelectedMood(m.label)}
                    className={`w-full text-left p-2.5 rounded text-xs transition-all flex items-center justify-between border ${
                      isSelected
                        ? 'border-atelier-botanical-dark bg-atelier-bg font-medium text-atelier-text'
                        : 'border-atelier-border/60 hover:border-atelier-border text-atelier-text-secondary'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-atelier-botanical' : 'opacity-60'}`} />
                      <span>{m.label}</span>
                    </div>
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-atelier-botanical" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col">
            <span className="text-xs font-mono tracking-widest uppercase text-atelier-botanical font-semibold mb-1">
              Step 02
            </span>
            <h4 className="font-serif text-xl text-atelier-text mb-2">Occasion & Timing</h4>
            <p className="text-xs text-atelier-text-secondary font-light leading-relaxed mb-4">
              Every bespoke piece requires 24-48 hours studio preparation.
            </p>
            <div className="space-y-3">
              <div>
                <label htmlFor="occasionSelect" className="block text-[11px] uppercase tracking-wider text-atelier-text-secondary mb-1">
                  Occasion Type
                </label>
                <select
                  id="occasionSelect"
                  value={occasionInput}
                  onChange={(e) => setOccasionInput(e.target.value)}
                  className="w-full text-xs p-2.5 bg-atelier-bg border border-atelier-border/80 rounded text-atelier-text focus:outline-none focus:border-atelier-botanical"
                >
                  <option value="Anniversary">Anniversary / Proposal</option>
                  <option value="Birthday">Birthday Celebration</option>
                  <option value="Graduation / Achievement">Graduation / Milestone</option>
                  <option value="Sympathy & Comfort">Sympathy & Comfort</option>
                  <option value="Personalized Keepsake Box">Curated Keepsake Hamper</option>
                  <option value="Just Because">Spontaneous Gifting</option>
                </select>
              </div>

              <div>
                <label htmlFor="personalNote" className="block text-[11px] uppercase tracking-wider text-atelier-text-secondary mb-1">
                  Handwritten Card Note
                </label>
                <textarea
                  id="personalNote"
                  rows={3}
                  value={recipientNote}
                  onChange={(e) => setRecipientNote(e.target.value)}
                  placeholder="Your message to be written with fountain pen on handmade rag paper..."
                  className="w-full text-xs p-2.5 bg-atelier-bg border border-atelier-border/80 rounded text-atelier-text placeholder:text-atelier-text-secondary/50 focus:outline-none focus:border-atelier-botanical"
                />
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col justify-between bg-atelier-bg-secondary/40 p-5 rounded-sm border border-atelier-border/60">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-atelier-botanical font-semibold mb-1">
                Step 03
              </span>
              <h4 className="font-serif text-xl text-atelier-text mb-2">Direct Consultation</h4>
              <p className="text-xs text-atelier-text-secondary font-light leading-relaxed mb-4">
                We review your notes and confirm stem selections, ribbon pairings, and dispatch timing directly with you.
              </p>

              <div className="space-y-2 text-xs text-atelier-text-secondary border-t border-atelier-border/40 pt-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-atelier-ribbon" />
                  <span>Kasaragod local delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-atelier-ribbon" />
                  <span>Complimentary calligraphy note</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-atelier-ribbon" />
                  <span>Silk ribbon choice included</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppConsultation}
              className="mt-6 w-full py-3 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-wider uppercase font-medium hover:bg-atelier-text transition-colors flex items-center justify-center gap-2 shadow"
            >
              <MessageCircle className="w-4 h-4 text-atelier-ribbon" />
              <span>Consult on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Studio Note */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-atelier-text-secondary font-light gap-4">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            Nafiha personally reads every custom inquiry.
          </span>
          <span className="font-serif italic text-sm text-atelier-text">
            “No rushed arrangements; only thoughtful craft.”
          </span>
        </div>
      </div>
    </section>
  );
};
