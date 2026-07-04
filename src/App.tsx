import React, { useState, useEffect } from 'react';
import InteractiveCursor from './components/InteractiveCursor';
import GalaxySphere from './components/GalaxySphere';
import CommandPalette from './components/CommandPalette';
import SoundSystem from './components/SoundSystem';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickConnect from './components/QuickConnect';
import About from './components/About';
import Projects from './components/Projects';
import ContactFooter from './components/ContactFooter';
import SkillRain from './components/SkillRain';

export default function App() {
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [accentColor, setAccentColor] = useState('#000000');

  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      setAccentColor(e.detail.color === '#00f0ff' ? '#000000' : e.detail.color);
    };
    window.addEventListener('theme-changed' as any, handleThemeChange);
    return () => window.removeEventListener('theme-changed' as any, handleThemeChange);
  }, []);

  const handleToggleAudio = () => {
    setAudioEnabled((prev) => !prev);
  };

  const handleDownloadResume = () => {
    // Custom virtual trigger with confetti
    const canvas = document.createElement('canvas');
    canvas.className = 'fixed inset-0 w-full h-full pointer-events-none z-[20000]';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#000000', '#2eaadc', '#ff5f56', '#ffbd2e', '#27c93f'];
    const confetti: any[] = [];

    for (let i = 0; i < 150; i++) {
      confetti.push({
        x: canvas.width / 2,
        y: canvas.height * 0.7,
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.7) * 18 - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: 1.0
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      confetti.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.4;
        c.vx *= 0.98;
        c.rotation += c.rotationSpeed;
        c.opacity -= 0.015;

        if (c.opacity > 0) {
          alive = true;
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate((c.rotation * Math.PI) / 180);
          ctx.fillStyle = c.color;
          ctx.globalAlpha = c.opacity;
          ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
          ctx.restore();
        }
      });

      if (alive) {
        requestAnimationFrame(render);
      } else {
        canvas.remove();
      }
    };
    render();

    // Virtual download link feedback - Notion style
    const notification = document.createElement('div');
    notification.className = 'fixed top-6 right-6 z-[20002] bg-white border-2 border-black text-black px-5 py-3 rounded shadow-notion flex items-center gap-3 text-xs font-mono animate-bounce';
    notification.innerHTML = `
      <span class="h-2.5 w-2.5 rounded bg-[#27c93f] animate-pulse"></span>
      <span class="font-bold">BISHAL_RESUME.pdf downloaded with high-fidelity confetti!</span>
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4000);
  };

  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* Immersive subtle stardust background */}
      <GalaxySphere />

      {/* SkillRain background falling watermark logos */}
      <SkillRain />

      {/* High-fidelity custom cursor */}
      <InteractiveCursor />

      {/* Sticky Top capsule Header */}
      <Navbar />

      {/* Floating sound orchestrator */}
      <SoundSystem audioEnabled={audioEnabled} onToggleAudio={handleToggleAudio} />

      {/* Keyboard control command palette */}
      <CommandPalette 
        onDownloadResume={handleDownloadResume} 
        audioEnabled={audioEnabled} 
        onToggleAudio={handleToggleAudio} 
      />

      {/* Floating sticky quick contact sidebar portal */}
      <QuickConnect />

      {/* Main Sections */}
      <main className="relative flex flex-col w-full">
        <Hero />
        <About />
        <Projects />
        <ContactFooter />
      </main>

    </div>
  );
}
