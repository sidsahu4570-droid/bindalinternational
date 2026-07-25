import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, Download, Send, ChevronLeft, ChevronRight, CheckCircle, Sparkles } from 'lucide-react';
import { mockDb } from '../db/mockDb';

export const CataloguePage: React.FC = () => {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [page, setPage] = useState(1);

  const catalogues = [
    { name: 'Consolidated Wholesale Catalogue', size: '5.2 MB', pages: 32, updated: 'July 2026' },
    { name: 'Kitchen & Dining Collection', size: '1.8 MB', pages: 12, updated: 'July 2026' },
    { name: 'Home Organization & Space Savers', size: '2.1 MB', pages: 14, updated: 'July 2026' },
    { name: 'Smart Gadgets & Electric Utilities', size: '2.6 MB', pages: 16, updated: 'July 2026' },
    { name: 'Festival Gifts & Corporate Gifting', size: '3.1 MB', pages: 20, updated: 'July 2026' }
  ];

  const pagePreviews = [
    {
      title: "Title Page - Bindal International",
      content: (
        <div className="h-full flex flex-col items-center justify-center p-6 bg-primary text-white text-center rounded-2xl relative overflow-hidden select-none">
          <div className="absolute top-1/10 left-1/10 w-40 h-40 bg-accent/20 rounded-full blur-2xl" />
          <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-6">
            <span className="text-white font-extrabold text-2xl">B</span>
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight uppercase leading-none">Bindal International</h3>
          <span className="text-[10px] tracking-[0.25em] font-semibold text-accent block uppercase mt-1">Wholesale Catalogue</span>
          <div className="h-[2px] w-24 bg-white/20 my-6" />
          <p className="text-xs text-gray-400 max-w-[280px] leading-relaxed">
            India's Trusted B2B Wholesale Partner supplying retailers, reselling networks, Amazon, and Flipkart sellers.
          </p>
          <div className="absolute bottom-6 text-[10px] text-gray-500 font-mono">Indore Hub • Version 2026.2</div>
        </div>
      )
    },
    {
      title: "Index & Hot Selling Commodities",
      content: (
        <div className="h-full flex flex-col justify-between p-6 bg-white text-primary text-left rounded-2xl border border-gray-150 select-none">
          <div>
            <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-2">Section 01</span>
            <h4 className="text-lg font-extrabold border-b border-gray-100 pb-2 mb-4 text-primary">Table of Contents</h4>
            <div className="flex flex-col gap-3 text-xs text-gray-500 font-semibold">
              <div className="flex justify-between"><span>01. Home & Kitchen Organizers</span><span className="font-mono">Page 3-8</span></div>
              <div className="flex justify-between"><span>02. Smart Daily Utilities</span><span className="font-mono">Page 9-14</span></div>
              <div className="flex justify-between"><span>03. Space Saving Storage Bags</span><span className="font-mono">Page 15-20</span></div>
              <div className="flex justify-between"><span>04. LED Lighting & Electronics</span><span className="font-mono">Page 21-26</span></div>
            </div>
          </div>
          <div className="bg-secondary/40 rounded-xl p-3.5 flex gap-2.5 items-center">
            <Sparkles size={16} className="text-accent flex-shrink-0" />
            <span className="text-[10px] text-gray-500 font-medium">All items inside are fully compliant with standard 18% GST tax invoices.</span>
          </div>
        </div>
      )
    },
    {
      title: "Product Sheet: Daily Utility Smart Flasks",
      content: (
        <div className="h-full flex flex-col justify-between p-6 bg-white text-primary text-left rounded-2xl border border-gray-150 select-none">
          <div className="flex gap-4 items-center">
            <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=300" alt="Flask" className="w-20 h-20 object-contain bg-secondary rounded-lg" />
            <div>
              <span className="text-[9px] font-bold text-accent uppercase font-mono block">SKU: BI-WF-001</span>
              <h5 className="font-extrabold text-sm text-primary line-clamp-1 leading-snug">Smart Vacuum Flask LED</h5>
              <span className="text-xs font-bold text-gray-500 block mt-1">Starting Rate: ₹195 <span className="text-[9px] font-normal">(1000+ Units)</span></span>
            </div>
          </div>
          
          <div className="border-t border-gray-150 pt-3 flex flex-col gap-2 text-[10px] text-gray-500 font-medium">
            <div className="flex justify-between"><span>Minimum Order Qty (MOQ):</span><span className="font-bold text-primary">50 Units</span></div>
            <div className="flex justify-between"><span>Standard Carton Packaging:</span><span className="font-bold text-primary">100 Units / Box</span></div>
            <div className="flex justify-between"><span>Transit Dispatch Velocity:</span><span className="font-bold text-success">Within 24 Hours</span></div>
          </div>

          <div className="text-center text-[9px] font-bold uppercase tracking-widest text-accent bg-accent/5 py-1.5 rounded-lg">
            Request Quote Code: WF-001
          </div>
        </div>
      )
    }
  ];

  const handleDownload = (catName: string) => {
    showToast(`Assembling pdf tables for: ${catName}...`, 'info');
    setTimeout(() => {
      const prods = mockDb.getProducts();
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(prods, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `${catName.replace(/\s+/g, '_')}_Catalogue.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(`${catName} downloaded!`, 'success');
    }, 1500);
  };

  const handleEmailRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    mockDb.addNotification(
      'Wholesale Catalog Requested',
      `Buyer requested wholesale PDF catalogue link at ${email}.`,
      'enquiry'
    );
    mockDb.addAuditLog('Catalogue Email Sent', `Dispatched catalogue links to ${email}`);
    setSuccess(true);
    showToast('Catalog links dispatched to your email!', 'success');
  };

  return (
    <div className="pt-28 pb-20 text-left min-h-screen relative bg-paper">
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* Title Header */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Wholesale Catalogues
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Download Bulk Price Catalogue
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Review detailed carton weights, volumetric packaging dimensions, and bulk quantity tiers in our latest PDF price sheets.
          </p>
        </div>

        {/* Flipbook and Email Card row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* LEFT: Premium Flipbook viewer mock */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div className="w-full max-w-sm aspect-[4/3] bg-[#E2E8F0] rounded-3xl p-5 border border-gray-150 shadow-premium flex items-center justify-center relative">
              
              {/* Render Page preview content */}
              <div className="w-full h-full bg-white rounded-2xl shadow-sm transition-all duration-300">
                {pagePreviews[page - 1]?.content}
              </div>

              {/* Navigation overlays */}
              <div className="absolute inset-x-0 bottom-8 flex justify-between px-10">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 bg-primary hover:bg-accent text-white rounded-full transition-colors disabled:bg-gray-300 shadow-md cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="text-[10px] font-bold text-gray-400 bg-white border px-3.5 py-1.5 rounded-full">
                  Page {page} of {pagePreviews.length}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(pagePreviews.length, p + 1))}
                  disabled={page === pagePreviews.length}
                  className="p-2 bg-primary hover:bg-accent text-white rounded-full transition-colors disabled:bg-gray-300 shadow-md cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
              </div>

              {/* Top tag */}
              <div className="absolute top-8 right-8 bg-white/95 border px-2.5 py-1 rounded-lg text-[9px] font-bold text-gray-500 flex items-center gap-1">
                <BookOpen size={10} className="text-accent" />
                <span>FLIPBOOK PREVIEW</span>
              </div>
            </div>

            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-4">
              Click navigation nodes to inspect catalog layout preview
            </p>
          </div>

          {/* RIGHT: Direct Email dispatch & WhatsApp request */}
          <div className="lg:col-span-5 bg-white border border-gray-150 p-8 rounded-3xl shadow-premium text-left">
            <h3 className="font-extrabold text-lg text-primary tracking-tight mb-3">Catalogue Dispatch</h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6">
              Enter your email below to instantly receive links to download our category-wise pricing excels and consolidated brochures.
            </p>

            {success ? (
              <div className="bg-success/5 border border-success/15 rounded-2xl p-5 text-center flex flex-col items-center gap-2 mb-6">
                <CheckCircle className="text-success" size={24} />
                <h4 className="font-bold text-sm text-primary">Catalogues Sent!</h4>
                <p className="text-[11px] text-gray-400">Please check your inbox (and spam folder) for the sourcing links.</p>
              </div>
            ) : (
              <form onSubmit={handleEmailRequest} className="flex flex-col gap-4 mb-6">
                <input
                  type="email"
                  required
                  placeholder="name@businessname.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#FAFAFA] border border-gray-150 rounded-xl py-3 px-4 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                />
                
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-accent text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Send size={13} />
                  <span>Send Catalogue Links</span>
                </button>
              </form>
            )}

            <div className="h-[1px] bg-gray-150 w-full mb-6" />

            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-3">Prefer WhatsApp?</span>
            
            <a
              href="https://wa.me/919399659779?text=Hello%20Bindal%20International,%20please%20send%20your%20latest%20wholesale%20catalogue%20PDF%20sheets."
              target="_blank"
              rel="noreferrer"
              className="w-full bg-white border border-gray-200 hover:border-success/30 hover:bg-success/5 hover:text-success py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <Send size={13} />
              <span>Get Catalogue on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Categories Catalogue list */}
        <div className="bg-white border border-gray-150 rounded-3xl p-8 shadow-premium text-left">
          <h3 className="font-extrabold text-lg text-primary tracking-tight mb-6 pb-2 border-b border-gray-50 flex items-center gap-2">
            <BookOpen size={18} className="text-accent" />
            <span>Category-Specific Catalogues</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {catalogues.map((cat, idx) => (
              <div 
                key={idx} 
                className="bg-[#FAFAFA] border border-gray-100 rounded-2xl p-5 hover:bg-white hover:border-accent/15 hover:shadow-premium transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-bold text-primary text-sm leading-tight line-clamp-2 h-10 mb-2">{cat.name}</h4>
                  <div className="flex gap-4 text-[10px] text-gray-400 font-bold uppercase mb-6">
                    <span>Size: {cat.size}</span>
                    <span>•</span>
                    <span>Pages: {cat.pages}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-150 pt-4">
                  <span className="text-[9px] text-gray-400 font-semibold">Updated: {cat.updated}</span>
                  
                  <button
                    onClick={() => handleDownload(cat.name)}
                    className="p-2 bg-primary hover:bg-accent text-white rounded-lg transition-colors flex items-center gap-1 text-[10px] font-bold uppercase cursor-pointer"
                  >
                    <Download size={12} />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
