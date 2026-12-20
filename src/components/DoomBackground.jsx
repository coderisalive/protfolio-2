import React, { useEffect, useState } from 'react';
import doomHomeBg from '../assets/images/doom-home-bg.jpg';
import doomBg2 from '../assets/images/doom-bg-2.jpg';
import doomBg3 from '../assets/images/doom-bg-3.jpg';
import doomBg4 from '../assets/images/doom-bg-4.jpg';

const SCENES = [
  {
    src: doomHomeBg,
    position: 'center 30%',
    scale: 1.02,
    brightness: 0.78,
    alt: 'Doctor Doom mask under green hood',
  },
  {
    src: doomBg2,
    position: 'center 35%',
    scale: 1.02,
    brightness: 0.76,
    alt: 'Doctor Doom holding Stormbreaker under lightning',
  },
  {
    src: doomBg3,
    position: 'center 42%',
    scale: 1.02,
    brightness: 0.72,
    alt: 'Thor facing shattered emerald planet and Doom',
  },
  {
    src: doomBg4,
    position: 'center 25%',
    scale: 1.02,
    brightness: 0.7,
    alt: 'Doomsday ensemble with Avengers emblem',
  },
];

const EMBERS = [
  { left: '6%', top: '86%', size: 3, duration: '15s', delay: '-2s', drift: '22px' },
  { left: '14%', top: '72%', size: 2, duration: '18s', delay: '-9s', drift: '-18px' },
  { left: '22%', top: '91%', size: 3, duration: '14s', delay: '-5s', drift: '28px' },
  { left: '31%', top: '64%', size: 2, duration: '19s', delay: '-11s', drift: '-22px' },
  { left: '39%', top: '88%', size: 2.5, duration: '16s', delay: '-3s', drift: '16px' },
  { left: '47%', top: '78%', size: 2, duration: '21s', delay: '-14s', drift: '-12px' },
  { left: '54%', top: '94%', size: 3, duration: '13s', delay: '-6s', drift: '32px' },
  { left: '62%', top: '68%', size: 2, duration: '17s', delay: '-1s', drift: '-26px' },
  { left: '70%', top: '84%', size: 3.5, duration: '16s', delay: '-8s', drift: '18px' },
  { left: '78%', top: '90%', size: 2, duration: '20s', delay: '-13s', drift: '-20px' },
  { left: '86%', top: '75%', size: 2.5, duration: '15s', delay: '-4s', drift: '24px' },
  { left: '93%', top: '88%', size: 2, duration: '18s', delay: '-10s', drift: '-15px' },
  { left: '18%', top: '40%', size: 2, duration: '22s', delay: '-7s', drift: '20px' },
  { left: '82%', top: '44%', size: 2, duration: '19s', delay: '-12s', drift: '-18px' },
];

const smoothstep = (edge0, edge1, x) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

// Crossfade width in normalized scroll progress (~7% of page height ≈ 1–2 scrolls)
const HALF_FADE = 0.036;

export const DoomBackground = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const slot = 1 / SCENES.length;

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#050806]"
      aria-hidden="true"
    >
      {/* Layered scroll-triggered Doomsday wallpapers (smooth quick switch, zero dark dip) */}
      {SCENES.map((scene, idx) => {
        const enterStart = idx * slot - HALF_FADE;
        const enterEnd = idx * slot + HALF_FADE;
        const opacity = idx === 0 ? 1 : smoothstep(enterStart, enterEnd, scrollProgress);
        const dynamicScale = opacity < 1 ? scene.scale + 0.03 : scene.scale;

        return (
          <img
            key={scene.src}
            src={scene.src}
            alt=""
            className="absolute inset-0 w-full h-full object-cover will-change-[opacity,transform]"
            style={{
              opacity,
              objectPosition: scene.position,
              transform: `scale(${dynamicScale})`,
              filter: `saturate(1.06) contrast(1.06) brightness(${scene.brightness})`,
              transition:
                'opacity 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        );
      })}

      {/* Dark emerald-tinted readability scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4, 9, 6, 0.44) 0%, rgba(4, 9, 6, 0.32) 40%, rgba(4, 9, 6, 0.46) 78%, rgba(4, 8, 6, 0.66) 100%)',
        }}
      />

      {/* Ambient Latverian emerald energy plumes */}
      <div
        className="absolute -top-32 -left-32 w-[36rem] h-[36rem] rounded-full blur-[120px] animate-doom-aura"
        style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[40%] -right-40 w-[34rem] h-[34rem] rounded-full blur-[130px] animate-doom-aura"
        style={{
          background: 'radial-gradient(circle, rgba(5, 150, 105, 0.12) 0%, transparent 70%)',
          animationDelay: '-4.5s',
        }}
      />

      {/* Subtle tactical metallic grid */}
      <div className="absolute inset-0 doom-grid opacity-45" />

      {/* Subtle drifting emerald energy embers */}
      <div className="absolute inset-0">
        {EMBERS.map((ember, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-emerald-300/80 animate-doom-ember"
            style={{
              left: ember.left,
              top: ember.top,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              boxShadow: '0 0 8px 1px rgba(52, 211, 153, 0.75)',
              '--ember-duration': ember.duration,
              '--ember-delay': ember.delay,
              '--ember-drift': ember.drift,
            }}
          />
        ))}
      </div>

      {/* Edge vignette to frame the obsidian atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 45%, transparent 32%, rgba(2, 5, 3, 0.78) 100%)',
        }}
      />
    </div>
  );
};

export default DoomBackground;
