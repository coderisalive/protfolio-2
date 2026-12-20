import React from 'react';
import { Trophy } from 'lucide-react';
import { achievementsData } from '../../data/achievements';

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="space-y-8 scroll-mt-24">
      
      {/* Header */}
      <div className="doom-divider pb-6">
        <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">Contests & Competitions</span>
        <h2 className="text-3xl font-display font-bold text-slate-100 tracking-tight flex items-center mt-1">
          <Trophy className="w-7 h-7 mr-2.5 text-emerald-400" />
          Achievements & Competitive Coding
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievementsData.map((item) => (
          <div key={item.id} className="doom-card p-6 rounded-2xl space-y-3 group">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                {item.badge}
              </span>
              <span className="text-xs font-mono font-semibold text-emerald-400/80">{item.year}</span>
            </div>
            <h3 className="text-lg font-display font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">{item.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default AchievementsSection;
