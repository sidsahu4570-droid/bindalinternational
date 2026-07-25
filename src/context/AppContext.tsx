import React, { createContext, useContext, useState, useEffect } from 'react';
import { EnquiryItem, Product, Notification } from '../types';
import { mockDb } from '../db/mockDb';

interface AppContextType {
  currentPage: string;
  routeParams: Record<string, string>;
  navigateTo: (page: string, params?: Record<string, string>) => void;
  
  // B2B Bulk Enquiry List
  enquiryItems: EnquiryItem[];
  addToEnquiry: (product: Product, qty: number) => void;
  removeFromEnquiry: (productId: string) => void;
  updateEnquiryQty: (productId: string, qty: number) => void;
  clearEnquiry: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  
  // Admin Session
  isAdmin: boolean;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  
  // Notifications
  notifications: Notification[];
  refreshNotifications: () => void;
  markNotificationRead: (id: string) => void;
  
  // Toast notifications
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [routeParams, setRouteParams] = useState<Record<string, string>>({});
  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Parse Hash Route (e.g. #/products or #/product/prod-1)
  const parseHash = () => {
    const hash = window.location.hash || '#/';
    const cleanHash = hash.replace(/^#/, '');
    const [pathname, queryStr] = cleanHash.split('?');
    
    const params: Record<string, string> = {};
    if (queryStr) {
      const searchParams = new URLSearchParams(queryStr);
      searchParams.forEach((val, key) => {
        params[key] = val;
      });
    }
    
    const segments = pathname.split('/').filter(Boolean);
    let matchedPage = 'home';
    
    if (segments.length === 0) {
      matchedPage = 'home';
    } else if (segments[0] === 'products') {
      matchedPage = 'catalog';
    } else if (segments[0] === 'product' && segments[1]) {
      matchedPage = 'product-detail';
      params.id = segments[1];
    } else if (segments[0] === 'categories') {
      matchedPage = 'categories';
    } else if (segments[0] === 'category' && segments[1]) {
      matchedPage = 'category-detail';
      params.slug = segments[1];
    } else if (segments[0] === 'catalogue') {
      matchedPage = 'catalogue';
    } else if (segments[0] === 'about') {
      matchedPage = 'about';
    } else if (segments[0] === 'contact') {
      matchedPage = 'contact';
    } else if (segments[0] === 'bulk-order') {
      matchedPage = 'bulk-order';
    } else if (segments[0] === 'enquiry') {
      matchedPage = 'enquiry';
    } else if (segments[0] === 'blog') {
      if (segments[1]) {
        matchedPage = 'blog-detail';
        params.slug = segments[1];
      } else {
        matchedPage = 'blog';
      }
    } else if (segments[0] === 'privacy-policy') {
      matchedPage = 'privacy-policy';
    } else if (segments[0] === 'terms-and-conditions') {
      matchedPage = 'terms-and-conditions';
    } else if (segments[0] === 'shipping-policy') {
      matchedPage = 'shipping-policy';
    } else if (segments[0] === 'admin-login') {
      matchedPage = 'admin-login';
    } else if (segments[0] === 'admin-dashboard') {
      matchedPage = 'admin-dashboard';
    } else {
      matchedPage = 'home';
    }
    
    setCurrentPage(matchedPage);
    setRouteParams(params);
  };

  useEffect(() => {
    parseHash();
    window.addEventListener('hashchange', parseHash);
    
    const savedCart = localStorage.getItem('bi_enquiry_cart');
    if (savedCart) {
      setEnquiryItems(JSON.parse(savedCart));
    }
    
    const savedAdmin = localStorage.getItem('bi_admin_auth');
    if (savedAdmin === 'true') {
      setIsAdmin(true);
    }
    
    setNotifications(mockDb.getNotifications());
    
    return () => {
      window.removeEventListener('hashchange', parseHash);
    };
  }, []);

  const navigateTo = (page: string, params?: Record<string, string>) => {
    let hashPath = '/';
    const cleanParams = params ? { ...params } : {};
    
    if (page === 'catalog') {
      hashPath = '/products';
    } else if (page === 'product-detail' && cleanParams.id) {
      hashPath = `/product/${cleanParams.id}`;
      delete cleanParams.id;
    } else if (page === 'categories') {
      hashPath = '/categories';
    } else if (page === 'category-detail' && cleanParams.slug) {
      hashPath = `/category/${cleanParams.slug}`;
      delete cleanParams.slug;
    } else if (page === 'catalogue') {
      hashPath = '/catalogue';
    } else if (page === 'about') {
      hashPath = '/about';
    } else if (page === 'contact') {
      hashPath = '/contact';
    } else if (page === 'bulk-order') {
      hashPath = '/bulk-order';
    } else if (page === 'enquiry') {
      hashPath = '/enquiry';
    } else if (page === 'blog') {
      hashPath = '/blog';
    } else if (page === 'blog-detail' && cleanParams.slug) {
      hashPath = `/blog/${cleanParams.slug}`;
      delete cleanParams.slug;
    } else if (page === 'privacy-policy') {
      hashPath = '/privacy-policy';
    } else if (page === 'terms-and-conditions') {
      hashPath = '/terms-and-conditions';
    } else if (page === 'shipping-policy') {
      hashPath = '/shipping-policy';
    } else if (page === 'admin-login') {
      hashPath = '/admin-login';
    } else if (page === 'admin-dashboard') {
      hashPath = '/admin-dashboard';
    }
    
    let hash = `#${hashPath}`;
    if (Object.keys(cleanParams).length > 0) {
      const queryStr = new URLSearchParams(cleanParams).toString();
      hash += `?${queryStr}`;
    }
    
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Enquiry Cart operations
  const addToEnquiry = (product: Product, qty: number) => {
    setEnquiryItems(prev => {
      const existing = prev.find(item => item.productId === product.id);
      let updated: EnquiryItem[];
      
      const price = product.priceTiers[0].price; // Default to first tier price
      
      if (existing) {
        updated = prev.map(item => 
          item.productId === product.id 
            ? { ...item, qty: item.qty + qty }
            : item
        );
      } else {
        updated = [...prev, {
          productId: product.id,
          name: product.name,
          sku: product.sku,
          qty: qty,
          price: price,
          image: product.image
        }];
      }
      
      // Recalculate tiered prices based on item qty
      const fullyUpdated = updated.map(item => {
        const prod = mockDb.getProducts().find(p => p.id === item.productId);
        if (prod) {
          let activePrice = prod.priceTiers[0].price;
          const sortedTiers = [...prod.priceTiers].sort((a, b) => b.minQty - a.minQty);
          const matchingTier = sortedTiers.find(tier => item.qty >= tier.minQty);
          if (matchingTier) {
            activePrice = matchingTier.price;
          }
          return { ...item, price: activePrice };
        }
        return item;
      });
      
      localStorage.setItem('bi_enquiry_cart', JSON.stringify(fullyUpdated));
      return fullyUpdated;
    });
    
    showToast(`Added ${qty} units of ${product.name} to Enquiry List`, 'success');
  };

  const removeFromEnquiry = (productId: string) => {
    setEnquiryItems(prev => {
      const updated = prev.filter(item => item.productId !== productId);
      localStorage.setItem('bi_enquiry_cart', JSON.stringify(updated));
      return updated;
    });
    showToast('Removed from bulk enquiry list', 'info');
  };

  const updateEnquiryQty = (productId: string, qty: number) => {
    setEnquiryItems(prev => {
      const updated = prev.map(item => {
        if (item.productId === productId) {
          const prod = mockDb.getProducts().find(p => p.id === productId);
          let activePrice = item.price;
          if (prod) {
            const sortedTiers = [...prod.priceTiers].sort((a, b) => b.minQty - a.minQty);
            const matchingTier = sortedTiers.find(tier => qty >= tier.minQty);
            if (matchingTier) {
              activePrice = matchingTier.price;
            }
          }
          return { ...item, qty, price: activePrice };
        }
        return item;
      });
      localStorage.setItem('bi_enquiry_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const clearEnquiry = () => {
    setEnquiryItems([]);
    localStorage.removeItem('bi_enquiry_cart');
  };

  // Admin auth
  const loginAdmin = (password: string): boolean => {
    if (password === 'admin123' || password === 'bindal2026') {
      setIsAdmin(true);
      localStorage.setItem('bi_admin_auth', 'true');
      showToast('Welcome, Bindal International Admin', 'success');
      navigateTo('admin-dashboard');
      return true;
    }
    showToast('Invalid Access Code', 'error');
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    localStorage.removeItem('bi_admin_auth');
    showToast('Administrator logged out', 'info');
    navigateTo('home');
  };

  const refreshNotifications = () => {
    setNotifications(mockDb.getNotifications());
  };

  const markNotificationRead = (id: string) => {
    mockDb.markNotificationRead(id);
    refreshNotifications();
  };

  return (
    <AppContext.Provider value={{
      currentPage,
      routeParams,
      navigateTo,
      enquiryItems,
      addToEnquiry,
      removeFromEnquiry,
      updateEnquiryQty,
      clearEnquiry,
      isCartOpen,
      setCartOpen,
      isAdmin,
      loginAdmin,
      logoutAdmin,
      notifications,
      refreshNotifications,
      markNotificationRead,
      toast,
      showToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
