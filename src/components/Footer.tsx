import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { mockDb } from '../db/mockDb';

export const Footer: React.FC = () => {
  const { navigateTo, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    
    mockDb.addNotification(
      'New Catalogue Request',
      `Email: ${email} signed up for wholesale catalogues.`,
      'system'
    );
    mockDb.addAuditLog('Catalogue Subscription', `Registered ${email} for catalogue mailer.`);
    
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed! Check your email for catalogues soon.', 'success');
  };

  return (
    <footer className="bg-concrete text-gray-300 pt-32 pb-16 border-t border-gray-900 relative overflow-hidden text-left">
      
      {/* Massive BINDAL Background logo text */}
      <div className="absolute bottom-0 left-0 right-0 select-none pointer-events-none opacity-2 z-0 overflow-hidden leading-none mb-[-2vw]">
        <h2 className="font-extrabold text-[22vw] text-white/50 tracking-tighter text-center uppercase">
          BINDAL
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20 relative z-10">
        
        {/* Company Summary (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6 text-left">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <span className="text-white font-extrabold text-xl tracking-tighter">B</span>
            </div>
            <div>
              <h2 className="font-extrabold text-lg tracking-tight text-white leading-none">
                BINDAL
              </h2>
              <span className="text-[10px] tracking-[0.25em] font-semibold text-accent block uppercase mt-0.5">
                International
              </span>
            </div>
          </div>
          
          <p className="text-xs text-gray-400 leading-relaxed font-semibold">
            India's trusted B2B wholesale partner. Supplying high-quality wholesale products across India for retailers, resellers, distributors, and e-commerce businesses.
          </p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-3 items-center">
            <CheckCircle2 className="text-success flex-shrink-0" size={16} />
            <div className="text-[11px] font-semibold">
              <h4 className="font-bold text-white leading-tight">GST Invoicing Enabled</h4>
              <p className="text-gray-400">Claim 18% Input Tax Credit on all purchases.</p>
            </div>
          </div>
        </div>

        {/* Categories (2 columns) */}
        <div className="lg:col-span-2 text-left">
          <h3 className="text-white font-mono text-[10px] uppercase tracking-wider mb-6 pb-2 border-b border-gray-900">
            Sourcing Niches
          </h3>
          <ul className="flex flex-col gap-3.5 text-xs">
            <li><button onClick={() => navigateTo('category-detail', { slug: 'kitchen-products' })} className="text-gray-400 hover:text-accent font-semibold transition-colors">Kitchen Products</button></li>
            <li><button onClick={() => navigateTo('category-detail', { slug: 'electronics' })} className="text-gray-400 hover:text-accent font-semibold transition-colors">Electronics</button></li>
            <li><button onClick={() => navigateTo('category-detail', { slug: 'daily-utility' })} className="text-gray-400 hover:text-accent font-semibold transition-colors">Daily Utility</button></li>
            <li><button onClick={() => navigateTo('category-detail', { slug: 'storage' })} className="text-gray-400 hover:text-accent font-semibold transition-colors">Storage & Organizers</button></li>
            <li><button onClick={() => navigateTo('category-detail', { slug: 'beauty' })} className="text-gray-400 hover:text-accent font-semibold transition-colors">Beauty & Cosmetics</button></li>
          </ul>
        </div>

        {/* Quick Links (2 columns) */}
        <div className="lg:col-span-2 text-left">
          <h3 className="text-white font-mono text-[10px] uppercase tracking-wider mb-6 pb-2 border-b border-gray-900">
            Corporate Links
          </h3>
          <ul className="flex flex-col gap-3.5 text-xs text-left">
            <li><button onClick={() => navigateTo('catalog')} className="text-gray-400 hover:text-accent font-semibold transition-colors">Products</button></li>
            <li><button onClick={() => navigateTo('categories')} className="text-gray-400 hover:text-accent font-semibold transition-colors">Categories</button></li>
            <li><button onClick={() => navigateTo('catalogue')} className="text-gray-400 hover:text-accent font-semibold transition-colors">Catalogue</button></li>
            <li><button onClick={() => navigateTo('bulk-order')} className="text-gray-400 hover:text-accent font-semibold transition-colors">Bulk Orders</button></li>
            <li><button onClick={() => navigateTo('about')} className="text-gray-400 hover:text-accent font-semibold transition-colors">About Us</button></li>
            <li><button onClick={() => navigateTo('contact')} className="text-gray-400 hover:text-accent font-semibold transition-colors">Contact</button></li>
          </ul>
        </div>

        {/* Contact & Newsletter (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6 text-left">
          <div>
            <h3 className="text-white font-mono text-[10px] uppercase tracking-wider mb-6 pb-2 border-b border-gray-900">
              Corporate Office
            </h3>
            <div className="flex flex-col gap-3 text-xs text-gray-400">
              <div className="flex gap-2.5 items-start">
                <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <span className="font-semibold leading-relaxed">
                  Laxmi Palace, Godown No. 6,<br />
                  Sadhu Vasvani Nagar, Near Malwa Aata Chakki,<br />
                  Indore, Madhya Pradesh - 452001
                </span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <a href="tel:+919399659779" className="hover:text-accent font-mono font-bold transition-colors">
                  +91 93996 59779
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-mono text-[10px] uppercase tracking-wider mb-3">
              Request Latest Catalogues
            </h4>
            {subscribed ? (
              <div className="text-xs text-success font-semibold flex items-center gap-1.5 py-2">
                <CheckCircle2 size={14} />
                <span>Request registered!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex h-10 border border-gray-700 rounded-xl overflow-hidden focus-within:border-accent transition-all duration-300">
                <input
                  type="email"
                  placeholder="Enter email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent text-xs px-3 focus:outline-none w-full text-white placeholder-gray-500 font-semibold"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-accent text-white px-4 border-l border-gray-700 hover:border-accent transition-all flex items-center justify-center cursor-pointer"
                >
                  <Send size={12} />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Under footer */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-wider relative z-10">
        <p>© 2026 Bindal International. All Rights Reserved. B2B Wholesale Sourcing.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <button onClick={() => navigateTo('privacy-policy')} className="hover:text-accent transition-colors">Privacy Policy</button>
          <button onClick={() => navigateTo('terms-and-conditions')} className="hover:text-accent transition-colors">Terms</button>
          <button onClick={() => navigateTo('shipping-policy')} className="hover:text-accent transition-colors">Shipping Policy</button>
          <span className="text-gray-400">GSTIN: 23AAAAA1111A1Z1</span>
          <button onClick={() => navigateTo('admin-login')} className="hover:text-accent transition-colors border-l border-gray-900 pl-4">Admin Login</button>
        </div>
      </div>
    </footer>
  );
};
