import React from 'react';
import { Rocket } from 'lucide-react';
import { StartupCard } from '../StartupCard';

export const CompanyXSection = () => {
  return (
    <section id="companyx" className="space-y-6 scroll-mt-24">
      
      {/* Header */}
      <div className="doom-divider pb-4">
        <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">Venture & Startup</span>
        <h2 className="text-3xl font-display font-bold text-slate-100 tracking-tight flex items-center mt-1">
          <Rocket className="w-7 h-7 mr-2.5 text-emerald-400" />
          Kova Studio Showcase
        </h2>
      </div>

      <StartupCard />

    </section>
  );
};

export default CompanyXSection;
