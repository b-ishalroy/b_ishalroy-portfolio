import React, { useMemo, useState, useEffect } from 'react';

interface SkillLogo {
  name: string;
  renderLogo: () => React.ReactNode;
}

const SKILL_LIST: SkillLogo[] = [
  {
    name: 'React',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="currentColor" strokeWidth="2.5" transform="rotate(0 50 50)" />
        <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="currentColor" strokeWidth="2.5" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="currentColor" strokeWidth="2.5" transform="rotate(120 50 50)" />
        <circle cx="50" cy="50" r="6" fill="currentColor" />
      </svg>
    )
  },
  {
    name: 'Node.js',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M50 15 L80 32.5 L80 67.5 L50 85 L20 67.5 L20 32.5 Z" />
        <path d="M50 15 L50 85" />
        <path d="M20 32.5 L50 50 L80 32.5" />
      </svg>
    )
  },
  {
    name: 'Express.js',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="15" y="25" width="70" height="50" rx="8" />
        <text x="50" y="56" fontSize="18" fontFamily="monospace" fontWeight="bold" textAnchor="middle" fill="currentColor" stroke="none">ex</text>
      </svg>
    )
  },
  {
    name: 'MongoDB',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M50 10 C65 30 70 55 50 85 C30 55 35 30 50 10 Z" />
        <path d="M50 10 L50 85" />
      </svg>
    )
  },
  {
    name: 'Responsive',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="15" y="20" width="70" height="45" rx="4" />
        <line x1="35" y1="65" x2="65" y2="65" />
        <line x1="50" y1="65" x2="50" y2="75" />
        <line x1="40" y1="75" x2="60" y2="75" />
        <rect x="62" y="38" width="18" height="32" rx="2" fill="white" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    name: 'JavaScript',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="15" y="15" width="70" height="70" rx="6" />
        <text x="50" y="62" fontSize="26" fontFamily="monospace" fontWeight="bold" textAnchor="middle" fill="currentColor" stroke="none">JS</text>
      </svg>
    )
  },
  {
    name: 'Python',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M50 15 C35 15 35 25 35 32 L50 32 L50 38 L30 38 C20 38 20 50 20 55 C20 62 28 62 35 62 L35 55 L50 55 C60 55 60 45 60 38 L60 32 C60 20 50 15 50 15 Z" />
        <path d="M50 85 C65 85 65 75 65 68 L50 68 L50 62 L70 62 C80 62 80 50 80 45 C80 38 72 38 65 38 L65 45 L50 45 C40 45 40 55 40 62 L40 68 C40 80 50 85 50 85 Z" />
      </svg>
    )
  },
  {
    name: 'HTML',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 15 L80 15 L73 75 L50 85 L27 75 Z" />
        <text x="50" y="54" fontSize="22" fontFamily="monospace" fontWeight="bold" textAnchor="middle" fill="currentColor" stroke="none">&lt;/&gt;</text>
      </svg>
    )
  },
  {
    name: 'CSS',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 15 L80 15 L73 75 L50 85 L27 75 Z" />
        <text x="50" y="54" fontSize="18" fontFamily="monospace" fontWeight="bold" textAnchor="middle" fill="currentColor" stroke="none">CSS</text>
      </svg>
    )
  },
  {
    name: 'Razorpay',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M60 15 L25 50 L48 50 L35 85 L75 42 L50 42 Z" fill="none" stroke="currentColor" />
      </svg>
    )
  },
  {
    name: 'Mailgun',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M15 25 L85 25 L50 55 Z" />
        <rect x="15" y="25" width="70" height="50" rx="4" />
      </svg>
    )
  },
  {
    name: 'Git/GitHub',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M40 25 L40 75" />
        <circle cx="40" cy="30" r="6" fill="currentColor" />
        <circle cx="40" cy="70" r="6" fill="currentColor" />
        <path d="M40 50 Q60 50 60 70" />
        <circle cx="60" cy="70" r="6" fill="currentColor" />
      </svg>
    )
  },
  {
    name: 'Vercel',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path d="M50 15 L90 80 L10 80 Z" fill="currentColor" />
      </svg>
    )
  }
];

export default function SkillRain() {
  const [themeColor, setThemeColor] = useState('#000000');

  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      setThemeColor(e.detail.color === '#00f0ff' ? '#000000' : e.detail.color);
    };
    window.addEventListener('theme-changed' as any, handleThemeChange);
    return () => window.removeEventListener('theme-changed' as any, handleThemeChange);
  }, []);

  const rainItems = useMemo(() => {
    const items = [];
    // 28 falling skills watermarks to span elegantly
    const count = 28;
    for (let i = 0; i < count; i++) {
      const skill = SKILL_LIST[i % SKILL_LIST.length];
      const left = (i * (100 / count)) + (Math.random() * 2 - 1); // evenly distributed with minor jitter
      const delay = Math.random() * -45; // pre-staggered start negative delay so they are already raining on mount
      const duration = 25 + Math.random() * 15; // slow graceful fall speeds (25s - 40s)
      const scale = 0.5 + Math.random() * 0.4; // variable sizes
      const opacity = 0.08 + Math.random() * 0.07; // increased opacity ranging from 0.08 up to 0.15 (8% to 15%) for clear visibility
      const rotationSpeed = (Math.random() - 0.5) * 30; // slow rotation over time

      items.push({
        id: i,
        skill,
        left,
        delay,
        duration,
        scale,
        opacity,
        rotationSpeed
      });
    }
    return items;
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-[1]">
      <style>{`
        @keyframes skillRainFall {
          0% {
            transform: translateY(-120px) rotate(0deg);
          }
          100% {
            transform: translateY(115vh) rotate(360deg);
          }
        }
        .skill-rain-container {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        .skill-rain-item {
          position: absolute;
          top: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          animation-name: skillRainFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>

      <div className="skill-rain-container">
        {rainItems.map((item) => (
          <div
            key={item.id}
            className="skill-rain-item"
            style={{
              left: `${item.left}%`,
              animationDelay: `${item.delay}s`,
              animationDuration: `${item.duration}s`,
              opacity: item.opacity,
              width: `${60 * item.scale}px`,
              height: `${60 * item.scale}px`,
              color: themeColor,
            }}
          >
            <div 
              style={{
                width: '100%',
                height: '100%',
                transform: `scale(${item.scale})`,
              }}
            >
              {item.skill.renderLogo()}
            </div>
            <span className="text-[7px] font-mono font-bold tracking-wider mt-1 select-none pointer-events-none uppercase">
              {item.skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
