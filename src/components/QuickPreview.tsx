import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { X, ShoppingBag, ArrowRight, Download, Check } from 'lucide-react';

interface QuickPreviewProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickPreview: React.FC<QuickPreviewProps> = ({ product, onClose }) => {
  const { addToEnquiry, navigateTo, showToast } = useApp();
  const [qty, setQty] = useState(product ? product.moq : 1);

  if (!product) return null;

  // Handle addition
  const handleAdd = () => {
    if (qty < product.moq) {
      showToast(`Minimum order quantity for this item is ${product.moq} units.`, 'error');
      return;
    }
    addToEnquiry(product, qty);
    onClose();
  };

  // Find active unit price based on qty
  const getActivePrice = () => {
    let activePrice = product.priceTiers[0].price;
    const sortedTiers = [...product.priceTiers].sort((a, b) => b.minQty - a.minQty);
    const matchingTier = sortedTiers.find(tier => qty >= tier.minQty);
    if (matchingTier) {
      activePrice = matchingTier.price;
    }
    return activePrice;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Box */}
      <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row z-10 max-h-[90vh] md:max-h-[85vh] animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-secondary hover:bg-red-50 hover:text-red-500 rounded-full transition-colors z-20 text-gray-500"
        >
          <X size={18} />
        </button>

        {/* Left Side: Product Image & Badges */}
        <div className="w-full md:w-1/2 bg-secondary relative flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-gray-100">
          <img 
            src={product.image} 
            alt={product.name}
            className="max-h-[300px] md:max-h-[400px] object-contain rounded-2xl mix-blend-multiply transition-transform hover:scale-105 duration-500"
          />
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            <span className="bg-primary text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
              {product.category}
            </span>
            {product.trending && (
              <span className="bg-accent text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                Hot Seller
              </span>
            )}
          </div>
          <div className="absolute bottom-6 left-6 text-xs font-semibold text-gray-500">
            SKU: <span className="text-primary font-bold">{product.sku}</span>
          </div>
        </div>

        {/* Right Side: Details & Actions */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-1">
              {product.brand}
            </span>
            <h3 className="font-extrabold text-2xl text-primary leading-tight mb-2">
              {product.name}
            </h3>
            
            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-5">
              <div className="flex text-amber-400 text-sm">★ ★ ★ ★ ★</div>
              <span className="text-xs font-bold text-gray-500">({product.rating})</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Price Tiers Table */}
            <div className="bg-secondary rounded-2xl p-4.5 mb-6">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 mb-3">
                Tiered Wholesale Pricing
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {product.priceTiers.map((tier, index) => (
                  <div 
                    key={index}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      qty >= tier.minQty && (index === product.priceTiers.length - 1 || qty < product.priceTiers[index + 1].minQty)
                        ? 'border-accent bg-accent/5 text-accent font-bold scale-102'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    <div className="text-[10px] font-semibold text-gray-500">{tier.minQty}+ Units</div>
                    <div className="text-sm font-extrabold mt-0.5">₹{tier.price}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Minimum Order Alert */}
            <div className="flex items-center justify-between text-xs font-bold mb-4">
              <span className="text-gray-500 uppercase tracking-wide">Min. Order Qty (MOQ):</span>
              <span className="text-primary bg-primary/5 px-2.5 py-1 rounded-md">{product.moq} Units</span>
            </div>

            {/* Config details */}
            <div className="grid grid-cols-2 gap-4 text-xs mb-6 text-gray-600">
              <div>
                <span className="font-bold block text-gray-500">Packaging:</span>
                <span>{product.packagingDetails.split(',')[0]}</span>
              </div>
              <div>
                <span className="font-bold block text-gray-500">Material:</span>
                <span>{product.material}</span>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div>
            {/* Quantity Selector */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Select Qty:</span>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-secondary">
                <button 
                  onClick={() => setQty(Math.max(product.moq, qty - 10))}
                  className="px-3 py-1.5 font-bold hover:bg-gray-200 transition-colors text-gray-600 text-sm"
                >
                  -10
                </button>
                <button 
                  onClick={() => setQty(Math.max(product.moq, qty - 1))}
                  className="px-2 py-1.5 font-bold hover:bg-gray-200 transition-colors text-gray-600 text-sm"
                >
                  -
                </button>
                <input 
                  type="number" 
                  value={qty}
                  min={product.moq}
                  onChange={(e) => setQty(Math.max(product.moq, parseInt(e.target.value) || product.moq))}
                  className="w-16 text-center font-bold text-sm bg-transparent focus:outline-none"
                />
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="px-2 py-1.5 font-bold hover:bg-gray-200 transition-colors text-gray-600 text-sm"
                >
                  +
                </button>
                <button 
                  onClick={() => setQty(qty + 10)}
                  className="px-3 py-1.5 font-bold hover:bg-gray-200 transition-colors text-gray-600 text-sm"
                >
                  +10
                </button>
              </div>
              
              <div className="ml-auto text-right">
                <span className="text-[10px] font-bold text-gray-400 uppercase block leading-none">Est. Unit Price</span>
                <span className="text-lg font-extrabold text-primary">₹{getActivePrice()}</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-3.5">
              <button
                onClick={handleAdd}
                className="bg-primary hover:bg-accent text-white py-3 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={14} />
                <span>Enquire Bulk</span>
              </button>
              
              <button
                onClick={() => {
                  navigateTo('product-detail', { id: product.id });
                  onClose();
                }}
                className="bg-secondary hover:bg-gray-200 text-primary py-3 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                <span>Full Details</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
