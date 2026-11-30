import React from 'react';
import { ArrowUp, MessageCircle, MapPin, Clock } from 'lucide-react';
import { RibbonCurve } from './RibbonCurve';

export const ClosingExperience: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer aria-label="Studio Footer & Closing" className="bg-atelier-bg-secondary/70 border-t border-atelier-border/70 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Poetic Closing Editorial Card */}
        <div className="bg-atelier-bg border border-atelier-border/80 rounded-sm p-8 sm:p-16 max-w-4xl mx-auto text-center shadow-[0_12px_40px_rgba(33,30,28,0.03)] mb-16 relative overflow-hidden">
          <RibbonCurve variant="loop" className="mb-4" />

          <h3 className="font-serif text-3xl sm:text-5xl text-atelier-text font-normal tracking-tight max-w-xl mx-auto">
            Ready to give something <br />
            <span className="font-accent italic text-atelier-botanical-dark">uniquely memorable?</span>
          </h3>

          <p className="mt-4 text-sm sm:text-base text-atelier-text-secondary font-light max-w-md mx-auto leading-relaxed">
            Whether it’s a delicate hand-tied bouquet for tomorrow morning or a bespoke arrangement for a landmark anniversary, we are here to craft it.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#bespoke"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-widest uppercase font-medium hover:bg-atelier-text transition-all duration-300 shadow-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-atelier-ribbon" />
              <span>Inquire With Nafiha</span>
            </a>

            <a
              href="#creations"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-atelier-border bg-white text-atelier-text text-xs tracking-widest uppercase font-medium hover:bg-atelier-bg-secondary transition-colors"
            >
              <span>Browse Catalog</span>
            </a>
          </div>

          <p className="mt-8 text-[11px] tracking-wider text-atelier-text-secondary/70 uppercase">
            Delivery within Kasaragod Region • Pre-Orders Recommended
          </p>
        </div>

        {/* Studio Operational Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-atelier-border/60 text-xs text-atelier-text-secondary">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-1 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full border border-atelier-border flex items-center justify-center bg-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="stroke-atelier-botanical-dark">
                  <path d="M7 16C5 12 7 8 11 8C16 8 8 16 13 16C17 16 19 12 17 9" strokeWidth="1.8" />
                </svg>
              </div>
              <span className="font-serif text-xl text-atelier-text tracking-tight">Loving Loops</span>
            </div>
            <p className="font-light leading-relaxed mb-4">
              Handcrafted floral arrangements, everlasting botanicals, and personalized celebration gifts.
            </p>
            <span className="text-[11px] text-atelier-text font-serif italic">
              Conceived & Curated by Nafiha
            </span>
          </div>

          {/* Col 2: Studio Location & Scope */}
          <div className="flex flex-col space-y-2">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-atelier-text mb-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-atelier-botanical" />
              Studio Location
            </span>
            <p className="font-light leading-relaxed">
              Kasaragod, Kerala, India.
            </p>
            <p className="font-light text-atelier-text-secondary/80">
              Fresh arrangements are hand-delivered locally across Kasaragod to ensure immaculate condition.
            </p>
          </div>

          {/* Col 3: Studio Hours & Booking */}
          <div className="flex flex-col space-y-2">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-atelier-text mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-atelier-botanical" />
              Studio Hours
            </span>
            <p className="font-light">
              Monday — Saturday: 9:00 AM – 7:00 PM
            </p>
            <p className="font-light text-atelier-text-secondary/80">
              Sunday: By advance reservation only.
            </p>
            <p className="text-[11px] text-atelier-botanical font-medium pt-1">
              • Minimum 24h advance notice for custom orders
            </p>
          </div>

          {/* Col 4: Atelier Directory Navigation */}
          <div className="flex flex-col space-y-2">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-atelier-text mb-1">
              Atelier Directory
            </span>
            <ul className="space-y-1.5">
              <li>
                <a href="#opening" className="hover:text-atelier-text transition-colors">
                  Opening View
                </a>
              </li>
              <li>
                <a href="#creations" className="hover:text-atelier-text transition-colors">
                  Signature Collections
                </a>
              </li>
              <li>
                <a href="#occasions" className="hover:text-atelier-text transition-colors">
                  Occasion Discovery
                </a>
              </li>
              <li>
                <a href="#artist" className="hover:text-atelier-text transition-colors">
                  The Artist & Workbench
                </a>
              </li>
              <li>
                <a href="#bespoke" className="hover:text-atelier-text transition-colors">
                  Bespoke Commissions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-atelier-text-secondary/80 font-light gap-4">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Loving Loops Atelier. All rights reserved.</span>
            <span>•</span>
            <span className="font-serif italic">Made with care in Kasaragod</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of page"
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-atelier-border hover:bg-atelier-bg hover:text-atelier-text transition-colors text-[11px] tracking-wider uppercase font-medium"
          >
            <span>Return to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
