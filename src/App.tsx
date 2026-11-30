import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignatureCreations } from './components/SignatureCreations';
import { OccasionDiscovery } from './components/OccasionDiscovery';
import { TheArtist } from './components/TheArtist';
import { BespokeStudio } from './components/BespokeStudio';
import { ClosingExperience } from './components/ClosingExperience';
import { MessageCircle } from 'lucide-react';

export function App() {
  return (
    <div className="min-h-screen bg-atelier-bg text-atelier-text selection:bg-atelier-ribbon/25 selection:text-atelier-text font-sans relative">
      {/* Primary Navigation */}
      <Navbar />

      {/* Main Narrative Sections */}
      <main id="main-content">
        <Hero />
        <SignatureCreations />
        <OccasionDiscovery />
        <TheArtist />
        <BespokeStudio />
      </main>

      {/* Closing & Footer */}
      <ClosingExperience />

      {/* Floating Mobile Concierge Action Button */}
      <div className="fixed bottom-5 right-5 sm:hidden z-40">
        <a
          href="#bespoke"
          aria-label="Contact Studio Concierge on WhatsApp"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-atelier-botanical-dark text-white text-xs tracking-wider uppercase font-medium shadow-2xl border border-white/20 active:scale-95 transition-transform"
        >
          <MessageCircle className="w-4 h-4 text-atelier-ribbon" />
          <span>Consult</span>
        </a>
      </div>
    </div>
  );
}

export default App;
