import React from 'react';
import { Rocket, ExternalLink, Sparkles, ArrowRight } from 'lucide-react';
import { startupData } from '../data/startup';

export const StartupCard = () => {
  return (
    <div className="doom-card rounded-2xl p-6 sm:p-8 text-slate-200 relative overflow-hidden space-y-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      
      {/* Top Header */}
      <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-emerald-500/20 pb-6">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.55)]">
            <Rocket className="w-6 h-6" />
          </div>
          <div>
            <span className="inline-flex items-center text-xs font-mono font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30 mb-1">
              <Sparkles className="w-3 h-3 mr-1 text-emerald-400" />
              Startup Co-Founder
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-100 tracking-tight">
              {startupData.name}
            </h3>
          </div>
        </div>

        {startupData.website && (
          <a
            href={startupData.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#02120b] font-mono font-bold text-xs sm:text-sm shadow-[0_0_22px_-5px_rgba(16,185,129,0.7)] transition-all group"
          >
            <span>Visit kovastudio.me</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        )}
      </div>

      {/* Tagline & Description */}
      <div className="relative space-y-2">
        <p className="text-emerald-400 text-xs sm:text-sm font-mono font-bold uppercase tracking-widest">
          "{startupData.tagline}"
        </p>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-3xl font-normal">
          {startupData.description}
        </p>
      </div>

      {/* 7 CORE DOMAINS / SERVICES GRID */}
      <div className="relative">
        <h4 className="text-xs font-mono font-bold text-emerald-400/80 uppercase tracking-widest mb-4">
          Services & Expertise Domains
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {startupData.services.map((service) => (
            <div
              key={service.num}
              className="bg-[#060d09]/15 p-4 rounded-xl border border-emerald-500/20 hover:border-emerald-400/45 hover:bg-emerald-500/10 transition-all space-y-1.5 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {service.num}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all" />
              </div>
              <h5 className="text-sm font-display font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
                {service.title}
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Highlights & Tech Stack Footer */}
      <div className="relative pt-5 border-t border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-2">Tech Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {startupData.stack.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-[#080f0c] text-emerald-200 border border-emerald-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="text-xs text-slate-400 font-medium shrink-0">
          Role: <strong className="text-emerald-300">{startupData.role}</strong> ({startupData.period})
        </div>
      </div>

    </div>
  );
};

export default StartupCard;
