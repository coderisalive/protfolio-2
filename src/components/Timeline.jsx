import React from 'react';
import {
  GraduationCap,
  BookOpen,
  Building2,
  Rocket,
  Calendar,
  Tag,
  Trophy,
  Newspaper,
  Award,
  Drama,
  ChevronRight,
  GitCommit
} from 'lucide-react';

const iconMap = {
  GraduationCap,
  BookOpen,
  Building2,
  Rocket,
  Trophy,
  Newspaper,
  Award,
  Theater: Drama,
  Drama
};

const categoryBadgeStyles = {
  school: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  college: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
  startup: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
};

export const Timeline = ({ items }) => {
  return (
    <div className="relative pl-6 sm:pl-10 border-l-2 border-emerald-500/25 space-y-12 my-4">
      {items.map((item) => {
        const IconComponent = iconMap[item.icon] || BookOpen;
        const badgeStyle = categoryBadgeStyles[item.category] || 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25';
        const hasSubItems = item.subItems && item.subItems.length > 0;

        return (
          <div key={item.id} className="relative group">
            
            {/* Main Milestone Node Dot */}
            <div className="absolute -left-[33px] sm:-left-[49px] top-0 w-12 h-12 rounded-full bg-[#09120e]/75 backdrop-blur-sm border-2 border-emerald-500/60 group-hover:border-emerald-300 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.55)] flex items-center justify-center text-emerald-300 shadow-md transition-all z-10">
              <IconComponent className="w-5 h-5" />
            </div>

            {/* Main Milestone Card */}
            <div className="doom-card rounded-2xl p-6">
              
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-0.5 rounded-full text-xs font-mono font-bold border ${badgeStyle}`}>
                    {item.type}
                  </span>
                  <span className="flex items-center text-xs text-slate-400 font-mono font-semibold">
                    <Calendar className="w-3.5 h-3.5 mr-1 text-emerald-400/80" />
                    {item.year}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-display font-bold text-slate-100 tracking-tight">
                {item.title}
              </h3>
              
              {item.subtitle && (
                <p className="text-sm font-bold text-emerald-400 mb-2">
                  {item.subtitle}
                </p>
              )}

              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {item.description}
              </p>

              {/* Tags */}
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-emerald-500/15">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-[#080f0c]/20 border border-emerald-500/25 text-slate-200"
                    >
                      <Tag className="w-3 h-3 mr-1 text-emerald-400/75" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* NESTED SUB-ITEMS BRANCHES (College Positions & Roles) */}
              {hasSubItems && (
                <div className="mt-6 pt-6 border-t border-emerald-500/15 space-y-4">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-emerald-400/90 uppercase tracking-widest mb-2">
                    <GitCommit className="w-4 h-4 text-emerald-400" />
                    <span>Year-By-Year College Timeline</span>
                  </div>

                  <div className="pl-4 border-l-2 border-dashed border-emerald-500/30 space-y-4">
                    {item.subItems.map((sub) => {
                      const SubIcon = iconMap[sub.icon] || ChevronRight;
                      return (
                        <div key={sub.id} className="relative pl-6 group/sub">
                          
                          {/* Branch Connector Node */}
                          <div className="absolute -left-[25px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#080f0c] flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.7)]">
                            <div className="w-1.5 h-1.5 bg-[#02120b] rounded-full"></div>
                          </div>

                          <div className="bg-[#060d09]/15 hover:bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-colors">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <div className="flex items-center space-x-2">
                                <SubIcon className="w-4 h-4 text-emerald-400" />
                                <h4 className="text-sm font-bold text-slate-100">
                                  {sub.title}
                                </h4>
                              </div>
                              {sub.badge && (
                                <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                  {sub.badge}
                                </span>
                              )}
                            </div>

                            {sub.role && (
                              <p className="text-xs font-semibold text-emerald-400 mb-1">
                                {sub.role}
                              </p>
                            )}

                            <p className="text-xs text-slate-400 leading-relaxed">
                              {sub.description}
                            </p>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
