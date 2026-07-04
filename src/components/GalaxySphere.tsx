import React, { useEffect, useRef, useState } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
}

interface SpherePoint {
  x: number;
  y: number;
  z: number;
}

export default function GalaxySphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [themeColor, setThemeColor] = useState<string>('#000000'); // black default for light mode

  useEffect(() => {
    // Listen to theme changes from command palette or switcher
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      setThemeColor(e.detail.color === '#00f0ff' ? '#000000' : e.detail.color);
    };

    window.addEventListener('theme-changed' as any, handleThemeChange);
    return () => {
      window.removeEventListener('theme-changed' as any, handleThemeChange);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initialize stars/particles - slightly fewer for lightweight look
    const numStars = 400;
    const stars: Star[] = [];
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width - width / 2,
        y: Math.random() * height - height / 2,
        z: Math.random() * width,
        px: 0,
        py: 0,
      });
    }

    // Initialize 3D Sphere Points
    const spherePoints: SpherePoint[] = [];
    const sphereRadius = Math.min(width, height) * 0.18;
    const numLatitudes = 14;
    const numLongitudes = 14;

    for (let i = 0; i < numLatitudes; i++) {
      const lat = (Math.PI * i) / (numLatitudes - 1) - Math.PI / 2;
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);

      for (let j = 0; j < numLongitudes; j++) {
        const lon = (2 * Math.PI * j) / numLongitudes;
        const cosLon = Math.cos(lon);
        const sinLon = Math.sin(lon);

        spherePoints.push({
          x: sphereRadius * cosLat * cosLon,
          y: sphereRadius * sinLat,
          z: sphereRadius * cosLat * sinLon,
        });
      }
    }

    // Capture mouse movement with lerp
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      mouseRef.current.targetX = x * 0.4;
      mouseRef.current.targetY = y * 0.4;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Rotation angles for central sphere
    let angleX = 0.003;
    let angleY = 0.005;

    // Track scroll position to fade out or shift sphere
    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Mouse smoothing interpolation (LERP)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const fov = 300;
      const cx = width / 2;
      const cy = height / 2;

      // Draw elegant dark stardust galaxy drifting (delicate grey particles)
      for (let i = 0; i < numStars; i++) {
        const star = stars[i];
        
        // Push in Z dimension
        star.z -= 0.6;
        if (star.z <= 0) {
          star.z = width;
          star.x = Math.random() * width - width / 2;
          star.y = Math.random() * height - height / 2;
        }

        // Apply interactive mouse displacement based on parallax depth
        const depthFactor = (width - star.z) / width;
        const mx = star.x + mouse.x * depthFactor * 1.5;
        const my = star.y + mouse.y * depthFactor * 1.5;

        // Perspective projection
        const k = fov / star.z;
        const x = mx * k + cx;
        const y = my * k + cy;

        if (x >= 0 && x < width && y >= 0 && y < height) {
          const size = Math.max(0.1, (1 - star.z / width) * 1.5);
          ctx.beginPath();
          ctx.arc(x, y, size, 0, 2 * Math.PI);
          
          // Soft grey points
          ctx.fillStyle = `rgba(0, 0, 0, ${0.05 + Math.max(0, 1 - star.z / width) * 0.15})`;
          ctx.fill();
        }
      }

      // Draw central high-tech rotating 3D particle sphere
      const maxScrollForSphere = height * 1.5;
      if (scrollY < maxScrollForSphere) {
        const centerY = cy - scrollY * 0.4;
        const opacity = Math.max(0, 1 - scrollY / maxScrollForSphere);

        // Incremental automatic rotation
        angleX += 0.002;
        angleY += 0.003;

        // Interactive mouse rotation factor
        const rotY = angleY + mouse.x * 0.0005;
        const rotX = angleX + mouse.y * 0.0005;

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const projectedPoints: { x: number; y: number; size: number; alpha: number; zDepth: number }[] = [];

        spherePoints.forEach((pt) => {
          let x1 = pt.x * cosY - pt.z * sinY;
          let z1 = pt.x * sinY + pt.z * cosY;

          let y2 = pt.y * cosX - z1 * sinX;
          let z2 = pt.y * sinX + z1 * cosX;

          const distance = 400;
          const scale = distance / (distance + z2);
          
          const screenX = cx + x1 * scale * (1 + mouse.x * 0.0002);
          const screenY = centerY + y2 * scale * (1 + mouse.y * 0.0002);

          const depthAlpha = (distance - z2) / (distance * 1.5);

          projectedPoints.push({
            x: screenX,
            y: screenY,
            size: scale * 1.5,
            alpha: Math.max(0, depthAlpha) * opacity,
            zDepth: z2,
          });
        });

        // Soft network lines connecting nodes in the central core
        ctx.strokeStyle = `rgba(0, 0, 0, ${0.03 * opacity})`;
        ctx.lineWidth = 0.5;

        // Connect nearby points to form structural futuristic matrix
        for (let i = 0; i < projectedPoints.length; i++) {
          const ptA = projectedPoints[i];
          if (ptA.alpha < 0.1) continue;

          let connections = 0;
          for (let j = i + 1; j < projectedPoints.length; j++) {
            const ptB = projectedPoints[j];
            if (ptB.alpha < 0.1) continue;

            const dx = ptA.x - ptB.x;
            const dy = ptA.y - ptB.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 40 && connections < 3) {
              ctx.beginPath();
              ctx.moveTo(ptA.x, ptA.y);
              ctx.lineTo(ptB.x, ptB.y);
              ctx.stroke();
              connections++;
            }
          }
        }

        // Render actual points (nodes) of the sphere
        projectedPoints.forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, Math.max(0.1, pt.size), 0, 2 * Math.PI);
          
          // Nodes glowing with dark theme accent colors
          ctx.fillStyle = `rgba(0, 0, 0, ${0.15 + pt.alpha * 0.35})`;
          ctx.fill();

          // Highlight front facing points with solid black/grey points
          if (pt.zDepth < 0 && pt.alpha > 0.4) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(0.1, pt.size * 0.5), 0, 2 * Math.PI);
            ctx.fillStyle = `rgba(0, 0, 0, ${pt.alpha * 0.8})`;
            ctx.fill();
          }
        });

        // Soft halo behind the planet sphere - elegant light radial gradient
        const radGrd = ctx.createRadialGradient(cx, centerY, 0, cx, centerY, sphereRadius * 1.4);
        radGrd.addColorStop(0, 'rgba(0, 0, 0, 0.02)');
        radGrd.addColorStop(0.5, 'rgba(0, 0, 0, 0.01)');
        radGrd.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = radGrd;
        ctx.beginPath();
        ctx.arc(cx, centerY, Math.max(0.1, sphereRadius * 1.5), 0, 2 * Math.PI);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [themeColor]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40"
    />
  );
}
