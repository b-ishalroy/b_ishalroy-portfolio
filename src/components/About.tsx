import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function About() {
  const [accentColor, setAccentColor] = useState('#000000');

  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      setAccentColor(e.detail.color === '#00f0ff' ? '#000000' : e.detail.color);
    };
    window.addEventListener('theme-changed' as any, handleThemeChange);
    return () => window.removeEventListener('theme-changed' as any, handleThemeChange);
  }, []);

  return (
    <section
      id="about"
      className="relative py-32 px-6 sm:px-8 bg-white border-t border-black/5"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-start text-left mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] block mb-3 text-neutral-400 font-bold">
              01 / Origins & Milestones
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-black uppercase">
              Inside The Matrix
            </h2>
            <div className="h-1.5 w-16 mt-4 bg-black" />
          </div>
        </ScrollReveal>

        {/* Centered card layout */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="w-full cursor-default">
            <div className="relative w-full rounded border-2 border-black bg-white shadow-notion p-8 sm:p-10 text-left flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-6">
                  <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase">Profile Module // About</span>
                  <Sparkles className="w-4 h-4 text-black" />
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-black tracking-tight">
                    Full-Stack Developer & Software Engineer
                  </h3>

                  <p className="text-xs font-mono border-l-2 border-black pl-3 py-1 text-neutral-600 leading-relaxed italic">
                    "Available for high-end web applications, interactive products, and collaborative ventures."
                  </p>

                  <div className="space-y-4">
                    <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                      Dedicated and self-motivated computer science student with a strong foundation in full-stack
                      development, software engineering, and React development. Seeking opportunities to leverage my
                      skills in HTML, CSS, React, Python, JavaScript, Node.js, MongoDB, and Git to contribute to
                      innovative projects and advance my career as a proficient programmer.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
