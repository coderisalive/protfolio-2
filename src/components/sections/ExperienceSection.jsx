import React from 'react';
import { Cpu } from 'lucide-react';
import { experienceData } from '../../data/experience';

export const ExperienceSection = () => {
  return (
    <section id="experience" className="space-y-6 scroll-mt-24">
      
      {/* Header */}
      <div className="doom-divider pb-4">
        <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">Work & Research</span>
        <h2 className="text-3xl font-display font-bold text-slate-100 tracking-tight flex items-center mt-1">
          <Cpu className="w-7 h-7 mr-2.5 text-emerald-400" />
          Work & Research Experience
        </h2>
      </div>

      {experienceData.map((exp) => (
        <div key={exp.id} className="doom-card rounded-2xl p-6 sm:p-8 space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-500/15 pb-4">
            <div>
              <span className="text-xs font-mono font-semibold text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/25">
                {exp.type}
              </span>
              <h3 className="text-xl font-display font-bold text-slate-100 mt-1.5">{exp.role}</h3>
              <p className="text-sm font-semibold text-slate-400">{exp.organization} ({exp.location})</p>
            </div>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-[#080f0c] text-emerald-300 border border-emerald-500/25 shrink-0">
              {exp.period}
            </span>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {exp.bullets && exp.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-start space-x-2.5">
                <span className="text-emerald-400 font-bold text-base mt-0.5">▸</span>
                <p className="leading-relaxed">{bullet}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-emerald-500/15">
            {exp.tags.map((tag, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded text-xs font-mono font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                {tag}
              </span>
            ))}
          </div>

        </div>
      ))}

    </section>
  );
};

export default ExperienceSection;
