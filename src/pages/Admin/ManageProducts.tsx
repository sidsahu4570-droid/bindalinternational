import React, { useState, useEffect } from 'react';
import { Product, PriceTier } from '../../types';
import { mockDb } from '../../db/mockDb';
import { useApp } from '../../context/AppContext';
import { Plus, Edit2, Trash2, X, Check, Eye } from 'lucide-react';

export const ManageProducts: React.FC = () => {
  const { showToast } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);

  // Price Tiers input helpers
  const [tiers, setTiers] = useState<PriceTier[]>([
    { minQty: 20, price: 100 }
  ]);

  useEffect(() => {
    refreshProducts();
  }, []);

  const refreshProducts = () => {
    setProducts(mockDb.getProducts());
  };

  const handleEditClick = (product: Product) => {
    setCurrentProduct(product);
    setTiers(product.priceTiers);
    setIsEditing(true);
  };

  const handleCreateClick = () => {
    setCurrentProduct({
      id: `prod-${Date.now()}`,
      name: '',
      description: '',
      category: 'Kitchen Products',
      sku: `BI-KP-${Math.floor(100 + Math.random() * 900)}`,
      brand: 'Bindal Select',
      material: 'Steel & ABS',
      moq: 20,
      stock: 1000,
      rating: 4.5,
      dimensions: '10.0 x 10.0 x 15.0 cm',
      weight: '300g',
      packagingDetails: 'Carton Box (50 Units)',
      image: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=600',
      images: [
        'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=600',
        'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?auto=format&fit=crop&q=80&w=600',
        'https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=600',
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=600'
      ]
    });
    setTiers([{ minQty: 20, price: 100 }]);
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct) return;

    if (tiers.length === 0) {
      showToast('Please add at least one pricing tier.', 'error');
      return;
    }

    const finalProduct = {
      ...currentProduct,
      priceTiers: tiers,
      moq: tiers[0].minQty, // Align MOQ with the lowest tier minQty
    } as Product;

    mockDb.saveProduct(finalProduct);
    showToast(`Product SKU ${finalProduct.sku} saved successfully.`, 'success');
    setIsEditing(false);
    setCurrentProduct(null);
    refreshProducts();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product from the wholesale catalog?')) {
      mockDb.deleteProduct(id);
      showToast('Product deleted from database.', 'info');
      refreshProducts();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!currentProduct) return;
    const { name, value } = e.target;
    setCurrentProduct(prev => ({
      ...prev,
      [name]: name === 'moq' || name === 'stock' || name === 'rating' ? parseFloat(value) || 0 : value
    }));
  };

  // Price Tiers operations
  const handleTierChange = (index: number, field: keyof PriceTier, val: number) => {
    setTiers(prev => {
      const updated = [...prev];
      updated[index][field] = val;
      return updated;
    });
  };

  const addTier = () => {
    setTiers(prev => [...prev, { minQty: prev[prev.length - 1].minQty * 2, price: Math.floor(prev[prev.length - 1].price * 0.85) }]);
  };

  const removeTier = (index: number) => {
    if (tiers.length === 1) return;
    setTiers(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="text-left w-full">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-5">
        <div>
          <h3 className="text-xl font-extrabold text-primary tracking-tight">Wholesale Catalog Manager</h3>
          <p className="text-xs text-gray-500 mt-1 font-semibold">Add, modify, and delete bulk merchandise listed on the active catalog.</p>
        </div>
        
        {!isEditing && (
          <button
            onClick={handleCreateClick}
            className="flex items-center gap-1.5 bg-primary hover:bg-accent text-white px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <Plus size={14} />
            <span>Add Wholesale Product</span>
          </button>
        )}
      </div>

      {isEditing && currentProduct ? (
        /* PRODUCT FORM */
        <div className="bg-secondary/40 border border-gray-100 rounded-3xl p-6.5 mb-10 max-w-3xl animate-in fade-in duration-300">
          <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-6">
            <h4 className="font-extrabold text-sm text-primary uppercase tracking-wider">
              {currentProduct.name ? `Edit: ${currentProduct.sku}` : 'New Wholesale Product'}
            </h4>
            <button onClick={() => setIsEditing(false)} className="p-1 text-gray-500 hover:text-red-500">
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSave} className="flex flex-col gap-5">
            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Product Title *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={currentProduct.name || ''}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Product SKU *</label>
                <input
                  type="text"
                  name="sku"
                  required
                  value={currentProduct.sku || ''}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Category *</label>
                <select
                  name="category"
                  value={currentProduct.category || 'Kitchen Products'}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="Kitchen Products">Kitchen Products</option>
                  <option value="Home Essentials">Home Essentials</option>
                  <option value="Storage">Storage</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Beauty">Beauty</option>
                  <option value="Daily Utility">Daily Utility</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Brand *</label>
                <input
                  type="text"
                  name="brand"
                  required
                  value={currentProduct.brand || ''}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Stock Qty *</label>
                <input
                  type="number"
                  name="stock"
                  required
                  value={currentProduct.stock || 0}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none"
                />
              </div>
            </div>

            {/* Row 3: Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Product Description *</label>
              <textarea
                name="description"
                rows={3}
                required
                value={currentProduct.description || ''}
                onChange={handleInputChange}
                className="bg-white border border-gray-200 rounded-xl py-2.5 px-3.5 text-xs font-semibold focus:outline-none resize-y"
              />
            </div>

            {/* Price Tiers Matrix */}
            <div className="bg-white border border-gray-200 p-5 rounded-2xl">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Wholesale Tier Pricing *</label>
                <button
                  type="button"
                  onClick={addTier}
                  className="text-[10px] font-bold text-accent uppercase tracking-widest hover:underline"
                >
                  + Add Price Tier
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {tiers.map((tier, index) => (
                  <div key={index} className="flex gap-4 items-center">
                    <span className="text-[10px] text-gray-400 font-bold w-12">Tier {index + 1}</span>
                    <input
                      type="number"
                      placeholder="Min Qty"
                      value={tier.minQty}
                      onChange={(e) => handleTierChange(index, 'minQty', parseInt(e.target.value) || 0)}
                      className="bg-secondary border border-gray-100 rounded-lg py-1.5 px-3 text-xs w-28 text-center font-bold"
                    />
                    <span className="text-xs font-semibold text-gray-400">units ➔ price ₹</span>
                    <input
                      type="number"
                      placeholder="Unit Price"
                      value={tier.price}
                      onChange={(e) => handleTierChange(index, 'price', parseInt(e.target.value) || 0)}
                      className="bg-secondary border border-gray-100 rounded-lg py-1.5 px-3 text-xs w-28 text-center font-bold text-accent"
                    />
                    {tiers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTier(index)}
                        className="text-xs text-red-500 hover:font-bold hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Row 4: Physical Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Material</label>
                <input
                  type="text"
                  name="material"
                  value={currentProduct.material || ''}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2 px-3 text-xs focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Dimensions</label>
                <input
                  type="text"
                  name="dimensions"
                  value={currentProduct.dimensions || ''}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2 px-3 text-xs focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Weight</label>
                <input
                  type="text"
                  name="weight"
                  value={currentProduct.weight || ''}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2 px-3 text-xs focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Packaging Details</label>
                <input
                  type="text"
                  name="packagingDetails"
                  value={currentProduct.packagingDetails || ''}
                  onChange={handleInputChange}
                  className="bg-white border border-gray-200 rounded-xl py-2 px-3 text-xs focus:outline-none"
                />
              </div>
            </div>

            {/* Action Row */}
            <div className="flex justify-end gap-3.5 border-t border-gray-200 pt-5.5 mt-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-500 py-2.5 px-5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-primary hover:bg-accent text-white py-2.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Check size={14} />
                <span>Save Changes</span>
              </button>
            </div>

          </form>
        </div>
      ) : (
        /* PRODUCT TABLE LIST */
        <div className="bg-white border border-gray-100 rounded-3xl shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-semibold text-gray-600">
              <thead className="bg-secondary/60 text-gray-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-4 px-6 text-left">SKU & Item</th>
                  <th className="py-4 px-6 text-left">Category</th>
                  <th className="py-4 px-6 text-center">MOQ</th>
                  <th className="py-4 px-6 text-center">Stock</th>
                  <th className="py-4 px-6 text-right">Price Matrix</th>
                  <th className="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-secondary/20 transition-colors">
                    
                    {/* Item */}
                    <td className="py-4.5 px-6 flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-contain rounded-lg bg-gray-50 p-0.5 border border-gray-100" />
                      <div>
                        <span className="font-mono text-[10px] text-gray-400 font-bold block leading-none mb-1">{p.sku}</span>
                        <span className="font-bold text-primary text-sm line-clamp-1">{p.name}</span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4.5 px-6 text-left">
                      <span className="bg-primary/5 text-primary text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md">
                        {p.category}
                      </span>
                    </td>

                    {/* MOQ */}
                    <td className="py-4.5 px-6 text-center font-bold text-primary">
                      {p.moq} Units
                    </td>

                    {/* Stock */}
                    <td className="py-4.5 px-6 text-center font-bold">
                      {p.stock.toLocaleString()}
                    </td>

                    {/* Price break */}
                    <td className="py-4.5 px-6 text-right font-mono">
                      {p.priceTiers.map((tier, idx) => (
                        <div key={idx} className="text-[10px]">
                          {tier.minQty}+ : <span className="font-extrabold text-primary">₹{tier.price}</span>
                        </div>
                      ))}
                    </td>

                    {/* Actions */}
                    <td className="py-4.5 px-6 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEditClick(p)}
                          className="p-2 border border-gray-100 rounded-lg text-primary hover:border-accent hover:text-accent bg-white transition-colors"
                          title="Edit Details"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-2 border border-gray-100 rounded-lg text-red-500 hover:bg-red-50 hover:border-red-100 bg-white transition-colors"
                          title="Delete product"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
