import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Search, Flame, Laptop, Compass, Mail, Music, Palette, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CommandPaletteProps {
  onDownloadResume: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export default function CommandPalette({ onDownloadResume, audioEnabled, onToggleAudio }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const paletteRef = useRef<HTMLDivElement | null>(null);

  const themeColors = [
    { name: 'Pure Ink (Default)', color: '#000000' },
    { name: 'Warm Charcoal', color: '#1f1f1e' },
    { name: 'Deep Navy', color: '#102a43' },
    { name: 'Forest Moss', color: '#1b3622' },
  ];

  const handleSetTheme = (color: string) => {
    const event = new CustomEvent('theme-changed', { detail: { color } });
    window.dispatchEvent(event);
    setIsOpen(false);
  };

  const handleJumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const commands = [
    {
      id: 'sec-hero',
      title: 'Navigate to Hero / Home',
      category: 'Navigation',
      icon: Compass,
      action: () => handleJumpToSection('hero'),
    },
    {
      id: 'sec-about',
      title: 'Navigate to About Me',
      category: 'Navigation',
      icon: Compass,
      action: () => handleJumpToSection('about'),
    },
    {
      id: 'sec-skills',
      title: 'Navigate to Technology / Skills',
      category: 'Navigation',
      icon: Laptop,
      action: () => handleJumpToSection('skills'),
    },
    {
      id: 'sec-projects',
      title: 'Navigate to Projects Showcase',
      category: 'Navigation',
      icon: Flame,
      action: () => handleJumpToSection('projects'),
    },
    {
      id: 'action-resume',
      title: 'Download Creative PDF Resume',
      category: 'Utility',
      icon: Command,
      action: () => {
        onDownloadResume();
        setIsOpen(false);
      },
    },
    {
      id: 'action-audio',
      title: audioEnabled ? 'Mute Ambient Soundscape' : 'Unmute Ambient Soundscape',
      category: 'Utility',
      icon: Music,
      action: () => {
        onToggleAudio();
        setIsOpen(false);
      },
    },
    ...themeColors.map((theme) => ({
      id: `theme-${theme.color}`,
      title: `Set Theme Accent: ${theme.name}`,
      category: 'Theme Configuration',
      icon: Palette,
      action: () => handleSetTheme(theme.color),
    })),
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleNav = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[activeIndex]) {
          filteredCommands[activeIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleNav);
    return () => window.removeEventListener('keydown', handleNav);
  }, [isOpen, activeIndex, filteredCommands]);

  useEffect(() => {
    setActiveIndex(0);
  }, [search]);

  return (
    <>
      {/* Floating Badge prompting command bar in Notion Style */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2 rounded border-2 border-black bg-white shadow-notion-sm hover:translate-y-[-2px] hover:shadow-notion text-xs text-black transition-all cursor-pointer group active:scale-95"
      >
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
        </span>
        <Command className="w-3.5 h-3.5" />
        <span className="font-mono font-bold uppercase">CMD Menu</span>
        <kbd className="px-1.5 py-0.5 rounded border border-black/10 bg-neutral-100 font-mono text-[9px] font-bold">Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[99999] flex items-start justify-center pt-[15vh] px-4">
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-neutral-900/30 backdrop-blur-sm"
            />

            {/* Main Command Bar UI - White box with hard shadow */}
            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              ref={paletteRef}
              className="relative w-full max-w-xl overflow-hidden rounded border-2 border-black bg-white shadow-notion-lg flex flex-col max-h-[450px]"
            >
              {/* Search input header */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b-2 border-black bg-neutral-50">
                <Search className="w-4 h-4 text-black shrink-0" />
                <input
                  type="text"
                  placeholder="Type a command or search section..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-black placeholder-neutral-400 text-xs font-mono"
                  autoFocus
                />
                <kbd className="px-2 py-0.5 rounded border border-black/20 bg-white text-[9px] text-neutral-400 font-mono font-bold">ESC</kbd>
              </div>

              {/* Action list */}
              <div className="flex-1 overflow-y-auto p-2 space-y-0.5 bg-white">
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd, idx) => {
                    const Icon = cmd.icon;
                    const isSelected = idx === activeIndex;

                    return (
                      <button
                        key={cmd.id}
                        onClick={cmd.action}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-neutral-100 text-black border border-black/10'
                            : 'text-neutral-600 hover:text-black hover:bg-neutral-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-1.5 rounded border ${isSelected ? 'bg-black text-white border-black' : 'bg-neutral-50 text-neutral-400 border-black/10'}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-xs font-mono font-bold block">{cmd.title}</span>
                            <span className="text-[9px] font-mono text-neutral-400 font-bold uppercase tracking-wider block mt-0.5">{cmd.category}</span>
                          </div>
                        </div>

                        {isSelected && (
                          <span className="text-[9px] text-neutral-400 font-mono font-bold uppercase flex items-center gap-0.5">
                            Press <kbd className="px-1 py-0.5 rounded border border-black/20 bg-white text-[8px]">Enter</kbd>
                          </span>
                        )}
                      </button>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-neutral-400 text-xs font-mono font-bold">
                    No results match your query.
                  </div>
                )}
              </div>

              {/* Statusbar footer */}
              <div className="px-4 py-2 bg-neutral-50 border-t border-black/10 flex justify-between items-center text-[9px] font-mono text-neutral-400 font-bold uppercase tracking-wider">
                <span>Use ↑ ↓ to move, Enter to execute</span>
                <span className="flex items-center gap-1 text-black">
                  <Terminal className="w-3.5 h-3.5 text-black" /> Command Center
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
