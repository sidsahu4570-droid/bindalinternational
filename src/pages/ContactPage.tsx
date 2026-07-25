import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockDb } from '../db/mockDb';
import { 
  MapPin, Phone, Mail, Clock, 
  Send, CheckCircle, MessageSquare 
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useApp();
  
  // Form states
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !company || !phone || !message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    mockDb.addNotification(
      'New Portal Message',
      `Message from ${name} (${company}). Phone: ${phone}`,
      'system'
    );
    mockDb.addAuditLog('Contact Form Message', `Received portal message from ${name} of ${company}`);
    
    setSuccess(true);
    setName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setMessage('');
    showToast('Your message has been sent to our sales team!', 'success');
  };

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-glowing-dots">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* Title Header */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Contact Sales
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Connect With Indore Desk
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Reach out to coordinate packaging specifications, customized branding runs, and volume transport routes.
          </p>
        </div>

        {/* Info Grid & Form row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Column: Sourcing Coordinates */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            
            <div className="glass-panel p-8 rounded-3xl shadow-premium">
              <h3 className="font-extrabold text-lg text-primary tracking-tight mb-6 pb-2 border-b border-gray-50">
                Corporate Office
              </h3>
              
              <div className="flex flex-col gap-6 text-xs text-gray-500 font-semibold">
                
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-accent/5 text-accent flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Office & Godown Address</span>
                    <p className="text-primary leading-relaxed font-semibold">
                      Laxmi Palace, Godown No. 6,<br />
                      Sadhu Vasvani Nagar, Near Malwa Aata Chakki,<br />
                      Indore, Madhya Pradesh - 452001
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Phone & WhatsApp Desk</span>
                    <a href="tel:+919399659779" className="text-primary hover:text-accent font-semibold block mb-0.5 text-sm underline">+91 93996 59779</a>
                    <a href="https://wa.me/919399659779" target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline inline-flex items-center gap-1">
                      <MessageSquare size={12} />
                      <span>WhatsApp Sourcing Agent</span>
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Enterprise Email</span>
                    <a href="mailto:info@bindalinternational.com" className="text-primary hover:text-accent font-semibold underline block text-sm">info@bindalinternational.com</a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Business Hours</span>
                    <p className="text-primary leading-normal font-semibold">
                      Monday - Saturday: 10:00 AM - 7:00 PM<br />
                      <span className="text-red-500 font-bold">Sunday: Closed</span>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Social card */}
            <div className="glass-panel p-6 rounded-3xl shadow-premium text-left">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 mb-4">Connect Socially</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-secondary hover:bg-primary hover:text-white rounded-xl transition-colors text-primary flex items-center justify-center font-extrabold text-[10px] tracking-tighter">
                  FB
                </a>
                <a href="#" className="w-10 h-10 bg-secondary hover:bg-primary hover:text-white rounded-xl transition-colors text-primary flex items-center justify-center font-extrabold text-[10px] tracking-tighter">
                  LN
                </a>
                <a href="https://wa.me/919399659779" target="_blank" rel="noreferrer" className="p-3 bg-secondary hover:bg-emerald-500 hover:text-white rounded-xl transition-colors text-primary flex items-center justify-center">
                  <MessageSquare size={16} />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Request Form */}
          <div className="lg:col-span-7 bg-white border border-gray-150 p-8 rounded-3xl shadow-premium text-left">
            <h3 className="font-extrabold text-lg text-primary tracking-tight mb-3">Enterprise Sourcing Inquiry</h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed mb-8">
              Fill out the details below. A dedicated accounts coordinator from our Indore facility will reach out with solutions within 3 business hours.
            </p>

            {success ? (
              <div className="bg-success/5 border border-success/15 rounded-2xl p-6 text-center flex flex-col items-center gap-2">
                <CheckCircle className="text-success animate-bounce" size={28} />
                <h4 className="font-bold text-sm text-primary">Message Submitted!</h4>
                <p className="text-xs text-gray-500 max-w-xs leading-normal">Your details have been logged in our central desk. We will coordinate shortly.</p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="mt-4 text-xs font-bold text-accent hover:underline"
                >
                  Submit another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amit Sen"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Company Name *</label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Sen Distributors"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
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
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="info@sensourcing.in"
                      className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-gray-400 uppercase">How can we help? *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter specs, specific items, target MOQs, or customization notes..."
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-accent text-white py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Send size={13} />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* 4. Geography Coordinate Maps mock */}
        <div className="bg-white border border-gray-150 rounded-3xl p-8 shadow-premium text-left">
          <h3 className="font-extrabold text-lg text-primary tracking-tight mb-3">Warehouse Location Map</h3>
          <p className="text-xs text-gray-500 font-medium mb-8">Central India distribution epicenter located in Indore, Madhya Pradesh.</p>

          <div className="h-96 rounded-2xl overflow-hidden bg-[#FAFAFA] border border-gray-100 relative flex items-center justify-center">
            
            {/* Visual simulation of Google Map */}
            <div className="absolute inset-0 bg-[#FAFAFA]/80 flex items-center justify-center overflow-hidden">
              <div className="absolute w-[600px] h-[600px] bg-white rounded-full border border-gray-200/40 opacity-40 animate-pulse" />
              <div className="absolute w-[400px] h-[400px] bg-white rounded-full border border-gray-200/40 opacity-50" />
              <div className="absolute w-[200px] h-[200px] bg-white rounded-full border border-gray-200/40 opacity-60" />
              
              <div className="absolute inset-0 bg-grid opacity-20" />
              
              <div className="relative z-10 bg-white border border-gray-200 p-5 rounded-2xl shadow-xl flex flex-col items-center gap-1.5 text-center max-w-xs">
                <MapPin className="text-accent animate-bounce" size={24} />
                <h4 className="font-extrabold text-xs text-primary uppercase">Indore Head Office</h4>
                <p className="text-[10px] text-gray-500 leading-normal font-semibold">Sadhu Vasvani Nagar, Laxmi Palace, Godown 6</p>
                <span className="text-[9px] font-mono text-gray-400 mt-1 block">Geo: 22.7196° N, 75.8577° E</span>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
};
