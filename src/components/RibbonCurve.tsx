import React from 'react';
import { motion } from 'framer-motion';

interface RibbonCurveProps {
  className?: string;
  variant?: 'divider' | 'flourish' | 'loop';
}

export const RibbonCurve: React.FC<RibbonCurveProps> = ({
  className = '',
  variant = 'divider',
}) => {
  if (variant === 'loop') {
    return (
      <div className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}>
        <svg viewBox="0 0 200 60" fill="none" className="w-48 h-14 stroke-atelier-ribbon/80">
          <motion.path
            d="M 10 30 C 60 5, 80 55, 100 30 C 120 5, 140 55, 190 30"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.85 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <circle cx="100" cy="30" r="2.5" fill="#4E5F4B" />
        </svg>
      </div>
    );
  }

  if (variant === 'flourish') {
    return (
      <div className={`relative pointer-events-none select-none ${className}`}>
        <svg viewBox="0 0 120 40" fill="none" className="w-28 h-10 stroke-atelier-ribbon">
          <motion.path
            d="M 5 20 C 35 35, 45 5, 60 20 C 75 35, 85 5, 115 20"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </svg>
      </div>
    );
  }

  // Default elegant section divider
  return (
    <div className={`w-full flex items-center justify-center my-12 pointer-events-none select-none ${className}`}>
      <div className="w-24 sm:w-36 h-[1px] bg-gradient-to-r from-transparent via-atelier-border to-transparent" />
      <div className="mx-4 text-atelier-ribbon/70 flex items-center gap-1.5">
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M 2 6 C 7 1, 10 11, 12 6 C 14 1, 17 11, 22 6" strokeLinecap="round" />
        </svg>
      </div>
      <div className="w-24 sm:w-36 h-[1px] bg-gradient-to-r from-transparent via-atelier-border to-transparent" />
    </div>
  );
};
