import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockDb } from '../db/mockDb';
import { FileText, Inbox, Trash2, CheckCircle, Send, ArrowRight } from 'lucide-react';

export const EnquiryPage: React.FC = () => {
  const { 
    enquiryItems, 
    updateEnquiryQty, 
    removeFromEnquiry, 
    clearEnquiry, 
    navigateTo, 
    showToast 
  } = useApp();

  // Form states
  const [name, setName] = useState('');
  const [company, setCompanyName] = useState('');
  const [gstin, setGstin] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [timeline, setTimeline] = useState('Immediate');
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);
  const [enqId, setEnqId] = useState('');

  // Cart total computation
  const cartTotal = enquiryItems.reduce((acc, item) => acc + (item.qty * item.price), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (enquiryItems.length === 0) {
      showToast('Your bulk enquiry list is empty.', 'error');
      return;
    }
    if (!name || !company || !phone || !city || !state) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    const generatedId = `ENQ-${Math.floor(10000 + Math.random() * 90000)}`;
    
    const newEnquiry = {
      id: generatedId,
      customerName: name,
      companyName: company,
      gstin: gstin.toUpperCase(),
      email,
      phone,
      items: enquiryItems,
      requirements: notes,
      timeline,
      shippingCity: city,
      shippingState: state,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    };

    mockDb.saveEnquiry(newEnquiry);
    clearEnquiry();
    setEnqId(generatedId);
    setSuccess(true);

    // Reset forms
    setName('');
    setCompanyName('');
    setGstin('');
    setEmail('');
    setPhone('');
    setCity('');
    setState('');
    setNotes('');
    
    showToast(`Bulk Enquiry ${generatedId} submitted successfully!`, 'success');
  };

  if (success) {
    return (
      <div className="pt-28 pb-24 min-h-[85vh] flex items-center justify-center bg-grid text-left">
        <div className="max-w-md w-full bg-white border border-gray-100 p-8 rounded-3xl shadow-premium text-center flex flex-col items-center gap-4">
          <CheckCircle className="text-success animate-bounce" size={40} />
          <h3 className="font-extrabold text-primary text-xl leading-none mt-2">Enquiry Submitted Successfully</h3>
          <span className="text-xs font-mono font-bold text-gray-400 bg-secondary px-3.5 py-1 rounded-md">ID: {enqId}</span>
          
          <p className="text-xs text-gray-500 font-medium leading-relaxed my-2">
            Your wholesale sourcing request has been registered in our Indore back-office database. Our B2B relationship executive will generate your Proforma Invoice and reach out to you via WhatsApp/Call.
          </p>

          <div className="w-full h-[1px] bg-gray-100 my-2" />

          <button
            onClick={() => navigateTo('catalog')}
            className="w-full bg-primary hover:bg-accent text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Back to Products</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-grid">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Title Header */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            RFQ Submission
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Bulk Enquiry Checkout
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Review wholesale quantity price breaks, adjust counts, and submit credentials to generate your Proforma Invoice.
          </p>
        </div>

        {enquiryItems.length === 0 ? (
          <div className="bg-white border rounded-3xl p-16 text-center shadow-premium max-w-md mx-auto flex flex-col items-center gap-4">
            <FileText size={32} className="text-gray-300 animate-pulse" />
            <h4 className="font-extrabold text-primary text-base">Enquiry List is Empty</h4>
            <p className="text-xs text-gray-500 font-medium">Add products from our sourcing catalogue to compile your bulk RFQ list.</p>
            <button 
              onClick={() => navigateTo('catalog')}
              className="mt-2 bg-primary hover:bg-accent text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Browse Bulk Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Products List (LEFT) */}
            <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-6.5 shadow-premium text-left">
              <h3 className="font-extrabold text-sm text-primary uppercase tracking-wider mb-6 pb-2 border-b border-gray-50 flex items-center gap-2">
                <FileText size={16} className="text-accent" />
                <span>Enquired Commodities</span>
              </h3>

              <div className="flex flex-col gap-4">
                {enquiryItems.map((item) => (
                  <div key={item.productId} className="flex gap-4 items-center justify-between border-b border-gray-50 pb-4">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-secondary rounded-lg border border-gray-50" />
                    
                    <div className="flex-1 text-xs">
                      <h4 className="font-bold text-primary text-sm leading-snug line-clamp-1">{item.name}</h4>
                      <span className="font-mono text-[9px] text-gray-400 block mt-0.5">{item.sku}</span>
                      <span className="text-[10px] text-accent block font-semibold mt-1 font-mono">₹{item.price} / unit</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-secondary text-xs">
                        <button 
                          onClick={() => updateEnquiryQty(item.productId, Math.max(10, item.qty - 10))}
                          className="px-2.5 py-1 hover:bg-gray-200 font-bold"
                        >
                          -10
                        </button>
                        <span className="w-12 text-center font-bold text-primary">{item.qty}</span>
                        <button 
                          onClick={() => updateEnquiryQty(item.productId, item.qty + 10)}
                          className="px-2.5 py-1 hover:bg-gray-200 font-bold"
                        >
                          +10
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromEnquiry(item.productId)}
                        className="p-2 border border-gray-100 hover:bg-red-50 hover:text-red-500 rounded-xl text-gray-400 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>

              {/* Price Calculation */}
              <div className="border-t border-gray-100 pt-6 mt-6 flex justify-between items-center">
                <span className="text-xs font-bold text-gray-400 uppercase">Estimated Sourcing Subtotal</span>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-primary font-mono">₹{cartTotal.toLocaleString()}</span>
                  <span className="text-[10px] text-gray-400 block font-semibold mt-0.5">Subject to volume shipping taxes</span>
                </div>
              </div>
            </div>

            {/* Checkout Form (RIGHT) */}
            <div className="lg:col-span-5 bg-white border border-gray-100 p-8 rounded-3xl shadow-premium text-left">
              <h3 className="font-extrabold text-lg text-primary tracking-tight mb-3">Buyer Credentials</h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6">
                Please enter corporate contact options to authorize GST proformas.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Amit Bindal"
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Bindal Retailers"
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Mobile Phone *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9399659779"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sourcing@bindal.in"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">GSTIN (Optional)</label>
                    <input
                      type="text"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                      placeholder="23AAAAA1111A1Z1"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full uppercase"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Shipping City *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Shipping State *</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Maharashtra"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Timeline Needed</label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full cursor-pointer"
                    >
                      <option value="Immediate">Immediate Delivery (24-48h)</option>
                      <option value="Within 2 Weeks">Within 2 Weeks</option>
                      <option value="Within 1 Month">Within 1 Month</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase">Freight / Custom Instructions</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Barcoding requests, specific cargo companies..."
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-accent text-white py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-premium hover:shadow-glow hover:-translate-y-0.5"
                >
                  <Send size={13} />
                  <span>Submit Bulk Sourcing RFQ</span>
                </button>
              </form>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

