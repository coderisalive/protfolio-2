import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, FileDown } from 'lucide-react';
import { profileData } from '../data/profile';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', targetId: 'home' },
    { name: 'Education', targetId: 'education' },
    { name: 'Experience', targetId: 'experience' },
    { name: 'Projects', targetId: 'projects' },
    { name: 'Skills', targetId: 'skills' },
    { name: 'Kova Studio', targetId: 'companyx' },
    { name: 'Achievements', targetId: 'achievements' },
    { name: 'Contact Me', targetId: 'contact' },
  ];

  // Deterministic scroll position listener for active section highlighting
  useEffect(() => {
    const handleScroll = () => {
      // If near top of page, force home active
      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      const scrollPosition = window.scrollY + 140; // Offset below sticky header

      const sections = navLinks
        .map((link) => document.getElementById(link.targetId))
        .filter(Boolean);

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run immediately on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (targetId) => {
    setIsOpen(false);
    setActiveSection(targetId);

    if (targetId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050806]/65 backdrop-blur-lg border-b border-emerald-500/20 shadow-[0_6px_30px_-10px_rgba(0,0,0,0.65)] py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Circular PKS Logo Badge & Name */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 group focus:outline-none shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14251d] to-[#070d0a] text-emerald-300 font-display font-bold text-sm flex items-center justify-center tracking-wider shadow-[0_0_18px_-3px_rgba(16,185,129,0.5)] group-hover:shadow-[0_0_24px_rgba(52,211,153,0.75)] group-hover:scale-105 transition-all duration-200 border border-emerald-400/50">
              {profileData.initials || 'PKS'}
            </div>
          </button>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-3 xl:space-x-5 justify-center flex-1 mx-4">
            {navLinks.map((link) => {
              const active = activeSection === link.targetId;
              return (
                <button
                  key={link.targetId}
                  onClick={() => handleNavClick(link.targetId)}
                  className={`text-xs xl:text-sm font-semibold tracking-wide transition-all relative py-1 focus:outline-none whitespace-nowrap ${
                    active
                      ? 'text-emerald-300 font-bold'
                      : 'text-slate-400 hover:text-emerald-200'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500 via-emerald-300 to-emerald-500 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.9)]"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Social Media Links */}
          <div className="hidden lg:flex items-center space-x-3 shrink-0">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-emerald-300 hover:scale-110 transition-all p-1"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>

            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-emerald-300 hover:scale-110 transition-all p-1"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href={profileData.socials.email}
              className="text-slate-300 hover:text-emerald-300 hover:scale-110 transition-all p-1"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>

            <a
              href={profileData.socials.phone}
              className="text-emerald-400 hover:text-emerald-300 hover:scale-110 transition-all p-1"
              title="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-300 hover:text-emerald-300 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-b border-emerald-500/20 bg-[#070d0a]/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-2xl">
          {navLinks.map((link) => {
            const active = activeSection === link.targetId;
            return (
              <button
                key={link.targetId}
                onClick={() => handleNavClick(link.targetId)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold transition-colors ${
                  active
                    ? 'text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 font-bold'
                    : 'text-slate-400 hover:text-emerald-200 hover:bg-emerald-500/5'
                }`}
              >
                {link.name}
              </button>
            );
          })}
          
          <div className="pt-3 border-t border-emerald-500/15 flex items-center justify-around">
            <a href={profileData.socials.github} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-emerald-300">
              <Github className="w-5 h-5" />
            </a>
            <a href={profileData.socials.linkedin} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-emerald-300">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={profileData.socials.email} className="text-slate-300 hover:text-emerald-300">
              <Mail className="w-5 h-5" />
            </a>
            <a href={profileData.socials.phone} className="text-emerald-400 hover:text-emerald-300">
              <Phone className="w-5 h-5" />
            </a>
          </div>

          <div className="pt-2">
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center space-x-2 w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-[#02120b] rounded-lg text-sm font-bold shadow-[0_0_20px_-4px_rgba(16,185,129,0.55)] transition-all"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
