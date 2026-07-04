import React, { useState, useEffect, useRef } from 'react';
import { Terminal, ShieldAlert, Sparkles, X, Volume2, VolumeX, Play, RotateCcw } from 'lucide-react';

// Web Audio API Synthesizer (Zero asset size, zero loading delay, immense jaw-dropping factor!)
export const playSynthSound = (type: 'click' | 'hover' | 'success' | 'laser' | 'matrix' | 'glitch') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(750, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(950, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(261.63, ctx.currentTime); // C4
      osc.frequency.setValueAtTime(329.63, ctx.currentTime + 0.08); // E4
      osc.frequency.setValueAtTime(392.00, ctx.currentTime + 0.16); // G4
      osc.frequency.setValueAtTime(523.25, ctx.currentTime + 0.24); // C5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'laser') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'glitch') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(100 + Math.random() * 800, ctx.currentTime);
      osc.frequency.setValueAtTime(50 + Math.random() * 200, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'matrix') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(180, ctx.currentTime + 0.8);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    }
  } catch (e) {
    // Autoplay or context creation issue, swallow quietly
  }
};

export default function EasterEgg() {
  const [isOpen, setIsOpen] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState<string[]>([]);
  const [clicks, setClicks] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'INITIALIZING SECURE PROTOCOL...',
    'CONNECTING TO SERVER@AGARTALA.TRIPURA...',
    'BYPASSING SECURITY FIREWALL...',
    'ACCESS GRANTED: WELCOME BISHAL_SECRET_FILES.DB',
    'TYPE "help" TO SEE LIST OF DECODED COMMANDS'
  ]);
  const [inputVal, setInputVal] = useState('');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const terminalBottomRef = useRef<HTMLDivElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);

  // Konami Code Sequence: Up, Up, Down, Down, Left, Right, Left, Right, B, A
  const konamiCode = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const nextProgress = [...konamiProgress, e.key];
      // Check if current progress matches the code prefix
      const currentMatch = nextProgress.every(
        (val, idx) => val.toLowerCase() === konamiCode[idx].toLowerCase()
      );

      if (currentMatch) {
        if (nextProgress.length === konamiCode.length) {
          triggerHackerMode();
          setKonamiProgress([]);
        } else {
          setKonamiProgress(nextProgress);
        }
      } else {
        // Retry with a single key press in case they started again
        if (e.key.toLowerCase() === konamiCode[0].toLowerCase()) {
          setKonamiProgress([e.key]);
        } else {
          setKonamiProgress([]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiProgress]);

  const triggerHackerMode = () => {
    setIsOpen(true);
    if (audioEnabled) {
      playSynthSound('success');
    }
  };

  // Matrix Rain Effect when Easter Egg modal is open
  useEffect(() => {
    if (!isOpen || !matrixCanvasRef.current) return;

    const canvas = matrixCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
    canvas.height = canvas.parentElement?.clientHeight || 400;

    const columns = Math.floor(canvas.width / 15);
    const yPositions = Array(columns).fill(0);

    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$*&%?[]{}';

    const matrixInterval = setInterval(() => {
      ctx.fillStyle = 'rgba(10, 14, 39, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff99'; // Lime Green
      ctx.font = '12px monospace';

      for (let i = 0; i < yPositions.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * 15;
        const y = yPositions[i];

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          yPositions[i] = 0;
        } else {
          yPositions[i] += 15;
        }
      }
    }, 45);

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 400;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(matrixInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const cmd = inputVal.toLowerCase().trim();
    let reply = `Command not recognized: "${cmd}". Type "help" for a list of directives.`;

    if (cmd === 'help') {
      reply = `DECODED COMMANDS:
  - info     : Get classified database dossiers on Bishal.
  - skills   : Unleash real power levels.
  - soundboard: Play cyber-synthesizer sounds.
  - clear    : Purge terminal system cache.
  - exit     : Terminate secure SSH session.`;
    } else if (cmd === 'info') {
      reply = `NAME: Bishal
ROLE: Full-Stack Builder / Creative Designer / Tech-Entrepreneur
LOCATION: Agartala, Tripura, India (23.8315° N, 91.2868° E)
FUN FACT: Chemistry Graduate. Used chemical reactions of brain nodes to decode JS Promises.
CREATIVE SEED: Known as "MysteryMind" online, crafting high-vibe assets for brands.`;
    } else if (cmd === 'skills') {
      reply = `POWER METRICS:
  - React/TS     : 95% (Divine Tier)
  - Node.js/DB   : 90% (Backend Architect)
  - UI/UX/Figma  : 92% (Pixel Perfectionist)
  - Video Synth  : 85% (Motion Graphic Generalist)
  - RRB NTPC Prep: 100% Focus (Exam Ready)`;
    } else if (cmd === 'soundboard') {
      reply = `PLAYING SYSTEM FREQUENCIES...
  Click anywhere on buttons below to hear real time custom HTML5 Oscillator sound synthesis!`;
      if (audioEnabled) {
        playSynthSound('laser');
      }
    } else if (cmd === 'clear') {
      setTerminalLogs([]);
      setInputVal('');
      return;
    } else if (cmd === 'exit') {
      setIsOpen(false);
      setInputVal('');
      return;
    }

    if (audioEnabled) {
      playSynthSound('click');
    }

    setTerminalLogs((prev) => [...prev, `guest@bishal:~$ ${inputVal}`, reply]);
    setInputVal('');
  };

  const playCustomBeep = (type: 'laser' | 'success' | 'click' | 'glitch') => {
    if (audioEnabled) {
      playSynthSound(type);
    }
  };

  return (
    <>
      {/* Floating Sparkle Toggle button as an organic UI easter egg launcher in the bottom corner */}
      <button
        id="easter-egg-btn"
        onClick={() => {
          setClicks((c) => {
            const next = c + 1;
            if (next >= 5) {
              triggerHackerMode();
              return 0;
            }
            if (audioEnabled) playSynthSound('hover');
            return next;
          });
        }}
        title="Bishal's Terminal - Click 5 times or use Konami code"
        className="fixed bottom-4 right-4 z-40 bg-charcoal-gray/90 border border-cyan-glow/40 p-2.5 rounded-full shadow-lg hover:border-lime-glow hover:text-lime-glow text-cyan-glow transition-all duration-300 scale-90 md:scale-100 hover:scale-110 active:scale-95"
      >
        <Sparkles className="w-5 h-5 animate-spin-slow" />
        {clicks > 0 && (
          <span className="absolute -top-1 -right-1 bg-lime-glow text-cyber-dark text-[10px] font-bold px-1.5 rounded-full">
            {clicks}/5
          </span>
        )}
      </button>

      {/* Cyber Hacker Terminal Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-dark/90 backdrop-blur-md">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-lime-glow/30 bg-cyber-dark/95 shadow-2xl shadow-lime-glow/10 flex flex-col h-[520px]">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-charcoal-gray/90 border-b border-lime-glow/20">
              <div className="flex items-center gap-2 text-lime-glow">
                <Terminal className="w-4 h-4" />
                <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                  Bishal SSH Terminal v2.0.26
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  id="toggle-audio-btn"
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className="text-gray-400 hover:text-white transition-colors"
                  title={audioEnabled ? 'Mute Audio' : 'Unmute Audio'}
                >
                  {audioEnabled ? (
                    <Volume2 className="w-4 h-4 text-cyan-glow" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
                <button
                  id="close-terminal-btn"
                  onClick={() => {
                    setIsOpen(false);
                    if (audioEnabled) playSynthSound('click');
                  }}
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Matrix Rain canvas background layer */}
            <div className="relative flex-1 p-4 overflow-y-auto font-mono text-xs md:text-sm flex flex-col justify-between">
              <canvas
                ref={matrixCanvasRef}
                className="absolute inset-0 pointer-events-none opacity-20"
              />

              <div className="relative z-10 space-y-2 flex-1 overflow-y-auto pr-2">
                {terminalLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={`whitespace-pre-wrap leading-relaxed ${
                      log.startsWith('guest@')
                        ? 'text-cyan-glow'
                        : log.startsWith('Command not')
                        ? 'text-rose-400'
                        : log.startsWith('DECODED') || log.startsWith('NAME:') || log.startsWith('POWER')
                        ? 'text-yellow-300'
                        : 'text-lime-glow'
                    }`}
                  >
                    {log}
                  </div>
                ))}
                <div ref={terminalBottomRef} />
              </div>

              {/* Soundboard Shortcuts Panel */}
              <div className="relative z-10 border-t border-lime-glow/20 pt-3 mt-3 bg-cyber-dark/80 backdrop-blur-sm px-2">
                <div className="text-[10px] text-gray-400 mb-2 font-mono flex items-center gap-1">
                  <ShieldAlert className="w-3 h-3 text-cyan-glow" />
                  SOUND FREQUENCY BOARD (HTML5 OSCILLATOR SYNTH)
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <button
                    id="play-laser-btn"
                    onClick={() => playCustomBeep('laser')}
                    className="py-1 px-1 text-center bg-charcoal-gray border border-cyan-glow/20 rounded hover:border-cyan-glow text-cyan-glow text-[10px] flex items-center justify-center gap-1"
                  >
                    <Play className="w-2 h-2" /> Laser
                  </button>
                  <button
                    id="play-success-btn"
                    onClick={() => playCustomBeep('success')}
                    className="py-1 px-1 text-center bg-charcoal-gray border border-lime-glow/20 rounded hover:border-lime-glow text-lime-glow text-[10px] flex items-center justify-center gap-1"
                  >
                    <Play className="w-2 h-2" /> Win
                  </button>
                  <button
                    id="play-click-btn"
                    onClick={() => playCustomBeep('click')}
                    className="py-1 px-1 text-center bg-charcoal-gray border border-purple-500/20 rounded hover:border-purple-400 text-purple-300 text-[10px] flex items-center justify-center gap-1"
                  >
                    <Play className="w-2 h-2" /> Click
                  </button>
                  <button
                    id="play-glitch-btn"
                    onClick={() => playCustomBeep('glitch')}
                    className="py-1 px-1 text-center bg-charcoal-gray border border-rose-500/20 rounded hover:border-rose-400 text-rose-300 text-[10px] flex items-center justify-center gap-1"
                  >
                    <Play className="w-2 h-2" /> Glitch
                  </button>
                </div>
              </div>

              {/* Form Input Line */}
              <form
                onSubmit={handleCommandSubmit}
                className="relative z-10 flex items-center gap-2 mt-3 border-t border-lime-glow/20 pt-3"
              >
                <span className="text-cyan-glow select-none">guest@bishal:~$</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Type help, info, skills, exit..."
                  className="flex-1 bg-transparent border-none text-lime-glow outline-none font-mono text-xs md:text-sm placeholder-lime-glow/30"
                  autoFocus
                />
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
