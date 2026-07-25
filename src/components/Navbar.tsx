import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Menu, X, FileText, Lock, Phone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentPage, navigateTo, enquiryItems, setCartOpen, isAdmin } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    navigateTo(path);
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: 'home' },
    { name: 'Products', path: 'catalog' },
    { name: 'Categories', path: 'categories' },
    { name: 'Bulk Orders', path: 'bulk-order' },
    { name: 'Catalogue', path: 'catalogue' },
    { name: 'About Us', path: 'about' },
    { name: 'Contact', path: 'contact' },
    { name: 'Blogs', path: 'blog' },
  ];

  const getIsActive = (linkPath: string) => {
    if (linkPath === 'home' && currentPage === 'home') return true;
    if (linkPath === 'catalog' && currentPage === 'catalog') return true;
    if (linkPath === 'categories' && (currentPage === 'categories' || currentPage === 'category-detail')) return true;
    if (linkPath === 'bulk-order' && currentPage === 'bulk-order') return true;
    if (linkPath === 'catalogue' && currentPage === 'catalogue') return true;
    if (linkPath === 'about' && currentPage === 'about') return true;
    if (linkPath === 'contact' && currentPage === 'contact') return true;
    if (linkPath === 'blog' && (currentPage === 'blog' || currentPage === 'blog-detail')) return true;
    return false;
  };

  const isDarkTheme = !scrolled && currentPage === 'home';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-45 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-premium py-4 border-b border-white/20'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => navigateTo('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center transition-all duration-500 group-hover:bg-accent group-hover:rotate-12 border border-white/5">
            <span className="text-white font-extrabold text-xl tracking-tighter">B</span>
          </div>
          <div className="text-left">
            <h1 className={`font-extrabold text-lg tracking-tight leading-none group-hover:text-accent transition-colors ${
              isDarkTheme ? 'text-white' : 'text-primary'
            }`}>
              BINDAL
            </h1>
            <span className={`text-[10px] tracking-[0.25em] font-semibold block uppercase mt-0.5 ${
              isDarkTheme ? 'text-gray-400' : 'text-gray-500'
            }`}>
              International
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.path)}
              className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 relative py-1 hover:text-accent ${
                getIsActive(link.path)
                  ? 'text-accent font-extrabold'
                  : isDarkTheme
                    ? 'text-white/80 hover:text-white font-medium'
                    : 'text-primary/70 hover:text-primary font-medium'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Quick Call */}
          <a
            href="tel:+919399659779"
            className={`flex items-center gap-2 text-xs font-bold transition-colors ${
              isDarkTheme ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-accent'
            }`}
          >
            <Phone size={14} className="text-accent" />
            <span>+91 93996 59779</span>
          </a>

          {/* Admin Panel Access */}
          <button
            onClick={() => navigateTo(isAdmin ? 'admin-dashboard' : 'admin-login')}
            className={`p-2.5 rounded-xl border transition-all duration-300 ${
              isAdmin
                ? 'bg-success/10 border-success/20 text-success hover:bg-success/20'
                : isDarkTheme
                  ? 'bg-white/5 border-white/10 text-white/80 hover:bg-white hover:text-accent'
                  : 'bg-secondary border-gray-200 text-gray-600 hover:border-accent hover:text-accent'
            }`}
            title={isAdmin ? "Admin Console" : "Admin Login"}
          >
            <Lock size={16} />
          </button>

          {/* B2B Enquiry List */}
          <button
            onClick={() => navigateTo('enquiry')}
            className="relative px-5 py-2.5 bg-primary hover:bg-accent text-white rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-500 flex items-center gap-2 shadow-premium hover:shadow-glow hover:-translate-y-0.5 border border-white/5"
          >
            <FileText size={14} />
            <span>Bulk Enquiry</span>
            {enquiryItems.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-white font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {enquiryItems.length}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex xl:hidden items-center gap-4">
          {/* Cart Icon for Mobile */}
          <button
            onClick={() => navigateTo('enquiry')}
            className="relative p-2.5 bg-primary text-white rounded-xl"
          >
            <FileText size={16} />
            {enquiryItems.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-white font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white">
                {enquiryItems.length}
              </span>
            )}
          </button>

          {/* Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2.5 border rounded-xl ${
              isDarkTheme
                ? 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                : 'bg-secondary border-gray-200 text-primary hover:bg-gray-150'
            }`}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-100 py-6 px-6 shadow-xl flex flex-col gap-5 xl:hidden animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.path)}
                className="text-left text-xs font-bold uppercase tracking-wider py-2.5 border-b border-gray-50 text-primary hover:text-accent transition-colors"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-3 border-t border-gray-100 text-left">
            <a
              href="tel:+919399659779"
              className="flex items-center gap-3 text-xs font-bold text-gray-700 py-2"
            >
              <Phone size={16} className="text-accent" />
              <span>Call +91 93996 59779</span>
            </a>

            <button
              onClick={() => {
                navigateTo(isAdmin ? 'admin-dashboard' : 'admin-login');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 text-xs font-bold text-gray-700 py-2"
            >
              <Lock size={16} className="text-accent" />
              <span>Admin Console</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
