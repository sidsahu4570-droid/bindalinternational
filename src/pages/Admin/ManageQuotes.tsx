import React, { useState, useEffect } from 'react';
import { Enquiry } from '../../types';
import { mockDb } from '../../db/mockDb';
import { useApp } from '../../context/AppContext';
import { Check, X, FileText, Download, Truck } from 'lucide-react';

export const ManageQuotes: React.FC = () => {
  const { showToast } = useApp();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  useEffect(() => {
    refreshEnquiries();
  }, []);

  const refreshEnquiries = () => {
    setEnquiries(mockDb.getEnquiries().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleStatusChange = (id: string, status: Enquiry['status']) => {
    mockDb.updateEnquiryStatus(id, status);
    showToast(`Enquiry ${id} updated to ${status}.`, 'success');
    refreshEnquiries();
    if (selectedEnquiry && selectedEnquiry.id === id) {
      setSelectedEnquiry(prev => prev ? { ...prev, status } : null);
    }
  };

  // Export quote invoice
  const exportEnquiry = (enquiry: Enquiry) => {
    showToast(`Compiling wholesale invoice sheet for ${enquiry.companyName}...`, 'info');
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(enquiry, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `EnquirySheet_${enquiry.id}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(`EnquirySheet_${enquiry.id}.json exported!`, 'success');
    }, 1500);
  };

  // Total value helper
  const getEnquiryTotal = (enquiry: Enquiry) => {
    return enquiry.items.reduce((sum, item) => sum + (item.qty * item.price), 0);
  };

  return (
    <div className="text-left w-full">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-5">
        <div>
          <h3 className="text-xl font-extrabold text-primary tracking-tight">RFQ Enquiries Desk</h3>
          <p className="text-xs text-gray-500 mt-1 font-semibold">Verify product availability, adjust pricing tiers, send wholesale invoices, and coordinate transport routes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* RFQ TABLES LIST (LEFT) */}
        <div className={`${selectedEnquiry ? 'lg:col-span-7' : 'lg:col-span-12'} bg-white border border-gray-100 rounded-3xl shadow-premium overflow-hidden transition-all duration-300`}>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-semibold text-gray-600">
              <thead className="bg-secondary/60 text-gray-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-4 px-6 text-left">Enquiry ID / Date</th>
                  <th className="py-4 px-6 text-left">Company & Location</th>
                  <th className="py-4 px-6 text-center">Items Count</th>
                  <th className="py-4 px-6 text-right">Est. Sourcing Val</th>
                  <th className="py-4 px-6 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {enquiries.map((e) => {
                  const isSelected = selectedEnquiry && selectedEnquiry.id === e.id;
                  
                  return (
                    <tr 
                      key={e.id} 
                      onClick={() => setSelectedEnquiry(e)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-accent/5' : 'hover:bg-secondary/20'
                      }`}
                    >
                      <td className="py-4 px-6 text-left">
                        <span className="font-mono text-xs text-primary font-bold block leading-none mb-1">{e.id}</span>
                        <span className="text-[10px] text-gray-400 font-semibold">{new Date(e.createdAt).toLocaleDateString()}</span>
                      </td>

                      <td className="py-4 px-6 text-left">
                        <span className="font-extrabold text-primary text-sm block leading-tight">{e.companyName}</span>
                        <span className="text-[10px] text-gray-400 font-semibold">{e.shippingCity}, {e.shippingState}</span>
                      </td>

                      <td className="py-4 px-6 text-center font-bold">
                        {e.items.length} Products
                      </td>

                      <td className="py-4 px-6 text-right font-extrabold text-primary text-sm font-mono">
                        ₹{getEnquiryTotal(e).toLocaleString()}
                      </td>

                      <td className="py-4 px-6 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          e.status === 'pending' ? 'bg-amber-50 border border-amber-200 text-amber-600' :
                          e.status === 'processing' ? 'bg-blue-50 border border-blue-200 text-blue-600' :
                          e.status === 'shipped' ? 'bg-success/5 border border-success/20 text-success' :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {e.status}
                        </span>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* DETAIL VIEWER (RIGHT) */}
        {selectedEnquiry && (
          <div className="lg:col-span-5 bg-white border border-gray-100 rounded-3xl p-6.5 shadow-premium text-left animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-5">
              <div>
                <span className="text-[9px] font-bold text-accent uppercase tracking-widest block mb-0.5">Enquiry Profile</span>
                <h4 className="font-extrabold text-sm text-primary uppercase font-mono">{selectedEnquiry.id}</h4>
              </div>
              <button onClick={() => setSelectedEnquiry(null)} className="p-1 text-gray-500 hover:text-red-500">
                <X size={18} />
              </button>
            </div>

            {/* Profile specifications */}
            <div className="bg-secondary/40 border border-gray-100 rounded-2xl p-4 text-xs font-semibold text-gray-500 mb-6 flex flex-col gap-2">
              <div className="flex justify-between">
                <span>Customer Name:</span>
                <span className="text-primary font-bold">{selectedEnquiry.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span>Company Name:</span>
                <span className="text-primary font-bold">{selectedEnquiry.companyName}</span>
              </div>
              {selectedEnquiry.gstin && (
                <div className="flex justify-between">
                  <span>GSTIN Number:</span>
                  <span className="text-primary font-bold font-mono">{selectedEnquiry.gstin}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Mobile Phone:</span>
                <a href={`tel:${selectedEnquiry.phone}`} className="text-primary hover:text-accent font-bold underline">{selectedEnquiry.phone}</a>
              </div>
              <div className="flex justify-between">
                <span>Email Address:</span>
                <a href={`mailto:${selectedEnquiry.email}`} className="text-primary hover:text-accent font-bold underline">{selectedEnquiry.email}</a>
              </div>
              <div className="flex justify-between">
                <span>Shipping Port:</span>
                <span className="text-primary font-bold">{selectedEnquiry.shippingCity}, {selectedEnquiry.shippingState}</span>
              </div>
            </div>

            {/* Products grid */}
            <div className="mb-6">
              <h5 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest mb-3">Enquired Products</h5>
              <div className="flex flex-col gap-3.5 max-h-[160px] overflow-y-auto pr-1">
                {selectedEnquiry.items.map((item) => (
                  <div key={item.productId} className="flex gap-3 items-center justify-between border-b border-gray-50 pb-2">
                    <img src={item.image} alt={item.name} className="w-8 h-8 object-contain bg-secondary rounded-lg" />
                    <div className="flex-1 text-xs">
                      <h6 className="font-bold text-primary line-clamp-1 leading-snug">{item.name}</h6>
                      <span className="text-[10px] text-gray-400 font-bold font-mono">{item.sku}</span>
                    </div>
                    <div className="text-right text-xs">
                      <span className="font-bold block text-primary">{item.qty} units</span>
                      <span className="text-[10px] text-accent block font-mono font-semibold">₹{item.price}/unit</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sourcing notes */}
            {selectedEnquiry.requirements && (
              <div className="bg-amber-50 border border-amber-100/50 p-3.5 rounded-xl text-xs text-amber-800 font-semibold mb-6">
                <span className="block font-bold text-[9px] uppercase tracking-wider text-amber-600 mb-1">Sourcing Notes:</span>
                <p className="leading-normal">"{selectedEnquiry.requirements}"</p>
              </div>
            )}

            {/* Quote Pricing Math summary */}
            <div className="border-t border-gray-100 pt-4 mb-6 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase block leading-none">Aggregated Valuation</span>
                <span className="text-xl font-extrabold text-primary font-mono">₹{getEnquiryTotal(selectedEnquiry).toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase block leading-none">Target Timeline</span>
                <span className="text-xs font-extrabold text-primary bg-primary/5 px-2.5 py-1 rounded-md block mt-1">{selectedEnquiry.timeline}</span>
              </div>
            </div>

            {/* Actions Panel */}
            <div className="flex flex-col gap-2">
              {selectedEnquiry.status === 'pending' && (
                <button
                  onClick={() => handleStatusChange(selectedEnquiry.id, 'processing')}
                  className="w-full bg-primary hover:bg-accent text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Authorize Wholesale Invoice</span>
                </button>
              )}

              {selectedEnquiry.status === 'processing' && (
                <button
                  onClick={() => handleStatusChange(selectedEnquiry.id, 'shipped')}
                  className="w-full bg-success hover:bg-success/90 text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Truck size={14} />
                  <span>Assign Transport & Ship</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-3.5">
                <button
                  onClick={() => exportEnquiry(selectedEnquiry)}
                  className="bg-secondary hover:bg-gray-200 text-primary py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                >
                  <FileText size={14} />
                  <span>Export Details</span>
                </button>

                {selectedEnquiry.status !== 'cancelled' && selectedEnquiry.status !== 'shipped' && (
                  <button
                    onClick={() => handleStatusChange(selectedEnquiry.id, 'cancelled')}
                    className="bg-red-50 hover:bg-red-100 text-red-500 border border-red-100 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Cancel RFQ
                  </button>
                )}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
