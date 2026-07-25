import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { mockDb } from '../db/mockDb';
import { ArrowLeft, ShoppingBag, Send, ShieldAlert, FileDown, RefreshCw } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { routeParams, navigateTo, addToEnquiry, showToast } = useApp();
  const [product, setProduct] = useState<Product | null>(null);
  
  // 360 Rotation View States
  const [rotationIndex, setRotationIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentRotation = useRef(0);

  // General state
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'packaging' | 'shipping'>('specs');

  useEffect(() => {
    const prodId = routeParams.id;
    if (prodId) {
      const found = mockDb.getProducts().find(p => p.id === prodId);
      if (found) {
        setProduct(found);
        setQty(found.moq);
        setRotationIndex(0);
      } else {
        navigateTo('catalog');
      }
    } else {
      navigateTo('catalog');
    }
  }, [routeParams]);

  if (!product) return null;

  // 360 drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
    currentRotation.current = rotationIndex;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX.current;
    const sensitivity = 15;
    const frameCount = product.images.length;
    let frameOffset = Math.floor(deltaX / sensitivity);
    let newIndex = (currentRotation.current - frameOffset) % frameCount;
    if (newIndex < 0) newIndex = frameCount + newIndex;
    setRotationIndex(newIndex);
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startX.current = e.touches[0].clientX;
    currentRotation.current = rotationIndex;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX.current;
    const sensitivity = 10;
    const frameCount = product.images.length;
    let frameOffset = Math.floor(deltaX / sensitivity);
    let newIndex = (currentRotation.current - frameOffset) % frameCount;
    if (newIndex < 0) newIndex = frameCount + newIndex;
    setRotationIndex(newIndex);
  };

  const getActivePrice = () => {
    let activePrice = product.priceTiers[0].price;
    const sortedTiers = [...product.priceTiers].sort((a, b) => b.minQty - a.minQty);
    const matchingTier = sortedTiers.find(tier => qty >= tier.minQty);
    if (matchingTier) {
      activePrice = matchingTier.price;
    }
    return activePrice;
  };

  const handleAdd = () => {
    if (qty < product.moq) {
      showToast(`Minimum order quantity is ${product.moq} units.`, 'error');
      return;
    }
    addToEnquiry(product, qty);
  };

  const downloadSpecsPdf = () => {
    showToast(`Generating specification PDF...`, 'info');
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(product.specifications, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `SpecSheet_${product.sku}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(`Specification sheet downloaded!`, 'success');
    }, 1500);
  };

  const relatedProducts = mockDb.getProducts()
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="pt-24 pb-20 text-left bg-gradient-to-b from-[#FAF9F6] to-[#FFFFFF] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Back Link */}
        <button 
          onClick={() => navigateTo('catalog')}
          className="inline-flex items-center gap-2 text-[10px] font-mono font-extrabold text-gray-400 hover:text-accent uppercase tracking-widest mb-10 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Catalog</span>
        </button>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* LEFT: 360 drag frame */}
          <div className="lg:col-span-6 flex flex-col items-center">
            
            {/* Viewer Box */}
            <div 
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseUpOrLeave}
              className="relative w-full h-[450px] glass-panel rounded-3xl overflow-hidden flex items-center justify-center p-8 cursor-grab active:cursor-grabbing select-none"
            >
              <img 
                src={product.images[rotationIndex] || product.image} 
                alt={product.name} 
                className="max-h-[340px] object-contain rounded-2xl mix-blend-multiply pointer-events-none transition-all duration-300"
              />
              
              <div className="absolute bottom-6 left-0 w-full text-center flex items-center justify-center gap-2 text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                <RefreshCw size={12} className="animate-spin duration-3000" />
                <span>Drag horizontally to rotate 360°</span>
              </div>

              <div className="absolute top-6 right-6 bg-white/90 border border-white/60 px-3 py-1.5 rounded-xl text-[9px] font-mono font-bold text-gray-500">
                FRAME: {rotationIndex + 1}
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex gap-2.5 mt-4">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setRotationIndex(index)}
                  className={`w-14 h-14 rounded-xl border p-1 bg-white transition-all overflow-hidden ${
                    rotationIndex === index ? 'border-accent shadow-sm scale-105' : 'border-gray-200 opacity-60'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-contain mix-blend-multiply" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Specs & Sticky Checkout widget */}
          <div className="lg:col-span-6 flex flex-col justify-between text-left">
            <div>
              <span className="text-[10px] font-mono font-extrabold text-accent uppercase tracking-widest block mb-1">
                {product.brand}
              </span>
              <h1 className="font-extrabold text-3xl lg:text-4xl text-primary tracking-tight leading-tight mb-4 uppercase">
                {product.name}
              </h1>

              {/* SKU SKU */}
              <div className="flex items-center gap-4 text-[10px] font-mono font-bold mb-6 text-gray-400 border-b border-gray-150 pb-4">
                <span>SKU: <span className="text-primary font-mono">{product.sku}</span></span>
                <span>•</span>
                <span>Category: <span className="text-primary uppercase">{product.category}</span></span>
                <span>•</span>
                <span className="text-success font-semibold">Available Stock</span>
              </div>

              <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-medium mb-8">
                {product.description}
              </p>

              {/* Tiered rates table */}
              <div className="bg-white border border-gray-150 rounded-3xl p-6 mb-6 shadow-premium text-left">
                <h4 className="font-mono text-[9px] uppercase tracking-wider text-gray-400 mb-4">
                  B2B Quantity Price Breakdowns
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {product.priceTiers.map((tier, index) => (
                    <div 
                      key={index}
                      className={`p-3 rounded-2xl border transition-all ${
                        qty >= tier.minQty && (index === product.priceTiers.length - 1 || qty < product.priceTiers[index + 1].minQty)
                          ? 'border-accent bg-accent/5 text-accent font-bold scale-102 shadow-sm'
                          : 'border-gray-255 bg-secondary/50 text-gray-600'
                      }`}
                    >
                      <div className="text-[9px] font-mono font-bold text-gray-400 uppercase">{tier.minQty}+ Units</div>
                      <div className="text-base font-extrabold mt-1 font-mono">₹{tier.price}</div>
                      <div className="text-[9px] text-gray-400 mt-0.5 leading-none">Per unit rate</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* MOQ Warnings */}
              <div className="flex gap-3 items-center bg-amber-50 border border-amber-100 p-4 rounded-2xl mb-8">
                <ShieldAlert className="text-amber-500 flex-shrink-0" size={18} />
                <p className="text-xs text-amber-800 font-semibold leading-relaxed">
                  Bulk sourcing constraint: Minimum order quantity (MOQ) of <span className="underline">{product.moq}</span> units required.
                </p>
              </div>
            </div>

            {/* Sticky Action card */}
            <div className="bg-secondary/40 border border-gray-150 rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wide block mb-1.5">Configure Quantity</span>
                  <div className="flex items-center border border-gray-205 rounded-xl overflow-hidden bg-white text-xs">
                    <button 
                      onClick={() => setQty(Math.max(product.moq, qty - 10))}
                      className="px-3.5 py-2 font-bold hover:bg-gray-100 transition-colors text-gray-600"
                    >
                      -10
                    </button>
                    <button 
                      onClick={() => setQty(Math.max(product.moq, qty - 1))}
                      className="px-2.5 py-2 font-bold hover:bg-gray-100 transition-colors text-gray-600"
                    >
                      -
                    </button>
                    <input 
                      type="number" 
                      value={qty}
                      min={product.moq}
                      onChange={(e) => setQty(Math.max(product.moq, parseInt(e.target.value) || product.moq))}
                      className="w-16 text-center font-bold bg-transparent focus:outline-none"
                    />
                    <button 
                      onClick={() => setQty(qty + 1)}
                      className="px-2.5 py-2 font-bold hover:bg-gray-100 transition-colors text-gray-600"
                    >
                      +
                    </button>
                    <button 
                      onClick={() => setQty(qty + 10)}
                      className="px-3.5 py-2 font-bold hover:bg-gray-100 transition-colors text-gray-600"
                    >
                      +10
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[9px] font-mono font-bold text-gray-400 uppercase block mb-0.5">Est. Sourcing Price</span>
                  <span className="text-2xl font-extrabold text-primary font-mono">₹{(qty * getActivePrice()).toLocaleString()}</span>
                  <span className="text-[10px] text-gray-400 block font-semibold mt-0.5">(₹{getActivePrice()}/unit)</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleAdd}
                    className="flex-1 bg-primary hover:bg-accent text-white py-4 px-6 rounded-2xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-premium hover:shadow-glow hover:-translate-y-0.5 cursor-pointer"
                  >
                    <ShoppingBag size={14} />
                    <span>Request Bulk Quote</span>
                  </button>
                  
                  <a
                    href={`https://wa.me/919399659779?text=Hello%20Bindal%20International,%20I%20am%20interested%20in%20sourcing%20${qty}%20units%20of%20${product.name}%20(SKU:%20${product.sku}).%20Please%20send%20bulk%20quote.`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#25D366] text-white hover:bg-[#20ba56] py-4 px-6 rounded-2xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send size={14} />
                    <span>WhatsApp Now</span>
                  </a>
                </div>

                <button
                  onClick={downloadSpecsPdf}
                  className="w-full bg-white border border-gray-205 hover:bg-secondary text-primary py-3 px-6 rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileDown size={14} />
                  <span>Download Specification PDF</span>
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Specs detailed layout */}
        <div className="mb-24 bg-white border border-gray-150 rounded-3xl p-8 shadow-premium text-left">
          <div className="flex gap-6 border-b border-gray-150 pb-4 mb-6">
            {(['specs', 'packaging', 'shipping'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[10px] font-mono font-bold uppercase tracking-wider pb-2 border-b-2 transition-all ${
                  activeTab === tab
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-400 hover:text-primary'
                }`}
              >
                {tab === 'specs' && 'Technical Specifications'}
                {tab === 'packaging' && 'Packaging & Box Details'}
                {tab === 'shipping' && 'Sourcing & Shipping Info'}
              </button>
            ))}
          </div>

          <div className="text-sm text-gray-500 leading-relaxed font-medium">
            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3.5 gap-x-12">
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="font-bold text-gray-400 uppercase text-[9px] tracking-wide mt-0.5">Material</span>
                  <span className="text-primary font-semibold">{product.material}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="font-bold text-gray-400 uppercase text-[9px] tracking-wide mt-0.5">Dimensions</span>
                  <span className="text-primary font-semibold">{product.dimensions}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="font-bold text-gray-400 uppercase text-[9px] tracking-wide mt-0.5">Packaging Standard</span>
                  <span className="text-primary font-semibold">{product.packagingDetails.split(',')[0]}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="font-bold text-gray-400 uppercase text-[9px] tracking-wide mt-0.5">Minimum Order Qty (MOQ)</span>
                  <span className="text-primary font-semibold">{product.moq} Units</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="font-bold text-gray-400 uppercase text-[9px] tracking-wide mt-0.5">Availability Status</span>
                  <span className="text-success font-semibold">{product.specifications['Availability'] || 'In Stock'}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="font-bold text-gray-400 uppercase text-[9px] tracking-wide mt-0.5">Dispatch Time</span>
                  <span className="text-primary font-semibold">{product.specifications['Dispatch Time'] || 'Within 24-48 Hours'}</span>
                </div>
              </div>
            )}

            {activeTab === 'packaging' && (
              <div className="flex flex-col gap-4 text-left">
                <div>
                  <h5 className="font-extrabold text-sm text-primary mb-1">Standard Box Dimension</h5>
                  <p>{product.dimensions} (Single Unit packaging)</p>
                </div>
                <div>
                  <h5 className="font-extrabold text-sm text-primary mb-1">Volumetric Gross Weight</h5>
                  <p>{product.weight} (Net weight including retail inserts)</p>
                </div>
                <div>
                  <h5 className="font-extrabold text-sm text-primary mb-1">Master Box Quantity</h5>
                  <p>{product.packagingDetails}</p>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="flex flex-col gap-4 text-left">
                <p>
                  All shipments are dispatched from our central warehouse godown in **Indore, Madhya Pradesh** via contracted B2B express logistics (Safexpress, BlueDart Cargo, Delhivery, etc.)
                </p>
                <ul className="list-disc pl-5 flex flex-col gap-2">
                  <li><strong>Central India Hub:</strong> Typical delivery is 12-24 hours to neighboring states, 36-72 hours to South/East/North-East endpoints.</li>
                  <li><strong>Marketplace Preparation:</strong> Amazon FBA prep (barcoding, carton labeling) and custom reselling packaging available on request.</li>
                  <li><strong>Tax Invoices:</strong> Full 18% GST invoices issued on all orders automatically.</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div>
            <h3 className="text-2xl font-extrabold text-primary mb-8 text-left uppercase">Similar Sourcing Items</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => navigateTo('product-detail', { id: p.id })}
                  className="bg-[#FFFFFF] rounded-3xl p-5 border border-gray-150 hover:border-accent/20 hover:shadow-premium group transition-all duration-500 cursor-pointer flex flex-col justify-between text-left"
                >
                  <div className="relative flex items-center justify-center h-48 rounded-2xl bg-secondary/30 mb-5 overflow-hidden border border-gray-50">
                    <img src={p.image} alt={p.name} className="max-h-[140px] object-contain group-hover:scale-103 duration-500 transition-transform mix-blend-multiply" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-accent uppercase tracking-widest block mb-1">{p.brand}</span>
                    <h4 className="font-extrabold text-sm text-primary group-hover:text-accent transition-colors line-clamp-1 mb-2">{p.name}</h4>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                      <span className="font-extrabold text-primary text-sm font-mono">₹{p.priceTiers[p.priceTiers.length - 1].price}</span>
                      <span className="text-[10px] font-bold text-gray-400">MOQ: {p.moq} Units</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
