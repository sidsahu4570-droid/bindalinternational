import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockDb } from '../db/mockDb';
import { 
  Truck, ShieldAlert, Award, FileText, 
  HelpCircle, ChevronDown, CheckCircle, Package, Send 
} from 'lucide-react';

export const BulkOrderPage: React.FC = () => {
  const { showToast, navigateTo } = useApp();
  
  // Form states
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productReqs, setProductReqs] = useState('');
  const [success, setSuccess] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = [
    { num: '01', title: 'Submit Sourcing RFQ', desc: 'Add items to the bulk enquiry list or submit a direct query detailing required units and custom specifications.' },
    { num: '02', title: 'Quotation Generated', desc: 'Our Indore sales team calculates custom volume discounts and dispatches a detailed Proforma Invoice.' },
    { num: '03', title: 'Payment & FBA Prep', desc: 'Secure proforma deposit clears. We handle FBA prepping, custom brand packaging, or outer carton barcoding.' },
    { num: '04', title: 'Quality Handoff', desc: 'Goods undergo final quality auditing in Godown 6 before being packed into dual-walled corrugated boxes.' },
    { num: '05', title: 'Indore Dispatch', desc: 'Consignments are loaded onto Safexpress or BlueDart freight lines. Real-time GPS tracking codes are generated.' },
    { num: '06', title: 'Pan India Delivery', desc: 'Cargo arrives at your commercial address. Claims for Input Tax Credit are filed using our clean 18% GST invoices.' }
  ];

  const faqs = [
    {
      q: 'What is the Minimum Order Quantity (MOQ) at Bindal International?',
      a: 'Our MOQs vary by product category to support flexible testing. Most daily utility and kitchenware products carry a low MOQ of 20 to 50 units. Specific high-volume items may require 100+ units.'
    },
    {
      q: 'Do you provide Input Tax Credit (ITC) compliant bills?',
      a: 'Yes, absolutely. We are a fully registered B2B entity. All shipments are accompanied by standard Tax Invoices detailing 18% GST (or applicable rates), allowing you to claim ITC directly.'
    },
    {
      q: 'Can you print custom brand logos on smart flasks or packaging boxes?',
      a: 'Yes. For bulk sourcing orders (typically 500+ units), we provide laser logo engraving on stainless steel items and custom printed outer sleeves or master boxes. Please detail this in your enquiry.'
    },
    {
      q: 'What logistics networks do you use for nationwide B2B shipping?',
      a: 'We are centrally in Indore, Madhya Pradesh. We ship via express freight aggregators and B2B line-hauls including Safexpress, BlueDart Cargo, Delhivery B2B, and Gati. Transit time ranges from 1 to 4 days.'
    },
    {
      q: 'What are your wholesale payment terms?',
      a: 'We accept payments via NEFT, RTGS, Bank Wire, and business UPI. Our standard terms are 50% advance to initiate custom prepping/boxing and 50% balance clearance prior to warehouse dispatch.'
    },
    {
      q: 'Do you handle Amazon FBA labeling and barcoding?',
      a: 'Yes. We offer complete Amazon FBA prep services, including printing and pasting ASIN/FNSKU barcodes on individual items, packaging box labeling, and carton weights certification.'
    },
    {
      q: 'Can we inspect the stock directly before final dispatch?',
      a: 'Absolutely. Regional buyers or audit agencies are welcome to inspect consignments at our Indore Godown No. 6 facility. Please coordinate a schedule with your accounts manager.'
    },
    {
      q: 'Do you offer samples before committing to bulk purchases?',
      a: 'Yes, samples are available for quality evaluation. Sample charges are credited back to your account when you place the final bulk order.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !company || !phone || !productReqs) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    mockDb.addNotification(
      'New Custom Bulk Enquiry',
      `Custom RFQ from ${company} (Contact: ${name}). Requirements: ${productReqs.substring(0, 50)}...`,
      'enquiry'
    );
    mockDb.addAuditLog('Custom RFQ Received', `Registered custom bulk enquiry for ${company}`);
    
    setSuccess(true);
    setName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setProductReqs('');
    showToast('Sourcing enquiry submitted successfully!', 'success');
  };

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-grid">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Page Title */}
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
            Wholesale Protocol
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Bulk Order Sourcing
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Review our structured logistics stepping, custom packaging criteria, B2B payment protocols, and freight delivery networks.
          </p>
        </div>

        {/* 1. Bulk Stepper */}
        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-premium mb-16 text-left">
          <h3 className="font-extrabold text-lg text-primary tracking-tight mb-8 pb-2 border-b border-gray-50 flex items-center gap-2">
            <Truck size={18} className="text-accent" />
            <span>Consolidated Order Workflow</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, idx) => (
              <div 
                key={idx} 
                className="bg-secondary/40 border border-gray-50 rounded-2xl p-5 hover:bg-white hover:border-accent/15 hover:shadow-premium transition-all duration-300 flex flex-col justify-between min-h-[160px]"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-extrabold text-accent/20 tracking-tighter">{s.num}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-primary mb-1">{s.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Policies details (MOQ, Packaging, Payments) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-premium text-left">
            <div className="w-10 h-10 rounded-xl bg-accent/5 text-accent flex items-center justify-center mb-4">
              <ShieldAlert size={18} />
            </div>
            <h4 className="font-extrabold text-base text-primary mb-2">MOQ Sourcing Limits</h4>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              We strictly operate on a B2B wholesale framework. We do not fulfill single retail consumer orders. All product cards list an MOQ (typically 20-50 units) which represents the minimum parcel pack rate we compile.
            </p>
          </div>

          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-premium text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <Package size={18} />
            </div>
            <h4 className="font-extrabold text-base text-primary mb-2">Freight Protective Packaging</h4>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              For security during transit, all bulk orders are boxed in export-grade, double-walled corrugated outer cartons. Fragile ceramics are insulated with custom molded styrofoam blocks to eliminate in-transit breakage.
            </p>
          </div>

          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-premium text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Award size={18} />
            </div>
            <h4 className="font-extrabold text-base text-primary mb-2">Commercial Payment Terms</h4>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              To support compliance audits, all orders must compile via banking channels (NEFT, RTGS, Bank Wire, or corporate UPI accounts). We operate on a standard 50% deposit advance structure with final dispatch clearance.
            </p>
          </div>

        </div>

        {/* 3. FAQs & Sourcing Request Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 bg-white border border-gray-100 p-8 rounded-3xl shadow-premium text-left">
            <h3 className="font-extrabold text-lg text-primary tracking-tight mb-6 pb-2 border-b border-gray-50 flex items-center gap-2">
              <HelpCircle size={18} className="text-accent" />
              <span>Bulk Sourcing FAQs</span>
            </h3>

            <div className="flex flex-col gap-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border-b border-gray-100 pb-4">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between text-xs font-bold text-primary hover:text-accent transition-colors py-2 text-left"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={14} className={`transform transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <p className="text-xs text-gray-500 leading-relaxed font-medium mt-2">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sourcing Form */}
          <div className="lg:col-span-5 bg-white border border-gray-100 p-8 rounded-3xl shadow-premium text-left">
            <h3 className="font-extrabold text-lg text-primary tracking-tight mb-3">Custom Bulk Enquiry</h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6">
              Don't know the exact product codes? Tell us what you want to source and your target quantity, and our sales team will draft options.
            </p>

            {success ? (
              <div className="bg-success/5 border border-success/15 rounded-2xl p-5 text-center flex flex-col items-center gap-2">
                <CheckCircle className="text-success" size={24} />
                <h4 className="font-bold text-sm text-primary">RFQ Submitted!</h4>
                <p className="text-[11px] text-gray-400">Our Indore desk will WhatsApp you with quotation options shortly.</p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="mt-3 text-xs font-bold text-accent hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Company Name *"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Phone *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full"
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  placeholder="What products and quantities are you looking to source? *"
                  value={productReqs}
                  onChange={(e) => setProductReqs(e.target.value)}
                  className="bg-secondary border border-gray-100 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-accent w-full resize-none"
                />

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-accent text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send size={13} />
                  <span>Submit Wholesale RFQ</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
