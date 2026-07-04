import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface SoundSystemProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export default function SoundSystem({ audioEnabled, onToggleAudio }: SoundSystemProps) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{ oscillators: OscillatorNode[]; gainNode: GainNode } | null>(null);
  const sequenceTimerRef = useRef<number | null>(null);

  const startCelestialSoundtrack = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 3.0);
      masterGain.connect(ctx.destination);

      const filterNode = ctx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(450, ctx.currentTime);
      filterNode.Q.setValueAtTime(1.0, ctx.currentTime);
      filterNode.connect(masterGain);

      const chordProgression = [
        [130.81, 155.56, 196.00, 233.08, 293.66], // Cm9
        [103.83, 130.81, 155.56, 196.00, 233.08], // AbMaj9
        [87.31, 103.83, 130.81, 155.56, 196.00],   // Fm9
        [116.54, 138.59, 174.61, 207.65, 261.63]  // Bbm9
      ];

      let chordIndex = 0;
      const activeOscillators: OscillatorNode[] = [];
      const oscGains: GainNode[] = [];

      for (let v = 0; v < 5; v++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle';
        osc.gain = gain as any;
        
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        osc.connect(gain);
        gain.connect(filterNode);
        
        osc.start();
        activeOscillators.push(osc);
        oscGains.push(gain);
      }

      const playNextChord = () => {
        const currentChord = chordProgression[chordIndex];
        const time = ctx.currentTime;

        currentChord.forEach((freq, idx) => {
          const osc = activeOscillators[idx];
          const gain = oscGains[idx];

          if (osc) {
            osc.frequency.setValueAtTime(osc.frequency.value, time);
            osc.frequency.exponentialRampToValueAtTime(freq, time + 2.5);
            
            gain.gain.setValueAtTime(gain.gain.value, time);
            gain.gain.linearRampToValueAtTime(0.01 + Math.random() * 0.015, time + 3.0);
          }
        });

        filterNode.frequency.setValueAtTime(filterNode.frequency.value, time);
        filterNode.frequency.exponentialRampToValueAtTime(350 + Math.random() * 300, time + 4.0);

        chordIndex = (chordIndex + 1) % chordProgression.length;
        sequenceTimerRef.current = window.setTimeout(playNextChord, 8000);
      };

      playNextChord();

      synthNodesRef.current = {
        oscillators: activeOscillators,
        gainNode: masterGain,
      };
    } catch (err) {
      console.warn('Failed to start Web Audio Synth:', err);
    }
  };

  const stopCelestialSoundtrack = () => {
    if (sequenceTimerRef.current) {
      clearTimeout(sequenceTimerRef.current);
      sequenceTimerRef.current = null;
    }

    const nodes = synthNodesRef.current;
    if (nodes && audioContextRef.current) {
      const ctx = audioContextRef.current;
      const time = ctx.currentTime;
      
      try {
        nodes.gainNode.gain.setValueAtTime(nodes.gainNode.gain.value, time);
        nodes.gainNode.gain.linearRampToValueAtTime(0.0, time + 0.8);
        
        setTimeout(() => {
          nodes.oscillators.forEach((osc) => {
            try { osc.stop(); } catch(e) {}
          });
          nodes.gainNode.disconnect();
          synthNodesRef.current = null;
        }, 900);
      } catch (e) {
        console.warn('Synth clean shutdown failed:', e);
      }
    }
  };

  useEffect(() => {
    let cleanupInteractionListeners = () => {};

    if (audioEnabled) {
      startCelestialSoundtrack();

      const resumeAudio = () => {
        const ctx = audioContextRef.current;
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch((e) => console.warn('Could not resume AudioContext on user interaction:', e));
        }
        window.removeEventListener('click', resumeAudio);
        window.removeEventListener('touchstart', resumeAudio);
        window.removeEventListener('mousedown', resumeAudio);
      };

      window.addEventListener('click', resumeAudio);
      window.addEventListener('touchstart', resumeAudio);
      window.addEventListener('mousedown', resumeAudio);

      cleanupInteractionListeners = () => {
        window.removeEventListener('click', resumeAudio);
        window.removeEventListener('touchstart', resumeAudio);
        window.removeEventListener('mousedown', resumeAudio);
      };
    } else {
      stopCelestialSoundtrack();
    }

    return () => {
      if (sequenceTimerRef.current) {
        clearTimeout(sequenceTimerRef.current);
      }
      cleanupInteractionListeners();
    };
  }, [audioEnabled]);

  // Audio effects dispatcher for interactive hover/clicks
  useEffect(() => {
    const handlePlaySound = (e: Event) => {
      if (!audioEnabled) return;
      
      const customEvent = e as CustomEvent<{ type: 'click' | 'hover' }>;
      const soundType = customEvent.detail?.type;
      
      try {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        
        const ctx = audioContextRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        
        const now = ctx.currentTime;
        
        if (soundType === 'click') {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(650, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 0.06);
          
          gainNode.gain.setValueAtTime(0.04, now);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          
          osc.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          osc.start(now);
          osc.stop(now + 0.06);
        } else if (soundType === 'hover') {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();
          
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(1100, now);
          osc.frequency.exponentialRampToValueAtTime(700, now + 0.02);
          
          gainNode.gain.setValueAtTime(0.01, now);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
          
          osc.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          osc.start(now);
          osc.stop(now + 0.02);
        }
      } catch (err) {
        console.warn('Failed to play interactive sound effect:', err);
      }
    };

    window.addEventListener('play-sound', handlePlaySound);
    return () => {
      window.removeEventListener('play-sound', handlePlaySound);
    };
  }, [audioEnabled]);

  return (
    <div className="fixed top-5 right-24 z-50 flex items-center gap-2">
      <button
        onClick={onToggleAudio}
        className="h-8 w-8 rounded border-2 border-black bg-white flex items-center justify-center text-black hover:translate-y-[-1px] shadow-notion-sm hover:shadow-notion transition-all active:translate-y-[1px] active:shadow-notion-sm cursor-pointer group relative"
        title={audioEnabled ? "Mute Celestial Soundscape" : "Play Ambient Synth Soundtrack"}
      >
        {audioEnabled ? (
          <>
            <Volume2 className="w-4 h-4 text-black" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
            </span>
          </>
        ) : (
          <VolumeX className="w-4 h-4 text-neutral-400 group-hover:text-black" />
        )}
      </button>
    </div>
  );
}
