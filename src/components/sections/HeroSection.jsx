import React from 'react';
import { ExternalLink, Mail, Phone, MapPin, Sparkles, Lightbulb } from 'lucide-react';
import { profileData } from '../../data/profile';

export const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-12">
      
      {/* HERO MAIN CONTAINER */}
      <section id="home" className="min-h-[85vh] flex flex-col lg:flex-row items-center justify-between gap-12 pt-4">
        
        {/* Left Column: Developer Portrait */}
        <div className="w-full lg:w-1/2 flex items-center justify-center relative">
          <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-[390px] aspect-square group">
            {/* Emerald energy aura */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/30 via-emerald-900/20 to-teal-400/25 rounded-3xl filter blur-3xl opacity-80 animate-doom-aura"></div>
            {/* Subtle armored corner brackets */}
            <div className="absolute -top-2 -left-2 w-7 h-7 border-t-2 border-l-2 border-emerald-400/80 rounded-tl-lg z-20 pointer-events-none"></div>
            <div className="absolute -top-2 -right-2 w-7 h-7 border-t-2 border-r-2 border-emerald-400/80 rounded-tr-lg z-20 pointer-events-none"></div>
            <div className="absolute -bottom-2 -left-2 w-7 h-7 border-b-2 border-l-2 border-emerald-400/80 rounded-bl-lg z-20 pointer-events-none"></div>
            <div className="absolute -bottom-2 -right-2 w-7 h-7 border-b-2 border-r-2 border-emerald-400/80 rounded-br-lg z-20 pointer-events-none"></div>

            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-emerald-500/35 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9),0_0_32px_-10px_rgba(16,185,129,0.4)] z-10 bg-[#070d0a]">
              <img
                src={profileData.portraitImage}
                alt={profileData.name}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 contrast-[1.04] brightness-[0.96]"
              />
              {/* Subtle emerald rim tint */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050806]/65 via-transparent to-emerald-950/20 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Right Column: Hero Content */}
        <div className="w-full lg:w-1/2 space-y-6 text-left">
          <div className="space-y-3.5">
            <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shadow-[0_0_20px_-8px_rgba(16,185,129,0.7)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>{profileData.status}</span>
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-100 tracking-tight leading-[1.08]">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-200 bg-clip-text text-transparent doom-text-glow">
                {profileData.name}
              </span>
            </h1>
            
            <p className="text-base sm:text-lg font-bold text-slate-300 tracking-wide">
              {profileData.tagline}
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              {profileData.shortBio}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 pt-1">
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1.5 text-emerald-400" />
                {profileData.location}
              </span>
              <span className="flex items-center">
                <Mail className="w-4 h-4 mr-1.5 text-emerald-400" />
                {profileData.email}
              </span>
              <span className="flex items-center font-mono text-slate-300">
                <Phone className="w-4 h-4 mr-1.5 text-emerald-400" />
                {profileData.phone}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg text-sm font-display font-bold tracking-wider uppercase text-[#02120b] bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 shadow-[0_0_26px_-5px_rgba(16,185,129,0.65)] hover:shadow-[0_0_34px_-3px_rgba(52,211,153,0.85)] transition-all group"
            >
              <span>Download Resume</span>
              <ExternalLink className="w-4 h-4 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={scrollToContact}
              className="px-5 py-3 rounded-lg text-emerald-300 font-display font-bold text-sm uppercase tracking-wider border border-emerald-500/35 bg-emerald-500/5 hover:bg-emerald-500/15 hover:border-emerald-400/70 transition-all"
            >
              Contact Me
            </button>
          </div>
        </div>

      </section>

      {/* FLOATING STICKER BADGES */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center justify-center group">
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg className="w-full h-full animate-[spin_14s_linear_infinite]" viewBox="0 0 100 100">
            <path id="textPath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
            <text className="text-[8.5px] font-mono font-bold tracking-[2.4px] uppercase fill-emerald-300/85">
              <textPath href="#textPath" startOffset="0%">
                . Full Stack . Distributed Systems . AI / ML .
              </textPath>
            </text>
          </svg>
          <button
            onClick={scrollToContact}
            className="absolute w-14 h-14 rounded-full bg-gradient-to-br from-[#14251d] to-[#060c09] border border-emerald-400/60 hover:bg-emerald-500 hover:from-emerald-400 hover:to-emerald-500 text-emerald-200 hover:text-[#02120b] text-[10px] font-display font-bold uppercase tracking-wider flex items-center justify-center shadow-[0_0_22px_-4px_rgba(16,185,129,0.55)] transition-all transform group-hover:scale-110"
          >
            Hire Me
          </button>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center justify-center">
        <div
          className="w-12 h-12 rounded-full bg-[#0d1712]/90 text-emerald-300 flex items-center justify-center shadow-[0_0_22px_-4px_rgba(16,185,129,0.5)] hover:scale-110 transition-transform border border-emerald-400/45 backdrop-blur-md"
          title="Creative Engineering Solutions"
        >
          <Lightbulb className="w-5 h-5 text-emerald-300" />
        </div>
      </div>

      {/* QUICK STATS */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-emerald-500/20">
        {profileData.stats.map((stat, idx) => (
          <div
            key={idx}
            className="doom-card p-5 rounded-xl text-center relative overflow-hidden group"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
            <span className="block text-3xl font-display font-bold text-slate-100 group-hover:text-emerald-300 transition-colors tracking-tight">
              {stat.value}
            </span>
            <span className="text-[11px] font-mono font-semibold text-emerald-400/80 uppercase tracking-widest mt-1.5 block">
              {stat.label}
            </span>
          </div>
        ))}
      </section>

    </div>
  );
};

export default HeroSection;
