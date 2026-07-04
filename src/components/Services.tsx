import { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Eye, FileVideo, GraduationCap, Brush, Layers, CheckCircle } from 'lucide-react';
import { playSynthSound } from './EasterEgg';
import { Service } from '../types';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const servicesData: Service[] = [
    {
      id: 'web-dev',
      title: 'Web Development',
      icon: 'code',
      description: 'Engineering fast, mobile-friendly full-stack single page web portals using the MERN architecture.',
      bullets: [
        'Single Page Applications (React / TypeScript)',
        'Server endpoints & RESTful API structures',
        'Secure transactional payment gateways (Razorpay)',
        'Durable database schemas (MongoDB / SQL)'
      ],
      bgGradient: 'from-cyan-glow/10 via-transparent to-transparent'
    },
    {
      id: 'ui-ux',
      title: 'UI/UX Design & Branding',
      icon: 'eye',
      description: 'Crafting responsive user flows and cohesive branding parameters to scale modern tech startups.',
      bullets: [
        'High-fidelity clickable Figma designs',
        'Corporate vector logos & typography systems',
        'Wireframing & user journey analysis',
        'Color theory & spacing guides'
      ],
      bgGradient: 'from-lime-glow/10 via-transparent to-transparent'
    },
    {
      id: 'video-render',
      title: 'Video Rendering & Animation',
      icon: 'video',
      description: 'Creating high-vibe promotional trailers, motion graphic sequences, and logo stingers.',
      bullets: [
        'Professional marketing video assembly',
        'Kinetic typography & transitions',
        '3D physics animations & audio syncs',
        'Social media advertisement vectors'
      ],
      bgGradient: 'from-purple-500/10 via-transparent to-transparent'
    },
    {
      id: 'edu-content',
      title: 'Educational Content',
      icon: 'edu',
      description: 'Publishing targeted competitive mock test syllabi and managing digital learning communities.',
      bullets: [
        'State-level Tripura General Knowledge datasets',
        'Interactive mock question catalog development',
        'Vibrant Telegram study-community setups',
        'Syllabus summarization & study guide design'
      ],
      bgGradient: 'from-yellow-500/10 via-transparent to-transparent'
    },
    {
      id: 'graphic-design',
      title: 'Graphic Design',
      icon: 'brush',
      description: 'Curating custom marketing materials, digital poster art, and physical custom label layouts.',
      bullets: [
        'High-contrast promotional banners',
        'Product label mockups (e.g. customized bottles)',
        'Digital vector illustrators & cards',
        'Print-ready high DPI catalog formats'
      ],
      bgGradient: 'from-pink-500/10 via-transparent to-transparent'
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'code': return <Code className="w-6 h-6 text-cyan-glow" />;
      case 'eye': return <Layers className="w-6 h-6 text-lime-glow" />;
      case 'video': return <FileVideo className="w-6 h-6 text-purple-400" />;
      case 'edu': return <GraduationCap className="w-6 h-6 text-yellow-400" />;
      case 'brush': return <Brush className="w-6 h-6 text-pink-400" />;
      default: return <Code className="w-6 h-6 text-cyan-glow" />;
    }
  };

  return (
    <section id="services" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-charcoal-gray/30 overflow-hidden">
      
      {/* Background glowing particles or blobs */}
      <div className="absolute top-[20%] left-[5%] w-[450px] h-[450px] bg-cyan-glow/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] bg-lime-glow/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-lime-glow uppercase tracking-widest block mb-2 font-bold">
            04 // Core Services
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase font-sans">
            What I Do
          </h2>
          <div className="w-16 h-1 bg-lime-glow mx-auto mt-4 rounded-full shadow-[0_0_8px_#00ff99]" />
        </div>

        {/* Bento Grid Services cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((srv, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={srv.id}
                onMouseEnter={() => {
                  setHoveredIndex(index);
                  playSynthSound('hover');
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative rounded-2xl glass-card p-6 flex flex-col justify-between border transition-all duration-300 bg-gradient-to-br ${srv.bgGradient} ${
                  isHovered
                    ? 'border-cyan-glow/40 shadow-[0_0_20px_rgba(0,212,255,0.08)] scale-102'
                    : 'border-white/5'
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyber-dark/80 border border-white/10 flex items-center justify-center mb-6 shadow-md shadow-cyber-dark/30">
                    {getIcon(srv.icon)}
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-wide uppercase font-mono mb-3">
                    {srv.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light mb-6">
                    {srv.description}
                  </p>
                </div>

                {/* Smooth bullet expand list on hover using motion */}
                <div className="overflow-hidden transition-all duration-500 ease-out">
                  <div className={`space-y-2 mt-4 pt-4 border-t border-white/5 transition-all duration-500 ${
                    isHovered ? 'opacity-100 max-h-[250px]' : 'opacity-40 max-h-[30px]'
                  }`}>
                    <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1.5">
                      Deliverables included:
                    </p>
                    {srv.bullets.map((bull, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle className="w-3.5 h-3.5 text-lime-glow flex-shrink-0 mt-0.5" />
                        <span className="font-light">{bull}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
