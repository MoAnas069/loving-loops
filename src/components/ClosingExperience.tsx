import React from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';

export const ClosingExperience: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer aria-label="Studio Footer & Closing" className="pt-20 sm:pt-28 pb-12 border-t border-atelier-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Poetic Closing Editorial Callout */}
        <div className="text-center max-w-2xl mx-auto mb-20 sm:mb-24">
          <h3 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight">
            Ready to give something <br />
            <span className="font-accent italic text-atelier-botanical-dark">uniquely memorable?</span>
          </h3>

          <p className="mt-4 text-sm sm:text-base text-atelier-text-secondary font-light max-w-md mx-auto leading-relaxed">
            From hand-tied morning bouquets to bespoke celebration arrangements, we are here to craft your gift with care.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href="#bespoke"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-widest uppercase font-medium hover:bg-atelier-text transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-atelier-ribbon" />
              <span>Inquire With Studio</span>
            </a>
          </div>
        </div>

        {/* Minimal Operational Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-atelier-border/40 text-xs text-atelier-text-secondary">
          {/* Col 1: Studio Identity */}
          <div>
            <span className="font-serif text-xl text-atelier-text tracking-tight block mb-2">
              Loving Loops
            </span>
            <p className="font-light leading-relaxed max-w-xs">
              Handcrafted floral atelier founded by Nafiha in Kasaragod, Kerala. Hand-delivered locally.
            </p>
          </div>

          {/* Col 2: Studio Hours & Notice */}
          <div>
            <span className="text-[11px] uppercase tracking-wider font-medium text-atelier-text block mb-2">
              Studio & Orders
            </span>
            <p className="font-light leading-relaxed">
              Monday — Saturday: 9:00 AM – 7:00 PM
            </p>
            <p className="font-light text-atelier-text-secondary/70 mt-1">
              Advance notice recommended for custom arrangements.
            </p>
          </div>

          {/* Col 3: Navigation Directory */}
          <div>
            <span className="text-[11px] uppercase tracking-wider font-medium text-atelier-text block mb-2">
              Directory
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="#opening" className="hover:text-atelier-text transition-colors">
                Opening
              </a>
              <a href="#creations" className="hover:text-atelier-text transition-colors">
                Creations
              </a>
              <a href="#occasions" className="hover:text-atelier-text transition-colors">
                Occasions
              </a>
              <a href="#artist" className="hover:text-atelier-text transition-colors">
                The Artist
              </a>
              <a href="#bespoke" className="hover:text-atelier-text transition-colors">
                Bespoke
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-atelier-text-secondary/70 font-light gap-4">
          <p>© {new Date().getFullYear()} Loving Loops Atelier • Kasaragod, Kerala</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of page"
            className="flex items-center gap-2 hover:text-atelier-text transition-colors text-xs font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
