import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Shield } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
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
              <Shield size={20} />
            </div>
            <div>
              <span className="text-[9px] font-bold text-accent uppercase tracking-widest block mb-0.5">Corporate Policies</span>
              <h2 className="text-2xl font-extrabold text-primary tracking-tight leading-none">Privacy Policy</h2>
            </div>
          </div>

          <div className="text-xs text-gray-500 leading-relaxed font-semibold flex flex-col gap-6 font-sans">
            <p>
              At **Bindal International**, we are committed to safeguarding the corporate details, logistics logs, and transaction registries of our wholesale sourcing partners. This Privacy Policy outlines the demographic data we record and our security compliance processes.
            </p>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">1. Information We Collect</h3>
              <p className="mb-2">
                We record sourcing details specifically when you submit a Bulk Sourcing Enquiry or write to our contact team. This includes:
              </p>
              <ul className="list-disc pl-5 flex flex-col gap-1.5">
                <li>Individual Buyer Name and Professional Designation.</li>
                <li>Company Legal Entity Name and Registered Office Address.</li>
                <li>GSTIN (Goods and Services Tax Identification Number) for proforma tax audits.</li>
                <li>Active Mobile Numbers (WhatsApp) and Business Mailers.</li>
                <li>Shipping Destination Ports (City and State).</li>
              </ul>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">2. Processing of Sourcing Enquiries</h3>
              <p>
                All submitted enquiries are logged directly into our Indore back-office database (simulated via local secure caches). This information is exclusively utilized by our logistics relationship executives to calculate volume tiered discounts and coordinate line-haul cargo dispatches. We do not sell, rent, or share buyer credentials with third-party advertising syndicates.
              </p>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">3. Marketplace Prep Compliance</h3>
              <p>
                When coordinating barcoding and FBA prepping for Amazon and Flipkart sellers, all item ASINs and listing details are kept strictly confidential to safeguard your product sourcing strategies and competitive reseller margins.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-6 mt-4 text-[10px] text-gray-400">
              Last Updated: July 2026 • Security Division, Bindal International
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
