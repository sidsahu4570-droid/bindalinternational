import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldAlert, Sparkles, Navigation } from 'lucide-react';

export const HeroWarehouse: React.FC = () => {
  return (
    <div className="relative w-full aspect-[5/4] flex items-center justify-center select-none max-w-lg mx-auto">
      
      {/* 1. Ambient Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-gradient(circle, rgba(255,106,0,0.05) 0%, transparent 70%) pointer-events-none animate-pulse-glow" />

      {/* 2. Stylized Logistics Network Map (Indore Pulses) */}
      <svg viewBox="0 0 400 350" className="w-full h-full opacity-30 pointer-events-none">
        {/* India boundaries simulation */}
        <path 
          d="M150 50 C180 30, 220 20, 240 40 C260 60, 280 80, 290 100 C300 120, 310 150, 320 180 C330 210, 310 240, 280 270 C250 300, 210 320, 180 330 C150 340, 120 320, 100 290 C80 260, 90 220, 100 180 C110 140, 120 70, 150 50 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-gray-300"
        />

        {/* Dispatch routes from Indore (Center) */}
        {/* Indore coordinate node roughly at (190, 210) */}
        
        {/* Route to Mumbai */}
        <motion.path 
          d="M 190 210 Q 150 220 140 250" 
          fill="none" 
          stroke="#FF6A00" 
          strokeWidth="1.5"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        />
        
        {/* Route to Delhi */}
        <motion.path 
          d="M 190 210 Q 180 140 195 100" 
          fill="none" 
          stroke="#FF6A00" 
          strokeWidth="1.5"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
        />

        {/* Route to Bengaluru */}
        <motion.path 
          d="M 190 210 Q 210 270 200 300" 
          fill="none" 
          stroke="#FF6A00" 
          strokeWidth="1.5"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
        />

        {/* Route to Kolkata */}
        <motion.path 
          d="M 190 210 Q 260 210 290 190" 
          fill="none" 
          stroke="#FF6A00" 
          strokeWidth="1.5"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
        />

        {/* Pulsing Indore warehouse node */}
        <circle cx="190" cy="210" r="6" fill="#FF6A00" />
        <motion.circle 
          cx="190" 
          cy="210" 
          r="15" 
          fill="none" 
          stroke="#FF6A00" 
          strokeWidth="1"
          animate={{ scale: [1, 2], opacity: [0.6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
        />

        {/* Destination Nodes */}
        <circle cx="140" cy="250" r="3.5" fill="#111111" />
        <circle cx="195" cy="100" r="3.5" fill="#111111" />
        <circle cx="200" cy="300" r="3.5" fill="#111111" />
        <circle cx="290" cy="190" r="3.5" fill="#111111" />
      </svg>

      {/* 3. Floating 3D-style Warehouse Cube (Custom CSS/SVG render) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute w-56 h-56 flex items-center justify-center pointer-events-none"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-2xl">
          {/* Isometric Box Drawing */}
          {/* Top Face */}
          <polygon points="60,20 100,40 60,60 20,40" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.75" />
          <line x1="60" y1="20" x2="60" y2="60" stroke="#FF6A00" strokeWidth="0.5" opacity="0.3" />
          
          {/* Left Face */}
          <polygon points="20,40 60,60 60,100 20,80" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.75" />
          
          {/* Right Face */}
          <polygon points="60,60 100,40 100,80 60,100" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="0.75" />
          
          {/* Internal logistics route grid */}
          <path d="M40,50 L80,30" stroke="#E2E8F0" strokeWidth="0.5" />
          <path d="M40,70 L80,50" stroke="#E2E8F0" strokeWidth="0.5" />

          {/* Sourcing Arrow logo */}
          <path d="M54,42 L66,36 L66,48 L54,54 Z" fill="#FF6A00" opacity="0.8" />
        </svg>
      </motion.div>

      {/* 4. Floating Glassmorphic Trust Panel */}
      <motion.div
        initial={{ x: 60, y: 40, opacity: 0 }}
        animate={{ x: 50, y: 60, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute bottom-1/10 left-1/10 glass-panel rounded-2xl p-4 shadow-premium flex items-center gap-3.5 max-w-[200px]"
      >
        <div className="w-9 h-9 rounded-xl bg-success/10 text-success flex items-center justify-center shrink-0">
          <CheckCircle2 size={16} />
        </div>
        <div className="text-left">
          <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block">Dispatch Check</span>
          <h4 className="font-extrabold text-xs text-primary leading-tight">99.4% On Time</h4>
          <span className="text-[8px] text-gray-400 block font-semibold mt-0.5">Safexpress Logistics</span>
        </div>
      </motion.div>

      {/* 5. Floating Glassmorphic Product Card Preview */}
      <motion.div
        initial={{ x: -60, y: -40, opacity: 0 }}
        animate={{ x: -50, y: -60, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute top-1/10 right-1/10 glass-panel rounded-2xl p-3.5 shadow-premium flex items-center gap-3 max-w-[190px]"
      >
        <img 
          src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=150" 
          alt="Product" 
          className="w-10 h-10 object-contain rounded-lg bg-secondary/80 mix-blend-multiply"
        />
        <div className="text-left">
          <span className="text-[8px] font-bold text-accent uppercase tracking-widest block">Daily Utility</span>
          <h4 className="font-extrabold text-[10px] text-primary leading-tight line-clamp-1">Smart Flask LED</h4>
          <span className="text-[9px] text-gray-400 font-bold block mt-0.5">MOQ: 50 Units</span>
        </div>
      </motion.div>

      {/* 6. Floating Coordinates Pin */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="absolute top-1/3 left-1/4 glass-panel rounded-xl py-2 px-3 shadow-premium flex items-center gap-1.5"
      >
        <Navigation size={10} className="text-accent transform rotate-45" />
        <span className="text-[9px] font-mono font-extrabold text-primary">INDORE HUB</span>
      </motion.div>

    </div>
  );
};
