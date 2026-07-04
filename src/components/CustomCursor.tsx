import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Detect mobile / touch devices
    const checkDevice = () => {
      const mobile = 
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0;
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isHoverable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') || 
        target.classList.contains('clickable') ||
        target.closest('.clickable');

      if (isHoverable) {
        cursorRingRef.current?.classList.add('scale-150', 'border-lime-glow', 'bg-cyan-glow/10');
        cursorDotRef.current?.classList.add('scale-50', 'bg-lime-glow');
      } else {
        cursorRingRef.current?.classList.remove('scale-150', 'border-lime-glow', 'bg-cyan-glow/10');
        cursorDotRef.current?.classList.remove('scale-50', 'bg-lime-glow');
      }
    };

    // Smooth animation loop for the trailing ring
    const animate = () => {
      // Linear interpolation to make the ring lag behind the dot
      const speed = 0.15;
      ringX += (mouseX - ringX) * speed;
      ringY += (mouseY - ringY) * speed;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Tiny inner dot */}
      <div
        id="cursor-dot"
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-cyan-glow rounded-full pointer-events-none z-50 -ml-1 -mt-1 transition-transform duration-100 ease-out"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      {/* Outer trailing ring */}
      <div
        id="cursor-ring"
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-8 h-8 border border-cyan-glow/60 rounded-full pointer-events-none z-50 -ml-4 -mt-4 transition-all duration-300 ease-out"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </>
  );
}
