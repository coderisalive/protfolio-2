import React from 'react';
import {
  Code2,
  FileCode,
  Terminal,
  Layout,
  Database,
  Cpu,
  Atom,
  Zap,
  Palette,
  Server,
  Layers,
  Globe,
  Box,
  GitBranch,
  Container,
  Send,
  UploadCloud,
  Laptop,
  Figma,
  HardDrive,
  Flame,
  Cloud
} from 'lucide-react';

const iconMap = {
  Code2,
  FileCode,
  Terminal,
  Layout,
  Database,
  Cpu,
  Atom,
  Zap,
  Palette,
  Server,
  Layers,
  Globe,
  Box,
  GitBranch,
  Container,
  Send,
  UploadCloud,
  Laptop,
  Figma,
  HardDrive,
  Flame,
  Cloud
};

export const SkillBadge = ({ skill }) => {
  const IconComponent = iconMap[skill.icon] || Code2;

  const levelColor = {
    Advanced: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35',
    Intermediate: 'bg-teal-500/15 text-teal-300 border border-teal-400/30',
    Basic: 'bg-slate-700/35 text-slate-300 border border-slate-600/40',
  }[skill.level] || 'bg-slate-700/35 text-slate-300 border border-slate-600/40';

  return (
    <div className="inline-flex items-center space-x-2.5 px-3 py-2 rounded-lg bg-[#060d09]/15 border border-emerald-500/25 hover:border-emerald-400/50 hover:shadow-[0_0_16px_-6px_rgba(16,185,129,0.5)] transition-all group">
      <div className="w-7 h-7 rounded-md bg-[#0f1c16] border border-emerald-500/20 group-hover:bg-emerald-500/15 group-hover:border-emerald-400/45 flex items-center justify-center text-emerald-400/80 group-hover:text-emerald-300 transition-colors">
        <IconComponent className="w-4 h-4" />
      </div>
      <div>
        <span className="block text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
          {skill.name}
        </span>
        {skill.level && (
          <span className={`inline-block px-1.5 py-0.2 text-[10px] font-mono font-medium rounded ${levelColor}`}>
            {skill.level}
          </span>
        )}
      </div>
    </div>
  );
};

export default SkillBadge;
