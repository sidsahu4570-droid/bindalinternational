import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Scale } from 'lucide-react';

export const TermsPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="pt-28 pb-24 text-left min-h-screen bg-grid">
      <div className="max-w-4xl mx-auto px-6 w-full">
        
        {/* Back Link */}
        <button 
          onClick={() => navigateTo('home')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-accent uppercase tracking-widest mb-10 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </button>

        <div className="bg-white border border-gray-100 p-8 md:p-12 rounded-3xl shadow-premium">
          <div className="flex gap-3.5 items-center mb-8 border-b border-gray-100 pb-6">
            <div className="w-10 h-10 rounded-xl bg-accent/5 text-accent flex items-center justify-center">
              <Scale size={20} />
            </div>
            <div>
              <span className="text-[9px] font-bold text-accent uppercase tracking-widest block mb-0.5">Corporate Policies</span>
              <h2 className="text-2xl font-extrabold text-primary tracking-tight leading-none">Terms & Conditions</h2>
            </div>
          </div>

          <div className="text-xs text-gray-500 leading-relaxed font-semibold flex flex-col gap-6 font-sans">
            <p>
              Welcome to the wholesale platform of **Bindal International**. By accessing our catalog, submitting RFQ enquiries, or requesting Proforma Invoices, you agree to comply with the following commercial B2B terms.
            </p>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">1. B2B Sourcing Framework</h3>
              <p>
                Bindal International is a wholesale distributor. All services are governed strictly under B2B commercial trading laws. We do not support consumer retail return windows or retail replacement warranties unless explicitly detailed in writing.
              </p>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">2. Minimum Order constraints</h3>
              <p>
                Each active SKU contains a minimum purchase threshold (MOQ). Enquiries compiled below the specified MOQ will not be authorized by our Indore billing desk.
              </p>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">3. Commercial Invoicing & GST</h3>
              <p>
                All wholesale purchases generate compliant Tax Invoices (bearing 18% GST or respective rates). Buyers must specify their valid corporate GSTIN during checkout to ensure correct filing in the GST portal for claimable Input Tax Credit (ITC). We are not responsible for ITC filing delays caused by incorrect buyer GST data.
              </p>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">4. Payment & Warehouse Dispatches</h3>
              <p>
                Payment clearance must execute via wire channels (RTGS, NEFT, Bank transfer). Shipments will not be released from Godown No. 6 until the remaining balance payment matches banking credits.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-6 mt-4 text-[10px] text-gray-400">
              Last Updated: July 2026 • Legal Department, Bindal International
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
