import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { mockDb } from '../db/mockDb';
import { ArrowLeft, ArrowRight, Layers, Sparkles } from 'lucide-react';

export const CategoryDetail: React.FC = () => {
  const { routeParams, navigateTo } = useApp();
  const [categoryName, setCategoryName] = useState('');
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);

  useEffect(() => {
    const slug = routeParams.slug;
    if (slug) {
      // Map slug back to readable category name
      const formattedName = slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      setCategoryName(formattedName);

      // Filter products matching category
      const matched = mockDb.getProducts().filter(p => {
        const pCat = p.category.toLowerCase().replace(/\s+/g, '-');
        const sCat = slug.toLowerCase();
        return pCat === sCat || p.category.toLowerCase().includes(sCat.split('-')[0]);
      });
      setCategoryProducts(matched);
    } else {
      navigateTo('categories');
    }
  }, [routeParams]);

  return (
    <div className="pt-28 pb-24 text-left min-h-[80vh] bg-grid">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Back Link */}
        <button 
          onClick={() => navigateTo('categories')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-accent uppercase tracking-widest mb-10 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to All Categories</span>
        </button>

        {/* Category Header Hero */}
        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-premium mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="flex gap-4 items-center text-left">
            <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center">
              <Layers size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-0.5">Sourcing Vertical</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary tracking-tight leading-none">{categoryName}</h2>
            </div>
          </div>

          <div className="bg-secondary/60 border px-4 py-2 rounded-xl text-xs font-bold text-gray-500">
            {categoryProducts.length} {categoryProducts.length === 1 ? 'Active SKU' : 'Active SKUs'}
          </div>
        </div>

        {/* Products Grid */}
        {categoryProducts.length === 0 ? (
          <div className="bg-white border rounded-3xl p-16 text-center shadow-premium max-w-md mx-auto flex flex-col items-center gap-4">
            <Sparkles size={32} className="text-gray-300 animate-pulse" />
            <h4 className="font-extrabold text-primary text-base">Category Coming Soon</h4>
            <p className="text-xs text-gray-500 font-medium">We are currently seeding bulk stock parameters for this vertical. Check back soon or contact Indore warehouse.</p>
            <button 
              onClick={() => navigateTo('catalog')}
              className="mt-2 bg-primary hover:bg-accent text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Browse Active Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categoryProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => navigateTo('product-detail', { id: p.id })}
                className="bg-white rounded-3xl p-6 border border-gray-100 hover:border-accent/20 hover:shadow-premium group transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative flex items-center justify-center h-56 rounded-2xl bg-secondary/30 mb-6 overflow-hidden border border-gray-50">
                  <img src={p.image} alt={p.name} className="max-h-[160px] object-contain group-hover:scale-105 duration-500 transition-transform mix-blend-multiply" />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[9px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full">
                    MOQ: {p.moq}
                  </div>
                </div>

                <div className="text-left">
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-1">
                    {p.brand}
                  </span>
                  <h4 className="font-extrabold text-base text-primary group-hover:text-accent transition-colors leading-tight mb-2 line-clamp-1">
                    {p.name}
                  </h4>
                  <p className="text-xs text-gray-400 font-semibold mb-4">Packaging: {p.packagingDetails.split(',')[0]}</p>
                  
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 block uppercase leading-none">Starting Rate</span>
                      <span className="text-sm font-extrabold text-primary font-mono">₹{p.priceTiers[p.priceTiers.length - 1].price}</span>
                    </div>
                    
                    <span className="p-2.5 bg-secondary text-primary group-hover:bg-accent group-hover:text-white rounded-xl transition-all duration-300 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
                      <span>View Details</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
