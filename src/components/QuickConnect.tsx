import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Github, 
  Linkedin, 
  Instagram, 
  Codepen, 
  Sparkles, 
  Compass,
  ArrowUpRight,
  MessageCircle
} from 'lucide-react';

export default function QuickConnect() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Sticky Trigger Icon on the Right Side (Always present during scrolling) */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-[999] flex flex-col items-center">
        <motion.button
          id="quick-connect-sticky-btn"
          onClick={() => setIsOpen(!isOpen)}
          animate={!isOpen ? {
            y: [0, -16, 0, -6, 0, 0]
          } : {
            y: 0
          }}
          transition={!isOpen ? {
            duration: 2.2,
            repeat: Infinity,
            repeatDelay: 1,
            ease: "easeInOut"
          } : {
            duration: 0.2
          }}
          whileHover={{ scale: 1.1, x: -2 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-12 h-12 rounded-full border-2 border-black bg-white flex items-center justify-center shadow-notion hover:shadow-notion-lg text-black transition-all cursor-pointer group"
          title="Connect Channels"
        >
          {/* Pulsing indicator */}
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black/10 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-black"></span>
          </span>

          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div
                key="compass"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <Compass className="w-5 h-5 text-black group-hover:rotate-45 transition-transform duration-300" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Text Tooltip pointing left on Hover */}
          <span className="absolute right-14 bg-black text-white text-[10px] font-mono py-1 px-2.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-notion-sm border border-black uppercase tracking-wider">
            Follow Me
          </span>
        </motion.button>
      </div>

      {/* Floating Connect Card Pop-Up (Coming from the right side) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop wrapper for clicking outside to close */}
            <div 
              className="fixed inset-0 z-[990] bg-black/5 backdrop-blur-[1px]"
              onClick={() => setIsOpen(false)}
            />

            {/* Main Interactive Card */}
            <motion.div
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="fixed right-18 top-1/2 -translate-y-1/2 z-[995] w-[310px] max-w-[calc(100vw-80px)] rounded border-2 border-black bg-white p-6 shadow-notion-lg font-mono text-black"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider">CHANNELS_ONLINE</span>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-neutral-100 border border-transparent hover:border-black/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Social Follow Channels */}
              <div className="space-y-2.5">
                <div className="text-[10px] text-neutral-400 uppercase font-bold text-left mb-1">Direct Contact & Socials:</div>
                
                <a 
                  href="https://wa.me/6033501757?text=Hi%20Bishal,%20I'm%20interested%20in%20your%20services!" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full flex items-center justify-between p-3 rounded border border-emerald-500 bg-emerald-50/70 hover:bg-emerald-50 shadow-notion-sm hover:translate-y-[-1.5px] active:translate-y-[1px] transition-all duration-150 text-emerald-950 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-white border border-emerald-500/20">
                      <MessageCircle className="w-4 h-4 text-emerald-500 animate-pulse" />
                    </div>
                    <span className="text-xs font-bold text-emerald-800">WhatsApp Chat</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                    <span>Instant</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </a>

                <a 
                  href="https://github.com/b-ishalroy" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full flex items-center justify-between p-3 rounded border border-black bg-white hover:bg-neutral-50 shadow-notion-sm hover:translate-y-[-1.5px] active:translate-y-[1px] transition-all duration-150 text-black group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-neutral-100 border border-black/10">
                      <Github className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold">GitHub</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-500 font-bold">
                    <span>@b-ishalroy</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </a>

                <a 
                  href="https://www.linkedin.com/in/bisharoy2002/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full flex items-center justify-between p-3 rounded border border-black bg-white hover:bg-neutral-50 shadow-notion-sm hover:translate-y-[-1.5px] active:translate-y-[1px] transition-all duration-150 text-black group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-blue-50 border border-black/10">
                      <Linkedin className="w-4 h-4 text-blue-700" />
                    </div>
                    <span className="text-xs font-bold">LinkedIn</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-500 font-bold">
                    <span>Corporate</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </a>

                <a 
                  href="https://www.instagram.com/b_ishalroy" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full flex items-center justify-between p-3 rounded border border-black bg-white hover:bg-neutral-50 shadow-notion-sm hover:translate-y-[-1.5px] active:translate-y-[1px] transition-all duration-150 text-black group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-pink-50 border border-black/10">
                      <Instagram className="w-4 h-4 text-pink-600" />
                    </div>
                    <span className="text-xs font-bold">Instagram</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-500 font-bold">
                    <span>@b_ishalroy</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </a>

                <a 
                  href="https://codepen.io/b_ishalroy" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full flex items-center justify-between p-3 rounded border border-black bg-white hover:bg-neutral-50 shadow-notion-sm hover:translate-y-[-1.5px] active:translate-y-[1px] transition-all duration-150 text-black group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-neutral-100 border border-black/10">
                      <Codepen className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold">CodePen</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-500 font-bold">
                    <span>Sandboxes</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </a>
              </div>

              {/* Mini Footer */}
              <div className="border-t border-black/10 pt-3 mt-4 text-center">
                <span className="text-[8px] text-neutral-400 font-mono uppercase tracking-widest">
                  Secure Link Gateway • v1.1
                </span>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
