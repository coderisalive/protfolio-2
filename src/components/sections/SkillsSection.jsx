import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { skillsData } from '../../data/skills';
import { SkillBadge } from '../SkillBadge';
import { HorizontalScroll } from '../HorizontalScroll';

export const SkillsSection = () => {
  const [skillCategory, setSkillCategory] = useState('All');

  const skillCategories = ['All', ...skillsData.map((g) => g.category)];
  const filteredSkillGroups = skillsData
    .map((group) => {
      if (skillCategory !== 'All' && group.category !== skillCategory) return null;
      return group;
    })
    .filter(Boolean);

  return (
    <section id="skills" className="space-y-8 scroll-mt-24">
      
      {/* Section Header */}
      <div className="doom-divider pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">Tech Stack</span>
          <h2 className="text-3xl font-display font-bold text-slate-100 tracking-tight flex items-center mt-1">
            <Layers className="w-7 h-7 mr-2.5 text-emerald-400" />
            Technical Skills & Competencies
          </h2>
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
          {skillCategories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSkillCategory(cat)}
              className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all whitespace-nowrap border ${
                skillCategory === cat
                  ? 'bg-emerald-500 border-emerald-400 text-[#02120b] shadow-[0_0_16px_-4px_rgba(16,185,129,0.75)]'
                  : 'bg-[#09120e] border-emerald-500/20 text-slate-300 hover:border-emerald-400/50 hover:text-emerald-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skill Category Cards with Carousels */}
      <div className="space-y-6">
        {filteredSkillGroups.map((group, idx) => (
          <div key={idx} className="doom-card p-6 rounded-2xl space-y-3">
            <h3 className="text-base font-display font-bold text-slate-100 border-b border-emerald-500/15 pb-2 flex items-center justify-between">
              <span>{group.category}</span>
              <span className="text-xs font-mono font-normal text-emerald-400/70">Side scroll →</span>
            </h3>
            
            <HorizontalScroll>
              {group.skills.map((skill, skillIdx) => (
                <div key={skillIdx} className="shrink-0 snap-start">
                  <SkillBadge skill={skill} />
                </div>
              ))}
            </HorizontalScroll>
          </div>
        ))}
      </div>

    </section>
  );
};

export default SkillsSection;
