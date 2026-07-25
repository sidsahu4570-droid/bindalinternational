import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, Eye, Heart, 
  CheckCircle, Trophy, Users, ChevronRight, ChevronLeft 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useApp();
  const [activeMilestone, setActiveMilestone] = useState(0);

  const values = [
    { title: 'Consistent Quality', desc: 'Every shipment undergoes strict checking procedures at our Indore central sorting lines before cargo pickup.', icon: <CheckCircle size={18} /> },
    { title: 'Absolute Transparency', desc: 'No hidden freight markups. Tiered price lists and carton specs are calculated upfront.', icon: <Trophy size={18} /> },
    { title: 'Supply Chain Continuity', desc: 'We maintain deep storage volumes of top-selling items to ensure resellers never run out of inventory.', icon: <Compass size={18} /> },
    { title: 'FBA Prepping Compliance', desc: 'Strict adherence to Amazon and Flipkart packaging requirements protects reseller accounts from compliance strikes.', icon: <Users size={18} /> }
  ];

  const milestones = [
    { year: '2021', title: 'Foundation in Indore', desc: 'Bindal International initialized bulk storage operations at Sadhu Vasvani Nagar, serving local MP retailers.' },
    { year: '2023', title: 'National Cargo Handoffs', desc: 'Partnered with Safexpress and BlueDart to dispatch consolidations to Maharashtra, Gujarat, and South India.' },
    { year: '2024', title: 'FBA Prep Lab Integration', desc: 'Added dedicated automated barcoding and PVC shrink-wrap lines to cater directly to e-commerce resellers.' },
    { year: '2026', title: 'Premium Sourcing Portal', desc: 'Launched the central RFQ Enquiry Engine to service over 10,000+ B2B buyers across India.' }
  ];

  const galleryItems = [
    {
      title: "Godown No. 6 Sorting Lines",
      desc: "Our primary 8,000 sq.ft facility in Indore handling daily receipt and category inspections.",
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Consolidation Packaging Dock",
      desc: "Items are packed in double-walled cartons with shockproof foam padding before freight handoff.",
      img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "E-commerce FBA Prep Desk",
      desc: "Staff printing individual ASIN barcodes, FNSKU labeling, and preparing carton weight logs.",
      img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-gradient-to-b from-[#FAFAFA] to-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Title Header */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Corporate Profile
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            About Bindal International
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Discover the central India B2B supply infrastructure scaling retail reselling networks across the nation.
          </p>
        </div>

        {/* 1. Founder Msg & Story */}
        <div className="bg-white border border-gray-150 rounded-3xl p-8 shadow-premium mb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-left">
            <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">Director's Message</span>
            <h3 className="text-2xl font-extrabold text-primary mb-4 leading-tight">Consistent Supply, Reliable Quality</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium mb-6">
              "At Bindal International, we realized that the biggest hurdle for e-commerce sellers and regional wholesalers in India is not getting sales, but securing a consistent, quality-compliant supply of products. Standard imports carry long transit delays and unpredictability.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed font-medium mb-6">
              By maintaining a centralized bulk warehouse in Indore, Madhya Pradesh, we act as the buffer stock repository. We buy in massive volumes directly from manufacturers, absorb the shipping timelines, verify unit quality, and feed them to our reseller network with low MOQs and clean tax invoices."
            </p>
            <span className="font-bold text-primary block">- Amit Bindal, Managing Director</span>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Bindal International</span>
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[4/3] bg-secondary flex items-center justify-center border border-gray-50 shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600" 
              alt="Director Meeting"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 2. Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-premium text-left flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent/5 text-accent flex items-center justify-center shrink-0">
              <Eye size={20} />
            </div>
            <div>
              <h4 className="font-extrabold text-base text-primary mb-2">Our Vision</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                To build India's most reliable and technologically advanced central wholesale distribution network, enabling retail brands and marketplace resellers to source high-margin commodities instantly.
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-premium text-left flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
              <Heart size={20} />
            </div>
            <div>
              <h4 className="font-extrabold text-base text-primary mb-2">Our Mission</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                To eliminate sourcing barriers for small and medium enterprises by offering low MOQs, clean GST invoicing, pre-shipment quality screening, and rapid logistics shipping from our central Indore warehouse.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Core Values */}
        <div className="bg-white border border-gray-150 rounded-3xl p-8 shadow-premium mb-20">
          <h3 className="font-extrabold text-lg text-primary tracking-tight mb-8 text-center uppercase tracking-wider">Our Core Business Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <div key={idx} className="bg-[#FAFAFA] border border-gray-100 p-5 rounded-2xl text-left">
                <div className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center mb-4">
                  {v.icon}
                </div>
                <h4 className="font-extrabold text-sm text-primary mb-2">{v.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Horizontal Interactive Timeline */}
        <div className="bg-white border border-gray-155 rounded-3xl p-8 shadow-premium mb-20 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/2 rounded-full blur-xl" />
          
          <h3 className="font-extrabold text-lg text-primary tracking-tight mb-10 pb-2 border-b border-gray-50 uppercase tracking-wider">Enterprise Milestones</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative pb-6">
            {/* Timeline horizontal trace line */}
            <div className="hidden md:block absolute top-[28px] left-8 right-8 h-[2px] bg-secondary/80 z-0" />
            
            {milestones.map((m, idx) => {
              const isActive = activeMilestone === idx;
              
              return (
                <div 
                  key={idx} 
                  onMouseEnter={() => setActiveMilestone(idx)}
                  className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left cursor-pointer group"
                >
                  {/* Node Circle */}
                  <div className={`w-[14px] h-[14px] rounded-full border-4 transition-all duration-300 ${
                    isActive 
                      ? 'bg-accent border-accent scale-125 shadow-glow' 
                      : 'bg-white border-gray-300 group-hover:border-accent'
                  }`} />

                  <span className={`text-xs font-mono font-extrabold mt-4 block ${
                    isActive ? 'text-accent' : 'text-gray-400'
                  }`}>
                    {m.year}
                  </span>
                  
                  <h4 className="font-extrabold text-sm text-primary mt-1.5 mb-1 group-hover:text-accent transition-colors leading-tight">
                    {m.title}
                  </h4>
                  
                  <p className="text-xs text-gray-500 leading-relaxed font-medium mt-1">
                    {m.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Warehouse Infrastructure Gallery (Apple-Photography grids) */}
        <div className="bg-white border border-gray-150 rounded-3xl p-8 shadow-premium text-left">
          <h3 className="font-extrabold text-lg text-primary tracking-tight mb-3">Warehouse & Sorting Infrastructure</h3>
          <p className="text-xs text-gray-500 font-medium mb-8">A visual tour of our central logistics facilities in Sadhu Vasvani Nagar, Indore.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryItems.map((item, idx) => (
              <div key={idx} className="group flex flex-col gap-3">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-secondary border border-gray-100 shadow-sm relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[8px] font-extrabold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                    Indore godown 6
                  </div>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-primary mb-1 group-hover:text-accent transition-colors">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
