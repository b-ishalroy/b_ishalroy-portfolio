import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Github, ArrowUpRight, Flame, Layers, Award, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { triggerClickSound, triggerHoverSound } from '../utils/soundHelper';

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techTags: string[];
  liveLink: string;
  githubLink: string;
  previewType: 'weather' | 'momentwater' | 'alphamagic' | 'bubbles' | 'examhub' | 'telegram';
  isUpcoming?: boolean;
}

export default function Projects() {
  const [accentColor, setAccentColor] = useState('#000000');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      setAccentColor(e.detail.color === '#00f0ff' ? '#000000' : e.detail.color);
    };
    window.addEventListener('theme-changed' as any, handleThemeChange);
    return () => window.removeEventListener('theme-changed' as any, handleThemeChange);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.75;
      sliderRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const projects: ProjectItem[] = [
    {
      id: 'live-weather',
      title: 'Live Weather Application',
      description: 'Real-time weather data application with a responsive interface across devices.',
      longDescription: 'A highly responsive weather tracker designed with clean micro-layouts. Aggregates live meteorological data using modern endpoints with robust fallback states.',
      techTags: ['React', 'Tailwind CSS', 'OpenWeather API', 'Vite'],
      liveLink: 'https://github.com/b-ishalroy/Live-Weather-for-all-Location',
      githubLink: 'https://github.com/b-ishalroy/Live-Weather-for-all-Location',
      previewType: 'weather'
    },
    {
      id: 'moment-water',
      title: 'Moment Water',
      description: 'Premium customized water bottle studio. Designed and developed as a freelance project to win new clients.',
      longDescription: 'Self-initiated premium promotional landing page showcasing custom studio drinkware. Built with advanced interaction loops, optimized layout transitions, and fluid grid patterns.',
      techTags: ['React', 'Vercel', 'Tailwind', 'Framing'],
      liveLink: 'https://moment-water.vercel.app',
      githubLink: '#',
      previewType: 'momentwater'
    },
    {
      id: 'alphamagic',
      title: 'AlphaMagic',
      description: 'Browser-based tool for real-time text styling, transformation, and custom typography manipulation.',
      longDescription: 'High-speed browser sandbox for design engineers to customize text structures, apply instant matrix conversions, and export custom CSS inline styling on the fly.',
      techTags: ['React', 'CSS Modules', 'Tailwind', 'Vite'],
      liveLink: 'https://github.com/b-ishalroy/Alphamagic',
      githubLink: 'https://github.com/b-ishalroy/Alphamagic',
      previewType: 'alphamagic'
    },
    {
      id: 'bubbles-game',
      title: 'Bubbles Game Project',
      description: 'Interactive browser-based dynamic bubbles-popping game with active scoring mechanics.',
      longDescription: 'A classic high-end web game featuring responsive collision checking, active pop triggers, and score ledger dynamics built for crisp desktop and mobile interaction.',
      techTags: ['HTML5 Canvas', 'CSS3', 'JavaScript', 'Responsive'],
      liveLink: 'https://github.com/b-ishalroy/Bubbles-Game',
      githubLink: 'https://github.com/b-ishalroy/Bubbles-Game',
      previewType: 'bubbles'
    },
    {
      id: 'tripura-exam-hub',
      title: 'Tripura Exam Hub',
      description: 'State-level subscription mock examination system supporting local state competitive examinees.',
      longDescription: 'High-traffic subscription web portal facilitating mock test runners with active counters, scoring ledgers, and secure payment integrations.',
      techTags: ['React.js', 'Node.js', 'Express', 'Mongoose', 'Razorpay'],
      liveLink: '#',
      githubLink: '#',
      previewType: 'examhub',
      isUpcoming: true
    },
    {
      id: 'telegram-cloud-space',
      title: 'Telegram Cloud Space',
      description: 'Unlimited file storage gateway converting message streams into secure visual browser directories.',
      longDescription: 'High-concept client integration that mounts Telegram API attachments into categorized folders. Includes end-to-end media players and instant document search.',
      techTags: ['TypeScript', 'Node.js', 'Telegram API', 'Redis', 'Docker'],
      liveLink: '#',
      githubLink: '#',
      previewType: 'telegram',
      isUpcoming: true
    }
  ];

  const activeProjects = projects.filter(p => !p.isUpcoming);
  const upcomingProjects = projects.filter(p => p.isUpcoming);

  return (
    <section
      id="projects"
      className="relative py-32 px-6 sm:px-8 bg-white border-t border-black/5 overflow-hidden animate-fade-in"
    >
      <div className="absolute inset-0 premium-grid opacity-[0.25] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-20">
        
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-start text-left mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] block mb-3 text-neutral-400 font-bold">
              02 / Premium Showcase
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-black uppercase">
              Aesthetic Creations
            </h2>
            <div className="h-1.5 w-16 mt-4 bg-black" />
          </div>
        </ScrollReveal>

        {/* Horizontal Slider Controls, Helper Text and List */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="flex justify-between items-center mb-6 max-w-6xl mx-auto">
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-black animate-pulse" /> Slide horizontally or use controls
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  scroll('left');
                  triggerClickSound();
                }}
                onMouseEnter={triggerHoverSound}
                className="p-2 rounded border border-black hover:bg-neutral-100 transition-colors bg-white shadow-notion-sm active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                aria-label="Scroll left"
              >
                <ArrowLeft className="w-4 h-4 text-black" />
              </button>
              <button
                onClick={() => {
                  scroll('right');
                  triggerClickSound();
                }}
                onMouseEnter={triggerHoverSound}
                className="p-2 rounded border border-black hover:bg-neutral-100 transition-colors bg-white shadow-notion-sm active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                aria-label="Scroll right"
              >
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </div>
          </div>

          {/* Horizontal Slider Layout */}
          <div className="relative max-w-6xl mx-auto mb-24">
            <div
              ref={sliderRef}
              className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {activeProjects.map((project) => {
                const isHovered = hoveredId === project.id;

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => {
                      setHoveredId(project.id);
                      triggerHoverSound();
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    className="relative flex-shrink-0 w-[290px] sm:w-[360px] aspect-[4/5] sm:aspect-[3/4] cursor-default flex flex-col justify-between snap-start"
                  >
                    {/* Main Notion Card */}
                    <div 
                      className={`w-full h-full rounded border-2 border-black bg-white relative flex flex-col justify-between p-6 transition-all duration-200 ${
                        isHovered ? 'translate-x-[-2px] translate-y-[-2px] shadow-notion' : 'shadow-notion-static'
                      }`}
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between border-b border-black/10 pb-3">
                        <span className="text-[9px] font-mono tracking-widest text-neutral-400 font-bold uppercase">System Block // {project.id}</span>
                        <Sparkles className="w-3.5 h-3.5 text-black animate-pulse" />
                      </div>

                      {/* Visual Preview Deck in Notion Style */}
                      <div className="flex-1 my-4 rounded border border-black/10 bg-neutral-50 flex items-center justify-center p-4 relative overflow-hidden">
                        <div className="absolute inset-0 premium-grid opacity-[0.2]" />
                        
                        {project.previewType === 'weather' && (
                          <div className="w-full h-full flex flex-col justify-between text-left font-mono text-[9px] relative z-10 text-neutral-600">
                            <div className="flex items-center justify-between text-black font-bold border-b border-black/10 pb-1">
                              <span>METEO_NODE_v1.0</span>
                              <span className="bg-sky-100 text-sky-800 px-1 rounded text-[7px] border border-sky-300">LIVE</span>
                            </div>
                            <div className="my-auto space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-black">Agartala, IN</span>
                                <span className="text-xs font-bold text-black">28°C</span>
                              </div>
                              <div className="flex items-center justify-between text-[8px] bg-white border border-black/10 p-1.5 rounded shadow-notion-sm">
                                <span>Cloud Cover: 12%</span>
                                <span className="text-sky-500 font-bold">Rain Forecast</span>
                              </div>
                            </div>
                            <span className="text-[7px] text-neutral-400 text-right uppercase">#realtime_weather_api</span>
                          </div>
                        )}

                        {project.previewType === 'momentwater' && (
                          <div className="w-full h-full flex flex-col justify-between text-left font-mono text-[9px] relative z-10 text-neutral-600">
                            <div className="flex items-center justify-between text-black font-bold border-b border-black/10 pb-1">
                              <span>MOMENT_WATER_STUDIO</span>
                              <span className="bg-emerald-100 text-emerald-800 px-1 rounded text-[7px] border border-emerald-300">ONLINE</span>
                            </div>
                            <div className="my-auto flex flex-col items-center py-2">
                              <div className="w-8 h-16 rounded-lg border-2 border-black bg-white shadow-notion-sm flex flex-col justify-between p-1 items-center relative overflow-hidden">
                                <div className="w-full h-4 bg-sky-100 border-b border-black text-[6px] text-center font-bold">CAP</div>
                                <div className="text-[6px] font-bold text-center">H₂O</div>
                                <div className="w-full h-5 bg-sky-200/50" />
                              </div>
                              <span className="text-[7px] text-neutral-400 mt-1 uppercase">Premium Bottle Studio</span>
                            </div>
                            <span className="text-[7px] text-neutral-400 text-right uppercase">#freelance_branding</span>
                          </div>
                        )}

                        {project.previewType === 'alphamagic' && (
                          <div className="w-full h-full flex flex-col justify-between text-left font-mono text-[9px] relative z-10 text-neutral-600">
                            <div className="flex items-center justify-between text-black font-bold border-b border-black/10 pb-1">
                              <span>ALPHAMAGIC_SYSTEM</span>
                              <span className="bg-amber-100 text-amber-800 px-1 rounded text-[7px] border border-amber-300">ACTIVE</span>
                            </div>
                            <div className="my-auto space-y-1 text-center font-mono w-full">
                              <div className="text-xs font-bold text-black border border-dashed border-black/30 p-1 bg-white uppercase tracking-widest hover:scale-105 transition-transform duration-200">
                                A l p h a
                              </div>
                              <div className="text-[7px] text-neutral-400">
                                Transform: Uppercase • Matrix-Mode
                              </div>
                            </div>
                            <span className="text-[7px] text-neutral-400 text-right uppercase">#text_transformation_tool</span>
                          </div>
                        )}

                        {project.previewType === 'bubbles' && (
                          <div className="w-full h-full flex flex-col justify-between text-left font-mono text-[9px] relative z-10 text-neutral-600">
                            <div className="flex items-center justify-between text-black font-bold border-b border-black/10 pb-1">
                              <span>BUBBLES_GAME_v1.0</span>
                              <span className="bg-fuchsia-100 text-fuchsia-800 px-1 rounded text-[7px] border border-fuchsia-300">LIVE</span>
                            </div>
                            <div className="my-auto flex justify-center gap-1.5 py-2">
                              <div className="w-5 h-5 rounded-full border border-black bg-fuchsia-200/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                              <div className="w-7 h-7 rounded-full border border-black bg-pink-200/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                              <div className="w-4 h-4 rounded-full border border-black bg-purple-200/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                            <span className="text-[7px] text-neutral-400 text-right uppercase">#html5_canvas_game</span>
                          </div>
                        )}
                      </div>

                      {/* Project Details */}
                      <div className="text-left">
                        <h3 className="text-base font-display font-black text-black tracking-tight uppercase mb-1.5">
                          {project.title}
                        </h3>
                        <p className="text-xs text-neutral-600 leading-relaxed font-normal mb-3 min-h-[48px]">
                          {project.description}
                        </p>

                        {/* Tech Tags */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {project.techTags.slice(0, 3).map((tag) => (
                            <span 
                              key={tag}
                              className="text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-neutral-100 border border-black/10 text-neutral-700 shadow-notion-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions footer */}
                      <div className="flex items-center justify-between border-t border-black/10 pt-3">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={triggerClickSound}
                          onMouseEnter={triggerHoverSound}
                          className="text-neutral-500 hover:text-black transition-colors cursor-pointer"
                          title="View Codebase"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={triggerClickSound}
                          onMouseEnter={triggerHoverSound}
                          className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-widest text-black hover:underline cursor-pointer group"
                        >
                          <span>Venture Portal</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>

                    </div>
                  </div>
                );
              })}

              {/* GitHub Profile Callout Card */}
              <div 
                className="relative flex-shrink-0 w-[290px] sm:w-[360px] aspect-[4/5] sm:aspect-[3/4] cursor-default flex flex-col justify-between snap-start"
                onMouseEnter={triggerHoverSound}
              >
                <div className="w-full h-full rounded border-2 border-black bg-neutral-950 text-white relative flex flex-col justify-between p-6 shadow-notion-static hover:shadow-notion hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200 group">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="text-[9px] font-mono tracking-widest text-neutral-400 font-bold uppercase">Open Source Repository</span>
                    <Github className="w-4 h-4 text-white animate-pulse" />
                  </div>
                  
                  <div className="my-auto text-left">
                    <h3 className="text-lg font-display font-black tracking-tight uppercase mb-3 text-white">
                      Explore My Full Code Spectrum
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                      Check out all my other custom scripts, interactive mini-apps, templates, and active code sandboxes hosted directly on GitHub.
                    </p>
                  </div>

                  <div className="border-t border-white/15 pt-4">
                    <a
                      href="https://github.com/b-ishalroy"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={triggerClickSound}
                      onMouseEnter={triggerHoverSound}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded border border-white bg-white text-black text-xs font-mono font-bold uppercase tracking-widest hover:bg-neutral-100 transition-colors shadow-notion-sm active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                    >
                      <span>More on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </ScrollReveal>

        {/* Upcoming Launches Section header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-start text-left pt-12 mb-12 border-t border-dashed border-black/20">
            <span className="font-mono text-xs uppercase tracking-[0.2em] block mb-2 text-neutral-400 font-bold">
              03 / Future Operations
            </span>
            <h3 className="text-2xl font-display font-black tracking-tight text-neutral-500 uppercase">
              Upcoming Launches
            </h3>
          </div>
        </ScrollReveal>

        {/* 2-Column Blueprint Grid for Upcoming Projects */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {upcomingProjects.map((project) => {
            const isHovered = hoveredId === project.id;

            return (
              <div
                key={project.id}
                onMouseEnter={() => {
                  setHoveredId(project.id);
                  triggerHoverSound();
                }}
                onMouseLeave={() => setHoveredId(null)}
                className="relative w-full aspect-[16/11] cursor-default flex flex-col justify-between"
              >
                {/* Main Blueprint Card with Dashed Borders */}
                <div 
                  className={`w-full h-full rounded border-2 border-dashed border-black/30 bg-neutral-50/50 relative flex flex-col justify-between p-6 transition-all duration-200 ${
                    isHovered ? 'border-solid border-black bg-white shadow-notion' : ''
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-black/10 pb-3">
                    <span className="text-[9px] font-mono tracking-widest text-neutral-400 font-bold uppercase">Schematic Frame // {project.id}</span>
                    <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-black text-white font-bold uppercase tracking-wider">In Dev</span>
                  </div>

                  {/* Visual Preview Deck in Notion Style */}
                  <div className="flex-1 my-3.5 rounded border border-dashed border-black/10 bg-neutral-100/50 flex items-center justify-center p-3 relative overflow-hidden">
                    <div className="absolute inset-0 premium-grid opacity-[0.1]" />
                    
                    {project.previewType === 'examhub' && (
                      <div className="w-full h-full flex flex-col justify-between text-left font-mono text-[9px] relative z-10 text-neutral-600">
                        <div className="flex items-center justify-between text-neutral-500 font-bold border-b border-black/10 pb-1">
                          <span>TRIPURA EXAM HUB</span>
                          <span className="bg-neutral-200 text-black px-1 rounded text-[7px] border border-black/20">BLUEPRINT</span>
                        </div>
                        <div className="my-auto space-y-1 text-center opacity-70">
                          <div className="text-[10px] font-bold text-black tracking-wider">MOCK TESTING SYSTEM</div>
                          <div className="w-32 mx-auto bg-neutral-200 h-1.5 rounded overflow-hidden border border-black/10">
                            <div className="bg-black h-full w-4/5 animate-pulse" />
                          </div>
                          <span className="text-[7px] text-neutral-400 uppercase">Preparation Infrastructure</span>
                        </div>
                        <span className="text-[7px] text-neutral-400 text-right uppercase">#state_mock_exams</span>
                      </div>
                    )}

                    {project.previewType === 'telegram' && (
                      <div className="w-full h-full flex flex-col justify-between text-left font-mono text-[9px] relative z-10 text-neutral-600">
                        <div className="flex items-center justify-between text-neutral-500 font-bold border-b border-black/10 pb-1">
                          <span>TG_CLOUD_SPACE</span>
                          <span className="bg-neutral-200 text-black px-1 rounded text-[7px] border border-black/20">SCHEMATIC</span>
                        </div>
                        <div className="my-auto space-y-1.5 text-center opacity-70">
                          <div className="text-[10px] font-bold text-black tracking-wider">CLOUD SPACE STORAGE</div>
                          <div className="border border-dashed border-black/20 p-1 rounded bg-white text-[7px] text-left max-w-[160px] mx-auto truncate">
                            <span>Folder: /TG_Media_Buffer/</span>
                          </div>
                        </div>
                        <span className="text-[7px] text-neutral-400 text-right uppercase">#cloud_space_storage</span>
                      </div>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="text-left">
                    <h3 className="text-sm font-display font-black text-black tracking-tight uppercase mb-1">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-neutral-500 leading-relaxed font-normal min-h-[32px]">
                      {project.description}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
