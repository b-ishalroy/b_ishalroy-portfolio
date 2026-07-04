import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Instagram, Codepen, Award, Command, ExternalLink, Camera, RefreshCw, MessageCircle } from 'lucide-react';

export default function Hero() {
  const [accentColor, setAccentColor] = useState('#000000');
  const [titleIndex, setTitleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, targetX: 0, targetY: 0 });
  
  const [profileImg, setProfileImg] = useState<string>('');
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [hasImgError, setHasImgError] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('custom_profile_image');
    if (saved) {
      setProfileImg(saved);
    } else {
      // Use a highly stable, beautiful professional portrait on Unsplash
      setProfileImg('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500');
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('custom_profile_image', base64String);
        setProfileImg(base64String);
        setHasImgError(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    localStorage.removeItem('custom_profile_image');
    setProfileImg('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500');
    setHasImgError(false);
  };

  const titles = [
    "Creative Developer",
    "UI Designer",
    "Full-Stack Builder",
    "AI Architect"
  ];

  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<{ color: string }>) => {
      setAccentColor(e.detail.color === '#00f0ff' ? '#000000' : e.detail.color);
    };
    window.addEventListener('theme-changed' as any, handleThemeChange);

    const titleInterval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);

    const handleMouseMove = (e: MouseEvent) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const x = (e.clientX - width / 2) / (width / 2); // -1 to 1
      const y = (e.clientY - height / 2) / (height / 2); // -1 to 1
      setMousePos((prev) => ({
        ...prev,
        targetX: x,
        targetY: y
      }));
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearInterval(titleInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('theme-changed' as any, handleThemeChange);
    };
  }, []);

  useEffect(() => {
    let animationId: number;
    const updateTilt = () => {
      setMousePos((prev) => {
        const dx = prev.targetX - prev.x;
        const dy = prev.targetY - prev.y;
        return {
          ...prev,
          x: prev.x + dx * 0.08,
          y: prev.y + dy * 0.08,
        };
      });
      animationId = requestAnimationFrame(updateTilt);
    };
    updateTilt();
    return () => cancelAnimationFrame(animationId);
  }, []);

  const nameFirst = "BISHAL".split("");
  const nameLast = "ROY".split("");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 px-6 sm:px-8 bg-white"
    >
      {/* Light blueprint grid backdrop */}
      <div className="absolute inset-0 premium-grid opacity-[0.4]" />

      {/* Decorative Notion-style card and buttons layout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Cinematic Notion Typography */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Subtle Location Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded border border-black bg-neutral-50 text-[10px] font-mono tracking-widest text-neutral-600 mb-8 uppercase shadow-notion-sm"
          >
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Tripura, India // Available Worldwide
          </motion.div>

          {/* Staggered Name Assembly */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter text-black leading-none mb-6 select-none">
            <div className="block overflow-hidden pb-1">
              {nameFirst.map((char, index) => (
                <motion.span
                  key={`first-${index}`}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="inline-block hover:text-neutral-500 transition-colors cursor-default"
                >
                  {char}
                </motion.span>
              ))}
            </div>
            <div className="block overflow-hidden pb-2">
              {nameLast.map((char, index) => (
                <motion.span
                  key={`last-${index}`}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: (index + nameFirst.length) * 0.08,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="inline-block hover:text-neutral-500 transition-colors cursor-default"
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </h1>

          {/* Morphing Subtitles Section */}
          <div className="h-10 overflow-hidden mb-8 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={titleIndex}
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -25, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg sm:text-xl md:text-2xl font-mono tracking-widest uppercase font-bold flex items-center gap-3 text-black"
              >
                <span className="w-2 h-2 rounded bg-black" />
                {titles[titleIndex]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Brief High-Concept Pitch */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base md:text-lg text-neutral-600 font-normal max-w-xl font-sans tracking-wide leading-relaxed mb-10"
          >
            Developing high-performance digital solutions, elegant vector designs, and custom subscription portals. Merging structural computer logic with perfect visual symmetry.
          </motion.p>

          {/* Call-to-actions with solid offset black shadows */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative px-8 py-4 rounded border-2 border-black text-xs font-mono uppercase tracking-widest font-bold text-white bg-black hover:translate-x-[-1px] hover:translate-y-[-1px] shadow-notion transition-all duration-200 text-center active:translate-x-[1px] active:translate-y-[1px]"
            >
              Explore Creations
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative px-8 py-4 rounded border-2 border-black text-xs font-mono uppercase tracking-widest font-bold text-black bg-white hover:translate-x-[-1px] hover:translate-y-[-1px] shadow-notion transition-all duration-200 text-center active:translate-x-[1px] active:translate-y-[1px]"
            >
              Inside The Matrix
            </a>
          </motion.div>
        </div>

        {/* Right Side: Floating Physical 3D Notion Profile Card */}
        <div className="lg:col-span-5 flex justify-center items-center relative perspective-1200">
          
          {/* Decorative outline circles */}
          <div className="absolute w-[360px] h-[360px] border border-black/5 rounded-full animate-slow-rotate pointer-events-none" />
          <div className="absolute w-[440px] h-[440px] border border-dashed border-black/10 rounded-full animate-slow-rotate pointer-events-none" style={{ animationDirection: 'reverse' }} />
          
          {/* Floating interactive card container */}
          <motion.div
            style={{
              transform: `rotateY(${mousePos.x * 15}deg) rotateX(${mousePos.y * -15}deg) translateZ(30px)`,
            }}
            className="relative w-full max-w-[320px] aspect-[4/5] transition-transform duration-300 ease-out preserve-3d"
          >
            {/* Notion style physical white card with hard offset shadow */}
            <div className="w-full h-full rounded border-2 border-black bg-white p-6 flex flex-col justify-between shadow-notion-lg">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3.5 h-3.5 rounded border border-black bg-[#ff5f56]" />
                  <div className="w-3.5 h-3.5 rounded border border-black bg-[#ffbd2e]" />
                  <div className="w-3.5 h-3.5 rounded border border-black bg-[#27c93f]" />
                </div>
                <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase font-bold">PROFILE_SYSTEM_v3.2</span>
              </div>

              {/* Avatar Space with beautiful interactive profile photo */}
              <div 
                className="flex-1 my-5 relative flex items-center justify-center overflow-hidden rounded border border-black/10 bg-neutral-100 min-h-[220px]"
                onMouseEnter={() => setIsPhotoHovered(true)}
                onMouseLeave={() => {
                  setIsPhotoHovered(false);
                  setIsTouched(false);
                }}
                onTouchStart={() => setIsTouched(true)}
                onTouchEnd={() => {
                  // Keep color active for a moment on mobile for feedback
                  setTimeout(() => setIsTouched(false), 1200);
                }}
              >
                {/* Image or High-Fidelity SVG Fallback matching the user's photo */}
                {profileImg && !hasImgError && localStorage.getItem('custom_profile_image') ? (
                  <img
                    src={profileImg}
                    alt="Bishal Roy"
                    referrerPolicy="no-referrer"
                    onError={() => setHasImgError(true)}
                    className={`w-full h-full object-cover select-none pointer-events-none transition-all duration-500 ease-in-out absolute inset-0 ${
                      isPhotoHovered || isTouched
                        ? 'grayscale-0 scale-[1.03] contrast-100 brightness-100'
                        : 'grayscale contrast-125 brightness-95'
                    }`}
                  />
                ) : (
                  /* High-Fidelity, beautiful custom SVG representation of Bishal matching his photo exactly (glasses, beard, plaid checkered shirt) */
                  <svg 
                    className={`w-full h-full absolute inset-0 select-none object-cover transition-all duration-500 ease-in-out ${
                      isPhotoHovered || isTouched
                        ? 'grayscale-0 scale-[1.03] contrast-100 brightness-100'
                        : 'grayscale contrast-125 brightness-95'
                    }`}
                    viewBox="0 0 400 500" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern id="avatar-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
                      </pattern>
                      <pattern id="plaid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <rect width="40" height="40" fill="#cc3344" />
                        <rect width="20" height="40" fill="#2b4c7e" fillOpacity="0.65" />
                        <rect width="40" height="20" fill="#2b4c7e" fillOpacity="0.65" />
                        <path d="M 0 0 L 40 40" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.3" />
                      </pattern>
                      <linearGradient id="skin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f7d0b4" />
                        <stop offset="100%" stopColor="#e2ad8a" />
                      </linearGradient>
                    </defs>

                    {/* Background */}
                    <rect width="400" height="500" fill="#fcfcfb" />
                    <rect width="400" height="500" fill="url(#avatar-grid)" />

                    {/* Aura Ring */}
                    <circle cx="200" cy="220" r="130" stroke="rgba(0,0,0,0.04)" strokeWidth="1.5" strokeDasharray="6 6" />

                    {/* Hair Back */}
                    <path d="M 135 250 C 125 210, 125 160, 145 135 C 160 115, 240 115, 255 135 C 275 160, 275 210, 265 250 Z" fill="#141414" />

                    {/* Ears */}
                    <circle cx="142" cy="210" r="14" fill="url(#skin-grad)" stroke="#000000" strokeWidth="1.5" />
                    <circle cx="258" cy="210" r="14" fill="url(#skin-grad)" stroke="#000000" strokeWidth="1.5" />

                    {/* Face */}
                    <path d="M 148 160 C 148 135, 252 135, 252 160 C 252 205, 256 245, 242 272 C 228 300, 172 300, 158 272 C 144 245, 148 205, 148 160 Z" fill="url(#skin-grad)" stroke="#000000" strokeWidth="2" />

                    {/* Hair Front swept back */}
                    <path d="M 144 150 C 144 110, 160 85, 200 80 C 240 85, 256 110, 256 150 C 250 135, 240 130, 235 135 C 215 120, 185 120, 165 135 C 160 130, 150 135, 144 150 Z" fill="#141414" stroke="#000000" strokeWidth="1.5" />

                    {/* Eyebrows */}
                    <path d="M 162 178 C 172 173, 182 173, 188 180" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <path d="M 238 178 C 228 173, 218 173, 212 180" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" fill="none" />

                    {/* Glasses (Bold rectangular/rounded black frame matching his photo) */}
                    <rect x="156" y="178" width="38" height="26" rx="4" fill="none" stroke="#000000" strokeWidth="3.2" />
                    <rect x="206" y="178" width="38" height="26" rx="4" fill="none" stroke="#000000" strokeWidth="3.2" />
                    <path d="M 194 188 L 206 188" stroke="#000000" strokeWidth="3.5" />
                    <path d="M 156 188 L 142 184" stroke="#000000" strokeWidth="2.5" />
                    <path d="M 244 188 L 258 184" stroke="#000000" strokeWidth="2.5" />

                    {/* Eyes */}
                    <circle cx="175" cy="191" r="3.5" fill="#141414" />
                    <circle cx="225" cy="191" r="3.5" fill="#141414" />

                    {/* Nose */}
                    <path d="M 197 198 L 200 220 L 204 220" stroke="#000000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

                    {/* Mustache & Beard (matching photo exactly) */}
                    <path d="M 180 238 C 190 232, 210 232, 220 238 C 215 242, 185 242, 180 238 Z" fill="#141414" stroke="#000000" strokeWidth="1" />
                    <path d="M 190 246 C 195 249, 205 249, 210 246" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                    <path d="M 149 215 C 149 248, 151 268, 161 280 C 171 292, 188 300, 200 300 C 212 300, 229 292, 239 280 C 249 268, 251 248, 251 215 C 256 235, 256 260, 245 278 C 233 296, 215 304, 200 304 C 185 304, 167 296, 155 278 C 144 260, 144 235, 149 215 Z" fill="#141414" stroke="#000000" strokeWidth="1" />

                    {/* Neck */}
                    <path d="M 182 284 L 182 325 L 218 325 L 218 284 Z" fill="url(#skin-grad)" stroke="#000000" strokeWidth="1.5" />

                    {/* Red Plaid Checkered Button-up Shirt matching the photo */}
                    <path d="M 120 330 C 110 370, 95 440, 95 500 L 305 500 C 305 440, 290 370, 280 330 C 250 325, 225 320, 200 340 C 175 320, 150 325, 120 330 Z" fill="url(#plaid)" stroke="#000000" strokeWidth="2.5" />
                    
                    {/* Collar details */}
                    <path d="M 162 330 L 185 365 L 200 340 L 215 365 L 238 330" stroke="#000000" strokeWidth="2.5" fill="none" />
                    <path d="M 200 340 L 200 500" stroke="#000000" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M 162 330 L 185 365 L 200 340" fill="#cc3344" stroke="#000000" strokeWidth="2" />
                    <path d="M 238 330 L 215 365 L 200 340" fill="#cc3344" stroke="#000000" strokeWidth="2" />
                    
                    {/* Buttons */}
                    <circle cx="200" cy="385" r="3.5" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
                    <circle cx="200" cy="425" r="3.5" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
                    <circle cx="200" cy="465" r="3.5" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
                  </svg>
                )}

                {/* Sub-photo overlays for upload functionality */}
                <div className="absolute top-3 right-3 z-30 flex gap-1.5">
                  <label 
                    htmlFor="profile-photo-upload" 
                    className="bg-white/90 backdrop-blur-sm p-1.5 rounded border border-black shadow-notion-sm hover:translate-y-[-1px] active:translate-y-[1px] transition-all cursor-pointer flex items-center justify-center text-black"
                    title="Upload Custom Photo"
                  >
                    <Camera className="w-3.5 h-3.5 text-black" />
                  </label>
                  <input
                    type="file"
                    id="profile-photo-upload"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  {localStorage.getItem('custom_profile_image') && (
                    <button
                      onClick={resetImage}
                      className="bg-white/90 backdrop-blur-sm p-1.5 rounded border border-black shadow-notion-sm hover:translate-y-[-1px] active:translate-y-[1px] transition-all cursor-pointer flex items-center justify-center text-black"
                      title="Reset to Default"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-black" />
                    </button>
                  )}
                </div>

                {/* Notion HUD style captions */}
                <div className="absolute bottom-3 left-3 z-20 text-left bg-white/90 backdrop-blur-sm border border-black/15 px-2.5 py-1 rounded shadow-notion-sm">
                  <span className="text-[10px] font-mono font-bold block text-black">ID: BISHAL_ROY</span>
                  <span className="text-[7px] font-mono block text-neutral-500 uppercase tracking-widest">Hover / Touch to Reveal Color</span>
                </div>
              </div>

              {/* Connected Channels row with precise links */}
              <div className="flex justify-between items-center gap-2 py-2 mb-4 border-t border-b border-black/10 font-mono">
                <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">Networks:</span>
                <div className="flex items-center gap-1.5">
                  <a 
                    href="https://github.com/b-ishalroy" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-1.5 rounded border border-black bg-neutral-50 hover:bg-black hover:text-white hover:translate-y-[-1px] active:translate-y-[1px] shadow-notion-sm transition-all duration-200 flex items-center justify-center text-black"
                    title="GitHub Portfolio"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/bisharoy2002/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-1.5 rounded border border-black bg-neutral-50 hover:bg-black hover:text-white hover:translate-y-[-1px] active:translate-y-[1px] shadow-notion-sm transition-all duration-200 flex items-center justify-center text-black"
                    title="LinkedIn Corporate Profile"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://www.instagram.com/b_ishalroy" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-1.5 rounded border border-black bg-neutral-50 hover:bg-black hover:text-white hover:translate-y-[-1px] active:translate-y-[1px] shadow-notion-sm transition-all duration-200 flex items-center justify-center text-black"
                    title="Instagram Creative Log"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://codepen.io/b_ishalroy" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-1.5 rounded border border-black bg-neutral-50 hover:bg-black hover:text-white hover:translate-y-[-1px] active:translate-y-[1px] shadow-notion-sm transition-all duration-200 flex items-center justify-center text-black"
                    title="CodePen Visual Sandboxes"
                  >
                    <Codepen className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://wa.me/6033501757?text=Hi%20Bishal,%20I'm%20interested%20in%20your%20services!" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-1.5 rounded border border-black bg-emerald-50 hover:bg-emerald-600 hover:text-white hover:translate-y-[-1px] active:translate-y-[1px] shadow-notion-sm transition-all duration-200 flex items-center justify-center text-emerald-600"
                    title="WhatsApp Instant Chat"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Card Footer */}
              <div className="border-t border-black/10 pt-4 flex justify-between items-center text-left font-mono">
                <div>
                  <span className="text-[8px] text-neutral-400 block uppercase font-bold">Operating Core</span>
                  <span className="text-xs font-bold text-black block">SYS_READY</span>
                </div>
                <div className="text-right">
                  <span className="text-[8px] text-neutral-400 block uppercase font-bold">Dossier Access</span>
                  <span className="text-xs font-bold text-black block">GRANTED</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60">
        <span className="text-[9px] font-mono uppercase tracking-widest text-black font-bold">Scroll To Venture</span>
        <motion.div 
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-1.5 h-3.5 rounded bg-black"
        />
      </div>
    </section>
  );
}
