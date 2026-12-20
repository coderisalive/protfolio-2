import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, Github, Sparkles, BookOpen, Code, ArrowRight } from 'lucide-react';
import { allProjectsData } from '../../data/projects';
import { HorizontalScroll } from '../HorizontalScroll';

export const ProjectsSection = () => {
  // Projects dual-level filter
  const [projectGroupTab, setProjectGroupTab] = useState('all'); // 'all', 'individual', 'group'
  const [projectLevelFilter, setProjectLevelFilter] = useState('all'); // 'all', 'Basic', 'Intermediate', 'Advanced', 'Hackathon'
  const [selectedProject, setSelectedProject] = useState(null); // Selected project for rectangle modal popup

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background body scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  // 1. Filter projects scoped under current Type tab (All, Individual, Group)
  const projectsByType = allProjectsData.filter((project) => {
    if (projectGroupTab === 'individual' && project.isGroup) return false;
    if (projectGroupTab === 'group' && !project.isGroup) return false;
    return true;
  });

  // 2. Real-time dynamic level counts under current Type tab
  const basicCount = projectsByType.filter((p) => p.level === 'Basic').length;
  const intermediateCount = projectsByType.filter((p) => p.level === 'Intermediate').length;
  const advancedCount = projectsByType.filter((p) => p.level === 'Advanced').length;
  const hackathonCount = projectsByType.filter((p) => p.isHackathon).length;

  // Level display priority (Advanced first, then Intermediate, then Basic)
  const levelPriority = {
    'Advanced': 1,
    'Intermediate': 2,
    'Basic': 3,
  };

  // 3. Final filtered and ordered projects list (Advanced -> Intermediate -> Basic)
  const filteredProjects = projectsByType
    .filter((project) => {
      if (projectLevelFilter === 'Basic' && project.level !== 'Basic') return false;
      if (projectLevelFilter === 'Intermediate' && project.level !== 'Intermediate') return false;
      if (projectLevelFilter === 'Advanced' && project.level !== 'Advanced') return false;
      if (projectLevelFilter === 'Hackathon' && !project.isHackathon) return false;

      return true;
    })
    .sort((a, b) => {
      const priorityA = levelPriority[a.level] || 4;
      const priorityB = levelPriority[b.level] || 4;
      return priorityA - priorityB;
    });

  // Tab change handler with smart level auto-reset
  const handleGroupTabChange = (newTab) => {
    setProjectGroupTab(newTab);
    const newScoped = allProjectsData.filter((project) => {
      if (newTab === 'individual' && project.isGroup) return false;
      if (newTab === 'group' && !project.isGroup) return false;
      return true;
    });

    if (projectLevelFilter === 'Basic' && newScoped.filter((p) => p.level === 'Basic').length === 0) {
      setProjectLevelFilter('all');
    } else if (projectLevelFilter === 'Intermediate' && newScoped.filter((p) => p.level === 'Intermediate').length === 0) {
      setProjectLevelFilter('all');
    } else if (projectLevelFilter === 'Advanced' && newScoped.filter((p) => p.level === 'Advanced').length === 0) {
      setProjectLevelFilter('all');
    } else if (projectLevelFilter === 'Hackathon' && newScoped.filter((p) => p.isHackathon).length === 0) {
      setProjectLevelFilter('all');
    }
  };

  return (
    <section id="projects" className="space-y-8 scroll-mt-24">
      
      {/* SECTION HEADER */}
      <div className="doom-divider pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase block mb-1">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl font-display font-bold text-slate-100 tracking-tight">
            Featured Projects ({filteredProjects.length})
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Projects ordered by complexity (Advanced → Intermediate → Basic). Click any card to open details modal.
          </p>
        </div>

        <span className="hidden sm:inline-flex items-center text-xs font-mono font-medium text-emerald-300/80 bg-emerald-500/10 px-3 py-1 rounded-full shrink-0 border border-emerald-500/25">
          Side Scroll Enabled →
        </span>
      </div>

      {/* DUAL-LEVEL FILTER CONTROLS */}
      <div className="doom-card p-4 rounded-2xl space-y-3.5">
        
        {/* Row 1: Segmented Primary Type Tabs (All, Individual, Group) */}
        <div className="flex items-center space-x-2 border-b border-emerald-500/15 pb-3 overflow-x-auto no-scrollbar">
          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mr-2 shrink-0">Type:</span>
          
          <div className="bg-[#070d0a] border border-emerald-500/15 p-1 rounded-xl flex items-center space-x-1 shrink-0">
            <button
              onClick={() => handleGroupTabChange('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                projectGroupTab === 'all'
                  ? 'bg-emerald-500 text-[#02120b] shadow-[0_0_16px_-4px_rgba(16,185,129,0.75)]'
                  : 'text-slate-400 hover:text-emerald-200 hover:bg-emerald-500/10'
              }`}
            >
              All ({allProjectsData.length})
            </button>

            <button
              onClick={() => handleGroupTabChange('individual')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                projectGroupTab === 'individual'
                  ? 'bg-emerald-500 text-[#02120b] shadow-[0_0_16px_-4px_rgba(16,185,129,0.75)]'
                  : 'text-slate-400 hover:text-emerald-200 hover:bg-emerald-500/10'
              }`}
            >
              Individual ({allProjectsData.filter((p) => !p.isGroup).length})
            </button>

            <button
              onClick={() => handleGroupTabChange('group')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                projectGroupTab === 'group'
                  ? 'bg-emerald-500 text-[#02120b] shadow-[0_0_16px_-4px_rgba(16,185,129,0.75)]'
                  : 'text-slate-400 hover:text-emerald-200 hover:bg-emerald-500/10'
              }`}
            >
              Group Projects ({allProjectsData.filter((p) => p.isGroup).length})
            </button>
          </div>
        </div>

        {/* Row 2: Secondary Category Filter Pills (Ordered: Advanced -> Intermediate -> Basic -> Hackathon) */}
        <div className="flex items-center space-x-2 overflow-x-auto pt-0.5 no-scrollbar">
          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mr-2 shrink-0">Level:</span>

          <button
            onClick={() => setProjectLevelFilter('all')}
            className={`px-3.5 py-1 rounded-full text-xs font-mono font-semibold transition-all whitespace-nowrap border ${
              projectLevelFilter === 'all'
                ? 'bg-emerald-500 border-emerald-400 text-[#02120b] shadow-[0_0_16px_-4px_rgba(16,185,129,0.7)]'
                : 'bg-[#09120e] border-emerald-500/20 text-slate-300 hover:border-emerald-400/50 hover:text-emerald-200'
            }`}
          >
            All Levels ({projectsByType.length})
          </button>

          <button
            onClick={() => setProjectLevelFilter('Advanced')}
            disabled={advancedCount === 0}
            className={`px-3.5 py-1 rounded-full text-xs font-mono font-semibold transition-all whitespace-nowrap border ${
              projectLevelFilter === 'Advanced'
                ? 'bg-emerald-400 border-emerald-300 text-[#02120b] shadow-[0_0_16px_-4px_rgba(52,211,153,0.75)]'
                : advancedCount === 0
                ? 'bg-[#070d0a] text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                : 'bg-emerald-950/60 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/20'
            }`}
          >
            Advanced ({advancedCount})
          </button>

          <button
            onClick={() => setProjectLevelFilter('Intermediate')}
            disabled={intermediateCount === 0}
            className={`px-3.5 py-1 rounded-full text-xs font-mono font-semibold transition-all whitespace-nowrap border ${
              projectLevelFilter === 'Intermediate'
                ? 'bg-amber-400 border-amber-300 text-[#181002] shadow-[0_0_16px_-4px_rgba(251,191,36,0.65)]'
                : intermediateCount === 0
                ? 'bg-[#070d0a] text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                : 'bg-amber-500/10 border-amber-400/30 text-amber-300 hover:bg-amber-500/20'
            }`}
          >
            Intermediate ({intermediateCount})
          </button>

          <button
            onClick={() => setProjectLevelFilter('Basic')}
            disabled={basicCount === 0}
            className={`px-3.5 py-1 rounded-full text-xs font-mono font-semibold transition-all whitespace-nowrap border ${
              projectLevelFilter === 'Basic'
                ? 'bg-teal-400 border-teal-300 text-[#021412] shadow-[0_0_16px_-4px_rgba(45,212,191,0.65)]'
                : basicCount === 0
                ? 'bg-[#070d0a] text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                : 'bg-teal-500/10 border-teal-400/30 text-teal-300 hover:bg-teal-500/20'
            }`}
          >
            Basic ({basicCount})
          </button>

          <button
            onClick={() => setProjectLevelFilter('Hackathon')}
            disabled={hackathonCount === 0}
            className={`px-3.5 py-1 rounded-full text-xs font-mono font-semibold transition-all whitespace-nowrap border ${
              projectLevelFilter === 'Hackathon'
                ? 'bg-lime-400 border-lime-300 text-[#081502] shadow-[0_0_16px_-4px_rgba(163,230,53,0.65)]'
                : hackathonCount === 0
                ? 'bg-[#070d0a] text-slate-600 border-slate-800 cursor-not-allowed opacity-50'
                : 'bg-lime-500/10 border-lime-400/30 text-lime-300 hover:bg-lime-500/20'
            }`}
          >
            Hackathon ({hackathonCount})
          </button>
        </div>

      </div>

      {/* COMPACT UNIFORM CAROUSEL CARDS (ADVANCED -> INTERMEDIATE -> BASIC ORDER) */}
      {filteredProjects.length > 0 ? (
        <HorizontalScroll>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="w-[280px] sm:w-[320px] shrink-0 snap-start doom-card rounded-2xl p-5 hover:-translate-y-1 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-3">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
                      project.level === 'Advanced'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                        : project.level === 'Intermediate'
                        ? 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                        : 'bg-teal-500/15 text-teal-300 border-teal-400/30'
                    }`}
                  >
                    {project.level}
                  </span>

                  {project.isGroup && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold text-slate-200 bg-slate-700/40 border border-slate-500/40 uppercase">
                      Group
                    </span>
                  )}

                  {project.isHackathon && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold text-lime-300 bg-lime-500/15 border border-lime-400/30 uppercase">
                      Hackathon
                    </span>
                  )}
                </div>

                {/* Title & Short Description */}
                <div>
                  <h4 className="text-base font-display font-bold text-slate-100 group-hover:text-emerald-300 transition-colors line-clamp-1">
                    {project.name}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1 line-clamp-2 font-normal">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {project.tech.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#080f0c] text-slate-300 border border-emerald-500/20">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-[#080f0c] text-emerald-400/70 border border-emerald-500/10">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Details CTA Trigger */}
              <div className="pt-3 mt-4 border-t border-emerald-500/15 flex items-center justify-between text-xs font-mono font-bold text-emerald-400 group-hover:text-emerald-300">
                <span className="flex items-center">
                  View Project Details
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="text-[10px] text-slate-500 font-mono font-normal">Open</span>
              </div>
            </div>
          ))}
        </HorizontalScroll>
      ) : (
        <div className="doom-card p-8 rounded-2xl text-center max-w-md mx-auto">
          <h4 className="text-sm font-bold text-slate-200">No projects match the selected filters</h4>
          <button
            onClick={() => {
              setProjectGroupTab('all');
              setProjectLevelFilter('all');
            }}
            className="mt-3 px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-[#02120b] rounded-lg text-xs font-mono font-bold transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* RECTANGLE POP-UP MODAL WINDOW FOR PROJECT DETAILS (Mounted to document.body via Portal) */}
      {selectedProject && createPortal(
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[99999] bg-[#020503]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 sm:py-10 overflow-y-auto no-scrollbar"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-[#0f1a15] to-[#060b08] rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-emerald-500/35 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_40px_-12px_rgba(16,185,129,0.4)] relative space-y-6 my-auto max-h-[85vh] overflow-y-auto no-scrollbar"
          >
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#0a130f] border border-emerald-500/25 text-slate-400 hover:bg-emerald-500 hover:text-[#02120b] hover:border-emerald-400 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Badges */}
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                {selectedProject.level}
              </span>
              {selectedProject.isGroup && (
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-700/40 text-slate-200 border border-slate-500/40 uppercase">
                  Group Project
                </span>
              )}
              {selectedProject.isHackathon && (
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-lime-500/15 text-lime-300 border border-lime-400/35 uppercase">
                  🏆 {selectedProject.hackathonName || 'Hackathon Winner'}
                </span>
              )}
            </div>

            {/* Project Title */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-100 tracking-tight">
                {selectedProject.name}
              </h3>
            </div>

            {/* About Project */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-mono font-bold text-emerald-400/85 uppercase tracking-widest flex items-center">
                <BookOpen className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                About Project
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed font-normal bg-[#070d0a] p-4 rounded-xl border border-emerald-500/20">
                {selectedProject.description}
              </p>
            </div>

            {/* Kya Sikhne Ko Mila (Learnings & Key Highlights) */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-amber-300/90 uppercase tracking-widest flex items-center">
                <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                Kya Sikhne Ko Mila (Learnings & Features)
              </h4>

              <div className="space-y-2 bg-amber-500/10 p-4 rounded-xl border border-amber-400/25 text-xs text-slate-300">
                {selectedProject.journeyNote && (
                  <p className="font-semibold text-amber-200 mb-1">
                    💡 Core Learning: <span className="font-normal text-slate-300">{selectedProject.journeyNote}</span>
                  </p>
                )}

                {selectedProject.highlights ? (
                  <div className="space-y-1.5 pt-1">
                    {selectedProject.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <span className="text-amber-400 font-bold">▸</span>
                        <span className="leading-relaxed">{h}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400">
                    Mastered layout architecture, state management, and real-time data handling through hands-on development.
                  </p>
                )}
              </div>
            </div>

            {/* Tech Stack Used */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-emerald-400/85 uppercase tracking-widest flex items-center">
                <Code className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                Tech Stack Used
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-[#080f0c] text-emerald-200 border border-emerald-500/22"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Footer: Code & Site Links */}
            <div className="pt-4 border-t border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-[#0d1813] hover:bg-[#14251d] border border-emerald-500/35 text-emerald-200 font-mono font-bold text-xs shadow-md transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>

              {selectedProject.demo ? (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#02120b] font-mono font-bold text-xs shadow-[0_0_22px_-5px_rgba(16,185,129,0.75)] transition-all"
                >
                  <span>Live Site Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-xs font-mono text-slate-500 italic">No Live Demo Available</span>
              )}
            </div>

          </div>
        </div>,
        document.body
      )}

    </section>
  );
};

export default ProjectsSection;
