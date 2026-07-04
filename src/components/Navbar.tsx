import React, { useState, useEffect } from 'react';
import { Menu, X, Command, Flame, Layers, Mail, Compass, HelpCircle } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [accentColor, setAccentColor] = useState('#000000'); // black default

  const menuItems = [
    { name: 'Home', href: '#hero', icon: Compass },
    { name: 'About', href: '#about', icon: HelpCircle },
    { name: 'Skills', href: '#skills', icon: Layers },
    { name: 'Projects', href: '#projects', icon: Flame },
  ];

  useEffect(() => {
    // Listen for theme colors dynamically
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      setAccentColor(e.detail.color === '#00f0ff' ? '#000000' : e.detail.color);
    };
    window.addEventListener('theme-changed' as any, handleThemeChange);

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'skills', 'projects'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('theme-changed' as any, handleThemeChange);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-white/95 backdrop-blur-md border-b border-black/10 shadow-sm'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <div className="relative w-8 h-8 rounded bg-white border border-black flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-notion-sm">
                <span className="font-display font-black text-sm text-black">B</span>
              </div>
              <span className="font-display font-bold text-xs tracking-wider text-black uppercase">
                Bishal Roy
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1 px-2 py-1 rounded bg-neutral-100 border border-black/10">
              {menuItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`px-3.5 py-1 rounded text-xs font-mono font-medium uppercase tracking-wider transition-all duration-200 relative ${
                      isActive
                        ? 'text-black bg-white shadow-notion-sm'
                        : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                  </a>
                );
              })}
            </div>

            {/* Premium CTA Button with black shadow type */}
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, '#projects')}
              className="relative px-5 py-2 overflow-hidden rounded border border-black text-xs font-mono uppercase tracking-widest font-bold bg-white text-black shadow-notion-sm hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-notion transition-all active:translate-x-[1px] active:translate-y-[1px] active:shadow-notion-sm"
            >
              <span>View Projects</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black hover:text-neutral-700 focus:outline-none p-1.5 rounded border border-black bg-white shadow-notion-sm transition-all active:scale-95"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-black bg-white transition-all shadow-notion-static">
          <div className="px-6 pt-3 pb-8 space-y-1">
            {menuItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              const IconComp = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`flex items-center gap-3 px-4 py-3 rounded text-xs font-mono uppercase tracking-wide transition-all ${
                    isActive
                      ? 'bg-neutral-100 text-black border border-black shadow-notion-sm font-bold'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-black'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5 text-black" />
                  {item.name}
                </a>
              );
            })}
            <div className="pt-4">
              <a
                href="#projects"
                onClick={(e) => handleNavClick(e, '#projects')}
                className="w-full flex items-center justify-center py-3 text-center text-xs font-mono font-bold uppercase tracking-widest rounded border border-black bg-white text-black shadow-notion"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
