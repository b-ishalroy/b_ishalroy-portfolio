import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
}

export default function InteractiveCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, isHovering: false });
  const themeColorRef = useRef<string>('#00f0ff');

  useEffect(() => {
    // Sync theme color
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      themeColorRef.current = e.detail.color;
    };
    window.addEventListener('theme-changed' as any, handleThemeChange);

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const canvas = canvasRef.current;
    if (!cursor || !ring || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle pool
    const particles: Particle[] = [];
    const maxParticles = 60;

    const createParticle = (x: number, y: number) => {
      if (particles.length >= maxParticles) {
        particles.shift();
      }
      // Speed vector
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.8 + 0.2;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1.0,
        size: Math.random() * 2 + 1,
        color: themeColorRef.current,
      });
    };

    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const mouse = mouseRef.current;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Position the inner solid dot instantly
      cursor.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate3d(-50%, -50%, 0)`;

      // Emit particles based on move velocity
      const dx = mouse.x - mouse.lastX;
      const dy = mouse.y - mouse.lastY;
      const velocity = Math.sqrt(dx * dx + dy * dy);

      if (velocity > 3) {
        const steps = Math.min(5, Math.floor(velocity / 3));
        for (let s = 0; s < steps; s++) {
          const lerpX = mouse.lastX + (dx / steps) * s;
          const lerpY = mouse.lastY + (dy / steps) * s;
          createParticle(lerpX, lerpY);
        }
      }

      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Dynamic magnetic hover scanner
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Scan if element is clickable or interactive
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') || 
        target.classList.contains('interactive-node') || 
        target.closest('.interactive-node');

      if (isInteractive) {
        mouseRef.current.isHovering = true;
        ring.classList.add('scale-[2.5]', 'bg-white/5', 'border-white/40');
        ring.classList.remove('border-white/10');
        cursor.classList.add('scale-[0.5]', 'opacity-80');

        // Apply slight magnetic resistance to actual button only if it has .magnetic-item
        const btn = target.closest('.magnetic-item');
        if (btn) {
          const rect = btn.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const m = mouseRef.current;
          
          // Pull toward center slightly
          const dx = m.x - cx;
          const dy = m.y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            (btn as HTMLElement).style.transform = `translate3d(${dx * 0.15}px, ${dy * 0.15}px, 0)`;
            (btn as HTMLElement).style.transition = 'transform 0.1s ease-out';
          }
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') || 
        target.classList.contains('interactive-node');

      if (isInteractive) {
        mouseRef.current.isHovering = false;
        ring.classList.remove('scale-[2.5]', 'bg-white/5', 'border-white/40');
        ring.classList.add('border-white/10');
        cursor.classList.remove('scale-[0.5]', 'opacity-80');

        const btn = target.closest('.magnetic-item');
        if (btn) {
          (btn as HTMLElement).style.transform = '';
          (btn as HTMLElement).style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        }
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    // Render loop
    let animationId: number;
    const render = () => {
      const mouse = mouseRef.current;

      // LERP outer ring lag effect
      const easeFactor = mouse.isHovering ? 0.15 : 0.08;
      ringX += (mouse.x - ringX) * easeFactor;
      ringY += (mouse.y - ringY) * easeFactor;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate3d(-50%, -50%, 0)`;

      // Draw particle trail on Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02; // fade out

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        // Gradient fading
        ctx.fillStyle = p.color === '#00f0ff' 
          ? `rgba(0, 240, 255, ${p.alpha * 0.7})`
          : `${p.color}${Math.floor(p.alpha * 255).toString(16).padStart(2, '0')}`;
          
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('theme-changed' as any, handleThemeChange);
    };
  }, []);

  return (
    <>
      {/* High FPS canvas layer specifically for cursor particle trails */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[10000]"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Solid glow center dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none z-[10001] bg-white mix-blend-difference transition-transform duration-200 ease-out shadow-[0_0_10px_#fff]"
      />

      {/* Lagging magnetic boundary ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-white/10 pointer-events-none z-[10001] transition-all duration-300 ease-out"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
      />
    </>
  );
}
