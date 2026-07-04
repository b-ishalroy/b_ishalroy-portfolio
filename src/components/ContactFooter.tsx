import React from 'react';
import { Github, Linkedin, Instagram, MessageCircle, Codepen } from 'lucide-react';
import { playSynthSound } from './EasterEgg';

export default function ContactFooter() {
  return (
    <footer id="contact" className="py-12 px-4 sm:px-6 lg:px-8 bg-cyber-dark border-t border-white/5 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[250px] h-[250px] bg-cyan-glow/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-[12px] font-mono text-gray-400 relative z-10">
        <p className="order-2 sm:order-1 text-center sm:text-left tracking-wide">
          Love from Bishal
        </p>

        <div className="order-1 sm:order-2 flex items-center justify-center gap-4 bg-charcoal-gray/30 border border-white/5 py-2 px-5 rounded-full">
          <a
            id="footer-whatsapp"
            href="https://wa.me/6033501757?text=Hi%20Bishal,%20I'm%20interested%20in%20your%20services!"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playSynthSound('hover')}
            className="text-gray-400 hover:text-emerald-400 transition-colors duration-200"
            title="WhatsApp Chat"
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          <a
            id="footer-github"
            href="https://github.com/b-ishalroy"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playSynthSound('hover')}
            className="text-gray-400 hover:text-white transition-colors duration-200"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            id="footer-linkedin"
            href="https://www.linkedin.com/in/bisharoy2002/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playSynthSound('hover')}
            className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            id="footer-instagram"
            href="https://www.instagram.com/b_ishalroy"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playSynthSound('hover')}
            className="text-gray-400 hover:text-pink-400 transition-colors duration-200"
            title="Instagram Profile"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <a
            id="footer-codepen"
            href="https://codepen.io/b_ishalroy"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playSynthSound('hover')}
            className="text-gray-400 hover:text-yellow-400 transition-colors duration-200"
            title="CodePen Profile"
          >
            <Codepen className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
