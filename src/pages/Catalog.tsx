import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { mockDb } from '../db/mockDb';
import { 
  Search, SlidersHorizontal, ArrowUpDown, 
  ShoppingBag, Check, X, HelpCircle 
} from 'lucide-react';

export const Catalog: React.FC = () => {
  const { navigateTo, addToEnquiry, routeParams, showToast } = useApp();
  
  // Products Lists
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxMoq, setMaxMoq] = useState(200);
  const [sortBy, setSortBy] = useState<'name' | 'price-asc' | 'price-desc' | 'moq-asc'>('name');

  // Compare tray state
  const [compareItems, setCompareItems] = useState<Product[]>([]);
  const [isCompareOpen, setCompareOpen] = useState(false);

  // Pagination state
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const activeProducts = mockDb.getProducts();
    setProducts(activeProducts);

    // Initial filter from query params
    const catParam = routeParams.category;
    if (catParam) {
      setSelectedCategory(catParam);
    }
  }, [routeParams]);

  // Filtering engine
  useEffect(() => {
    let result = [...products];

    // Autocomplete Search
    if (search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.sku.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase().split(' ')[0]));
    }

    // Brand
    if (selectedBrand !== 'All') {
      result = result.filter(p => p.brand === selectedBrand);
    }

    // MOQ
    result = result.filter(p => p.moq <= maxMoq);

    // Sorting
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.priceTiers[a.priceTiers.length - 1].price - b.priceTiers[b.priceTiers.length - 1].price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.priceTiers[b.priceTiers.length - 1].price - a.priceTiers[a.priceTiers.length - 1].price);
    } else if (sortBy === 'moq-asc') {
      result.sort((a, b) => a.moq - b.moq);
    }

    setFilteredProducts(result);
  }, [products, search, selectedCategory, selectedBrand, maxMoq, sortBy]);

  // Reset pagination on filter change
  useEffect(() => {
    setPage(1);
  }, [search, selectedCategory, selectedBrand, maxMoq, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  // Compare handlers
  const toggleCompare = (product: Product) => {
    setCompareItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      if (prev.length >= 3) {
        showToast('You can compare a maximum of 3 products at a time.', 'error');
        return prev;
      }
      setCompareOpen(true);
      return [...prev, product];
    });
  };

  const categories = ['All', 'Daily Utility', 'Kitchen Products', 'Home Essentials', 'Storage', 'Electronics', 'Beauty'];
  const brands = ['All', 'HydroSmart', 'Lumio', 'SpaceLock', 'ClayWare', 'AeroMist', 'LuxBrush'];

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-blueprint">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* Title Header */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-[10px] font-mono font-extrabold text-accent uppercase tracking-[0.25em] block mb-2">
            Wholesale Catalog
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight uppercase">
            Explore Wholesale Stock
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Browse our Central India logistics catalog featuring real-time MOQ parameters, box weights, and tiered rates.
          </p>
        </div>

        {/* Catalog layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 1. FILTER SIDEBAR (LEFT) */}
          <aside className="lg:col-span-3 glass-panel rounded-3xl p-6.5 text-left flex flex-col gap-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-150">
              <span className="text-[10px] font-mono font-extrabold text-primary uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-accent" />
                <span>Filters</span>
              </span>
              <button 
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('All');
                  setSelectedBrand('All');
                  setMaxMoq(200);
                  setSortBy('name');
                }}
                className="text-[9px] font-bold text-accent hover:underline uppercase"
              >
                Clear All
              </button>
            </div>

            {/* Category selection */}
            <div>
              <label className="text-[9px] font-mono font-extrabold text-gray-400 uppercase tracking-widest block mb-2.5">Category</label>
              <div className="flex flex-col gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs font-semibold py-1.5 px-3 rounded-lg text-left transition-all ${
                      selectedCategory === cat
                        ? 'bg-primary text-white font-bold'
                        : 'text-gray-500 hover:bg-secondary/60'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand selection */}
            <div>
              <label className="text-[9px] font-mono font-extrabold text-gray-400 uppercase tracking-widest block mb-2.5">Brand Source</label>
              <div className="flex flex-col gap-2">
                {brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`text-xs font-semibold py-1.5 px-3 rounded-lg text-left transition-all ${
                      selectedBrand === b
                        ? 'bg-primary text-white font-bold'
                        : 'text-gray-500 hover:bg-secondary/60'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* MOQ filter slider */}
            <div>
              <div className="flex justify-between text-[9px] font-mono font-extrabold text-gray-400 uppercase tracking-widest mb-2">
                <span>Max MOQ</span>
                <span className="text-primary font-mono">{maxMoq} Units</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={maxMoq}
                onChange={(e) => setMaxMoq(parseInt(e.target.value))}
                className="w-full accent-accent cursor-pointer"
              />
            </div>
          </aside>

          {/* 2. CATALOG PRODUCTS GRID (RIGHT) */}
          <div className="lg:col-span-9 flex flex-col gap-8">
            
            {/* Toolbar search & sort */}
            <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              {/* Search */}
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="Search products, SKU codes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-secondary/60 border border-gray-150 rounded-xl py-2 pl-9 pr-4 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                />
                <Search size={13} className="absolute left-3 top-3 text-gray-400" />
              </div>

              {/* Sort */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end text-xs">
                <span className="text-gray-400 font-semibold flex items-center gap-1">
                  <ArrowUpDown size={13} />
                  <span>Sort By:</span>
                </span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="bg-secondary/60 border border-gray-150 rounded-xl py-2 px-3 text-xs font-bold text-primary focus:outline-none cursor-pointer"
                >
                  <option value="name">Alphabetical</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="moq-asc">MOQ: Low to High</option>
                </select>
              </div>
            </div>

            {/* Products Feed */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-gray-150 rounded-3xl p-16 text-center shadow-premium flex flex-col items-center gap-3 max-w-sm mx-auto">
                <ShoppingBag size={28} className="text-gray-300 animate-pulse" />
                <h4 className="font-extrabold text-primary text-base">No Products Found</h4>
                <p className="text-xs text-gray-500 font-medium">Try broadening your search keywords or resetting category filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {paginatedProducts.map((p) => {
                  const isComparing = compareItems.some(item => item.id === p.id);
                  
                  return (
                    <div 
                      key={p.id}
                      className="bg-white rounded-3xl p-5 border border-gray-150 hover:border-accent/25 hover:shadow-premium group transition-all duration-500 cursor-pointer flex flex-col justify-between reflection-shimmer"
                    >
                      <div 
                        onClick={() => navigateTo('product-detail', { id: p.id })}
                        className="relative flex items-center justify-center h-48 rounded-2xl bg-secondary/30 mb-5 overflow-hidden border border-gray-100"
                      >
                        <img src={p.image} alt={p.name} className="max-h-[140px] object-contain group-hover:scale-103 transition-transform duration-500 mix-blend-multiply" />
                        
                        {/* MOQ badge */}
                        <div className="absolute top-3 left-3 bg-primary text-white text-[8px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md">
                          MOQ: {p.moq}
                        </div>
                      </div>

                      <div className="text-left">
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <span className="text-[9px] font-bold text-accent uppercase tracking-widest block">{p.brand}</span>
                          <span className="text-[9px] font-mono text-gray-400 font-bold">{p.sku}</span>
                        </div>
                        
                        <h4 
                          onClick={() => navigateTo('product-detail', { id: p.id })}
                          className="font-extrabold text-sm text-primary group-hover:text-accent transition-colors leading-tight mb-2 line-clamp-1"
                        >
                          {p.name}
                        </h4>
                        
                        {/* Micro specs */}
                        <p className="text-[10px] text-gray-400 font-semibold mb-4 leading-normal">
                          Box Qty: {p.packagingDetails.split(',')[0]} | Material: {p.material}
                        </p>
                        
                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                          <div>
                            <span className="text-[9px] font-bold text-gray-400 block uppercase leading-none">Starting Rate</span>
                            <span className="text-xs font-bold text-primary font-mono">₹{p.priceTiers[p.priceTiers.length - 1].price}</span>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCompare(p);
                              }}
                              className={`p-1.5 border rounded-lg text-[9px] font-bold uppercase transition-all ${
                                isComparing 
                                  ? 'bg-accent/10 border-accent/25 text-accent' 
                                  : 'bg-white border-gray-200 text-gray-500 hover:border-accent hover:text-accent'
                              }`}
                              title="Compare Specifications"
                            >
                              {isComparing ? 'Compared' : 'Compare'}
                            </button>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                addToEnquiry(p, p.moq);
                              }}
                              className="p-1.5 bg-primary hover:bg-accent text-white rounded-lg text-[9px] font-bold uppercase tracking-wider transition-colors"
                            >
                              Enquire
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12 pt-6 border-t border-gray-150">
                <button
                  disabled={page === 1}
                  onClick={() => {
                    setPage(p => Math.max(p - 1, 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 border border-gray-200 hover:border-accent text-[10px] font-bold uppercase rounded-xl transition-all disabled:opacity-40 disabled:pointer-events-none bg-white text-gray-600 cursor-pointer"
                >
                  Prev
                </button>
                
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(pNum => (
                    <button
                      key={pNum}
                      onClick={() => {
                        setPage(pNum);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-7 h-7 rounded-lg text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                        page === pNum
                          ? 'bg-primary border-primary text-white'
                          : 'bg-white border-gray-200 hover:border-accent text-gray-500'
                      }`}
                    >
                      {pNum}
                    </button>
                  ))}
                </div>

                <button
                  disabled={page === totalPages}
                  onClick={() => {
                    setPage(p => Math.min(p + 1, totalPages));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 border border-gray-200 hover:border-accent text-[10px] font-bold uppercase rounded-xl transition-all disabled:opacity-40 disabled:pointer-events-none bg-white text-gray-600 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}

          </div>

        </div>

        {/* 3. PRODUCT COMPARISON TRAY (BOTTOM DRAWER) */}
        {isCompareOpen && compareItems.length > 0 && (
          <div className="fixed inset-x-0 bottom-0 z-35 bg-white border-t border-gray-200 shadow-deep p-6 animate-in slide-in-from-bottom duration-300">
            <div className="max-w-7xl mx-auto flex flex-col gap-5">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <ShoppingBag size={14} className="text-accent" />
                  <span>Specification Compare Desk ({compareItems.length}/3)</span>
                </span>
                
                <div className="flex gap-4">
                  <button 
                    onClick={() => setCompareItems([])}
                    className="text-[10px] font-bold text-red-500 hover:underline uppercase"
                  >
                    Clear All
                  </button>
                  <button onClick={() => setCompareOpen(false)} className="p-1 text-gray-500 hover:text-red-500">
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Comparison columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                {compareItems.map((item) => (
                  <div key={item.id} className="bg-secondary/40 border border-gray-150 rounded-2xl p-4.5 relative text-xs flex flex-col justify-between">
                    <button 
                      onClick={() => toggleCompare(item)}
                      className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                    >
                      <X size={14} />
                    </button>

                    <div>
                      <div className="flex gap-2.5 items-center mb-4">
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-contain bg-white rounded-lg border border-gray-50" />
                        <div>
                          <h5 className="font-bold text-primary line-clamp-1 leading-snug">{item.name}</h5>
                          <span className="text-[8px] text-gray-400 font-bold block mt-0.5">{item.sku}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 font-semibold text-gray-500">
                        <div className="flex justify-between border-b border-gray-50 py-1">
                          <span>Material:</span>
                          <span className="text-primary font-bold">{item.material}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-50 py-1">
                          <span>Dimensions:</span>
                          <span className="text-primary font-bold">{item.dimensions}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-50 py-1">
                          <span>Box Weight:</span>
                          <span className="text-primary font-bold">{item.weight}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-50 py-1">
                          <span>MOQ Limit:</span>
                          <span className="text-primary font-bold">{item.moq} Units</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>Rate (1000+):</span>
                          <span className="text-primary font-bold font-mono">₹{item.priceTiers[item.priceTiers.length - 1].price}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => navigateTo('product-detail', { id: item.id })}
                      className="w-full bg-primary hover:bg-accent text-white py-2 rounded-xl font-bold uppercase tracking-wider text-[9px] transition-colors mt-4 text-center"
                    >
                      View Full Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
