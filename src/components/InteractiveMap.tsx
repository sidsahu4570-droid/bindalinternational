import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Send } from 'lucide-react';

interface Hub {
  id: string;
  name: string;
  x: number; // SVG X coordinate (0-500)
  y: number; // SVG Y coordinate (0-500)
  transitTime: string;
  frequency: string;
  details: string;
}

export const InteractiveMap: React.FC = () => {
  const [activeHub, setActiveHub] = useState<Hub | null>(null);

  // Approximate India coordinates scaled to a 500x500 viewport
  // Indore is approximately at the center: x: 230, y: 270
  const hubs: Hub[] = [
    {
      id: 'indore',
      name: 'Indore Warehouse (HQ)',
      x: 220,
      y: 270,
      transitTime: 'Central Hub',
      frequency: '24/7 Loading Operations',
      details: 'Laxmi Palace, Godown No. 6. 1.5 Lakh Sq.Ft automated storage facility.'
    },
    {
      id: 'mumbai',
      name: 'Mumbai Terminal',
      x: 175,
      y: 340,
      transitTime: '12 - 18 Hours',
      frequency: 'Daily Dispatch (3 Trucks)',
      details: 'Direct routing via NH-3. Fast connection to Nhava Sheva port for imports.'
    },
    {
      id: 'delhi',
      name: 'Delhi NCR Terminal',
      x: 225,
      y: 155,
      transitTime: '18 - 24 Hours',
      frequency: 'Daily Dispatch (2 Trucks)',
      details: 'Direct delivery to FBA hubs in Bilaspur, Luhari, and Sonipat.'
    },
    {
      id: 'bengaluru',
      name: 'Bengaluru Logistics Hub',
      x: 215,
      y: 430,
      transitTime: '36 - 48 Hours',
      frequency: 'Alternate Day Dispatch',
      details: 'Custom e-commerce pre-sorting for South Indian marketplaces.'
    },
    {
      id: 'kolkata',
      name: 'Kolkata Depot',
      x: 375,
      y: 275,
      transitTime: '48 - 60 Hours',
      frequency: 'Twice Weekly Dispatch',
      details: 'Gateway to East and North-East India distribution networks.'
    },
    {
      id: 'guwahati',
      name: 'Guwahati Express Station',
      x: 450,
      y: 230,
      transitTime: '72 Hours',
      frequency: 'Weekly Dispatch',
      details: 'Special mountain-transit secure packing for North-Eastern retail channels.'
    }
  ];

  const centralHub = hubs[0];
  const destinations = hubs.slice(1);

  return (
    <div className="relative w-full h-[550px] bg-dark rounded-3xl overflow-hidden p-8 flex flex-col justify-between text-white bg-grid-dark shadow-2xl">
      
      {/* Header Info */}
      <div className="z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold text-accent uppercase tracking-widest block mb-1">
            Logistics Infrastructure
          </span>
          <h3 className="text-2xl font-extrabold tracking-tight text-white leading-tight">
            Pan-India Dispatch Network
          </h3>
          <p className="text-xs text-gray-400 mt-1 max-w-md">
            Hover over cargo terminals to inspect transit frequencies and shipping times from our central Indore warehouse.
          </p>
        </div>
        
        {/* Legend */}
        <div className="flex items-center gap-6 bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl text-xs font-semibold">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
            <span>Indore Hub (HQ)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/60" />
            <span>Market Delivery Ports</span>
          </div>
        </div>
      </div>

      {/* SVG Map Canvas */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-90">
        <svg viewBox="0 0 500 500" className="w-[90%] h-[90%] max-h-[460px] pointer-events-auto">
          
          {/* Stylized India Outline Shadow/Mesh */}
          {/* Note: Simplified decorative outline of India to keep visual clean & premium */}
          <path
            d="M 220,95 L 245,110 L 235,145 L 205,150 L 195,120 Z 
               M 205,150 L 225,155 L 230,175 L 255,185 L 260,205 L 285,200 L 290,215 L 340,215 L 360,240 L 390,245 L 430,220 L 460,210 L 470,230 L 440,250 L 415,255 L 375,275 L 380,300 L 360,310 L 335,290 L 305,305 L 285,325 L 275,345 L 255,365 L 230,395 L 235,440 L 215,480 L 195,430 L 180,395 L 175,340 L 155,325 L 140,295 L 130,275 L 155,270 L 175,275 L 195,245 L 190,210 L 175,190 L 190,165 Z"
            fill="rgba(255, 255, 255, 0.02)"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="2.5"
            strokeDasharray="4 4"
            className="transition-colors hover:stroke-accent/10 duration-500"
          />

          {/* Shipping Route Vectors */}
          {destinations.map((dest) => {
            // Draw a smooth curved path (quadratic bezier) from Indore to destination
            const startX = centralHub.x;
            const startY = centralHub.y;
            const endX = dest.x;
            const endY = dest.y;
            
            // Calculate a control point shifted slightly sideways for curve curvature
            const midX = (startX + endX) / 2 + (startY - endY) * 0.15;
            const midY = (startY + endY) / 2 - (endX - startX) * 0.15;
            
            const pathData = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;
            
            return (
              <g key={`route-${dest.id}`}>
                {/* Background static route line */}
                <path
                  d={pathData}
                  fill="none"
                  stroke="rgba(255, 106, 0, 0.15)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                
                {/* Animated pulsing path line */}
                <motion.path
                  d={pathData}
                  fill="none"
                  stroke="url(#accentGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="10 40"
                  animate={{ strokeDashoffset: [-50, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3 + Math.random() * 2,
                    ease: 'linear'
                  }}
                />
              </g>
            );
          })}

          {/* Linear Gradient for Shipping Pulses */}
          <defs>
            <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6A00" stopOpacity="0" />
              <stop offset="50%" stopColor="#FF6A00" stopOpacity="1" />
              <stop offset="100%" stopColor="#FF9E53" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Central Hub Pin (Indore) */}
          <g transform={`translate(${centralHub.x}, ${centralHub.y})`} className="cursor-pointer pointer-events-auto" onMouseEnter={() => setActiveHub(centralHub)}>
            <circle r="14" fill="rgba(255, 106, 0, 0.2)" className="animate-ping duration-1000" />
            <circle r="7" fill="#FF6A00" stroke="#FFFFFF" strokeWidth="2.5" className="shadow-glow" />
            <circle r="3.5" fill="#FFFFFF" />
          </g>

          {/* Destination Hub Pins */}
          {destinations.map((dest) => (
            <g
              key={`pin-${dest.id}`}
              transform={`translate(${dest.x}, ${dest.y})`}
              className="cursor-pointer pointer-events-auto group"
              onMouseEnter={() => setActiveHub(dest)}
            >
              <circle r="10" fill="rgba(255, 255, 255, 0.05)" className="group-hover:fill-accent/15 group-hover:scale-125 transition-all duration-300" />
              <circle r="4" fill="rgba(255,255,255,0.7)" stroke="#0F172A" strokeWidth="1.5" className="group-hover:fill-accent group-hover:stroke-white transition-all duration-300" />
            </g>
          ))}

        </svg>
      </div>

      {/* Floating Info Drawer */}
      <div className="z-10 mt-auto flex items-end justify-between w-full h-[100px]">
        <AnimatePresence mode="wait">
          {activeHub ? (
            <motion.div
              key={activeHub.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full md:w-[420px] bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 flex gap-3 shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                <Navigation size={18} className="rotate-45" />
              </div>
              <div className="w-full text-left">
                <div className="flex justify-between items-start">
                  <h4 className="font-extrabold text-sm text-white">{activeHub.name}</h4>
                  {activeHub.id !== 'indore' && (
                    <span className="text-[10px] bg-accent/10 border border-accent/20 text-accent font-extrabold px-2 py-0.5 rounded-full uppercase">
                      {activeHub.transitTime}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-gray-400 font-semibold mt-1">{activeHub.frequency}</p>
                <p className="text-[10px] text-gray-500 mt-1.5 leading-snug">{activeHub.details}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              className="text-xs text-gray-500 font-medium italic select-none"
            >
              Hover over points on the map to visualize logistic connections...
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Contact Button */}
        <div className="hidden sm:block">
          <a
            href="https://wa.me/919399659779"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 bg-white/5 hover:bg-accent border border-white/10 hover:border-accent hover:text-white rounded-xl text-xs font-semibold tracking-wide uppercase transition-all duration-300 flex items-center gap-2"
          >
            <span>Live Dispatch Support</span>
            <Send size={12} />
          </a>
        </div>
      </div>
      
    </div>
  );
};
