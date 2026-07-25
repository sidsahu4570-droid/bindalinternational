import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetail } from './pages/CategoryDetail';
import { CataloguePage } from './pages/CataloguePage';
import { BulkOrderPage } from './pages/BulkOrderPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetail } from './pages/BlogDetail';
import { EnquiryPage } from './pages/EnquiryPage';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsPage } from './pages/TermsPage';
import { ShippingPolicy } from './pages/ShippingPolicy';
import { AdminDashboard } from './pages/Admin/AdminDashboard';

import { 
  X, FileText, ShoppingBag, 
  Phone, MessageSquare, ArrowUp, Inbox 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PublicLayout: React.FC = () => {
  const { 
    currentPage, 
    navigateTo,
    enquiryItems, 
    updateEnquiryQty, 
    removeFromEnquiry, 
    isCartOpen, 
    setCartOpen, 
    toast 
  } = useApp();

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [loading, setLoading] = useState(true);

  // Splash Loading Simulator
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollPercent((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartTotal = enquiryItems.reduce((acc, item) => acc + (item.qty * item.price), 0);

  // Router routing switch
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'catalog':
        return <Catalog />;
      case 'product-detail':
        return <ProductDetail />;
      case 'categories':
        return <CategoriesPage />;
      case 'category-detail':
        return <CategoryDetail />;
      case 'catalogue':
        return <CataloguePage />;
      case 'bulk-order':
        return <BulkOrderPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'blog':
        return <BlogPage />;
      case 'blog-detail':
        return <BlogDetail />;
      case 'enquiry':
        return <EnquiryPage />;
      case 'privacy-policy':
        return <PrivacyPolicy />;
      case 'terms-and-conditions':
        return <TermsPage />;
      case 'shipping-policy':
        return <ShippingPolicy />;
      case 'admin-login':
      case 'admin-dashboard':
        return <AdminDashboard />;
      default:
        return <Home />;
    }
  };

  const isAdminPage = currentPage.startsWith('admin');

  return (
    <div className="flex flex-col min-h-screen relative bg-linen font-sans antialiased">
      
      {/* Ambient Grain texture */}
      <div className="grain-overlay" />

      {/* Splash Logo Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#FAF9F6] z-50 flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-6">
              {/* Brand logo container */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="w-18 h-18 rounded-3xl bg-primary flex items-center justify-center shadow-deep relative overflow-hidden border border-accent/25"
              >
                <motion.div 
                  className="absolute inset-0 bg-accent opacity-0"
                  animate={{ opacity: [0, 0.4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-white font-extrabold text-3xl tracking-tighter relative z-10">B</span>
              </motion.div>

              <div className="text-center">
                <h2 className="font-extrabold text-xs tracking-[0.25em] text-primary uppercase">BINDAL</h2>
                <span className="text-[10px] tracking-[0.35em] text-accent font-bold block uppercase mt-0.5">International</span>
              </div>

              {/* Progress Line */}
              <div className="w-28 h-[1px] bg-secondary rounded-full overflow-hidden relative mt-4">
                <motion.div 
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-accent"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Scroll Indicator */}
      {!isAdminPage && (
        <div 
          className="fixed top-0 left-0 h-[2.5px] bg-accent z-50 transition-all duration-100" 
          style={{ width: `${scrollPercent}%` }} 
        />
      )}

      {/* 1. Header Navbar */}
      {!isAdminPage && <Navbar />}

      {/* 2. Main Page content area */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* 3. Footer */}
      {!isAdminPage && <Footer />}

      {/* 4. Global Floating Contact Widgets */}
      {!isAdminPage && (
        <div className="fixed bottom-6 left-6 z-30 flex flex-col gap-3">
          {/* Quick WhatsApp Link */}
          <a
            href="https://wa.me/919399659779?text=Hello%20Bindal%20International,%20we%20want%20to%20place%20a%20bulk%20enquiry%20sourcing%2520request."
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 group relative"
          >
            <MessageSquare size={20} />
            <span className="absolute left-14 bg-dark text-white text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
              WhatsApp Support
            </span>
          </a>

          {/* Quick Call Link */}
          <a
            href="tel:+919399659779"
            className="w-12 h-12 rounded-full bg-primary hover:bg-accent text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 group relative"
          >
            <Phone size={18} />
            <span className="absolute left-14 bg-dark text-white text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
              Call Agent
            </span>
          </a>
        </div>
      )}

      {/* Scroll to Top */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-white hover:bg-accent text-primary hover:text-white border border-gray-200 shadow-lg flex items-center justify-center transition-all hover:-translate-y-1 z-30"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* 5. Global Toast Popup alerts */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
          >
            <div className={`px-6 py-4.5 rounded-2xl shadow-2xl flex items-center gap-3 border font-semibold text-xs text-left max-w-sm bg-white border-gray-200 text-primary`}>
              <div className={`w-2 h-2 rounded-full shrink-0 ${
                toast.type === 'success' ? 'bg-success animate-ping' :
                toast.type === 'error' ? 'bg-red-500' : 'bg-accent'
              }`} />
              <p className="leading-snug">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. B2B ENQUIRY PREVIEW SIDEBAR DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Dark Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/30 backdrop-blur-xs" 
              onClick={() => setCartOpen(false)} 
            />

            {/* Drawer Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="w-full max-w-md bg-white h-full relative z-10 shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="text-accent" size={18} />
                  <h4 className="font-extrabold text-sm text-primary uppercase tracking-wider">
                    Bulk Enquiry Preview
                  </h4>
                </div>
                <button 
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 hover:bg-secondary rounded-lg text-gray-400 hover:text-primary transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 text-left flex flex-col gap-4">
                {enquiryItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-center text-gray-400 gap-3">
                    <ShoppingBag size={28} />
                    <span className="text-xs font-bold uppercase tracking-wider">Enquiry list is empty</span>
                    <button 
                      onClick={() => {
                        setCartOpen(false);
                        navigateTo('catalog');
                      }}
                      className="text-xs font-bold text-accent hover:underline mt-2"
                    >
                      Browse Bulk Catalog
                    </button>
                  </div>
                ) : (
                  enquiryItems.map((item) => (
                    <div key={item.productId} className="flex gap-3 items-center justify-between border-b border-gray-100 pb-3">
                      <img src={item.image} alt={item.name} className="w-10 h-10 object-contain bg-secondary rounded-lg border border-gray-50" />
                      <div className="flex-1 text-xs">
                        <h5 className="font-bold text-primary line-clamp-1 leading-snug">{item.name}</h5>
                        <span className="font-mono text-[9px] text-gray-400 block mt-0.5">{item.sku}</span>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        {/* Qty count control */}
                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-secondary text-[10px]">
                          <button 
                            onClick={() => updateEnquiryQty(item.productId, Math.max(10, item.qty - 10))}
                            className="px-1.5 py-0.5 hover:bg-gray-200 font-bold"
                          >
                            -
                          </button>
                          <span className="w-9 text-center font-bold">{item.qty}</span>
                          <button 
                            onClick={() => updateEnquiryQty(item.productId, item.qty + 10)}
                            className="px-1.5 py-0.5 hover:bg-gray-200 font-bold"
                          >
                            +
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <span className="text-[10px] font-extrabold text-primary font-mono block">₹{(item.qty * item.price).toLocaleString()}</span>
                          <button 
                            onClick={() => removeFromEnquiry(item.productId)}
                            className="text-[9px] text-red-500 font-semibold hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer */}
              {enquiryItems.length > 0 && (
                <div className="p-5 border-t border-gray-100 bg-secondary/30">
                  <div className="flex justify-between items-center mb-4 text-xs">
                    <span className="font-bold text-gray-400 uppercase">Est. Sourcing Val</span>
                    <span className="text-lg font-extrabold text-primary font-mono">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      navigateTo('enquiry');
                    }}
                    className="w-full bg-primary hover:bg-accent text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-premium hover:shadow-glow"
                  >
                    <Inbox size={14} />
                    <span>Proceed to RFQ Form</span>
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <PublicLayout />
    </AppProvider>
  );
}
