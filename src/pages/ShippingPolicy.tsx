import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Truck } from 'lucide-react';

export const ShippingPolicy: React.FC = () => {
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
              <Truck size={20} />
            </div>
            <div>
              <span className="text-[9px] font-bold text-accent uppercase tracking-widest block mb-0.5">Corporate Policies</span>
              <h2 className="text-2xl font-extrabold text-primary tracking-tight leading-none">Shipping & Freight Policy</h2>
            </div>
          </div>

          <div className="text-xs text-gray-500 leading-relaxed font-semibold flex flex-col gap-6 font-sans">
            <p>
              **Bindal International** operates a centralized bulk storage godown in **Indore, Madhya Pradesh**—the logistics heart of India. We route express freight daily to commercial hubs across India.
            </p>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">1. Dispatch Velocities</h3>
              <p>
                Standard wholesale stock dispatches execute within **24 to 48 hours** following bank wire clearance. For custom FBA prep requirements (barcoding, specific FNSKU boxing blocks), please add an additional 24-hour buffer window.
              </p>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">2. B2B Freight Logistics Networks</h3>
              <p className="mb-2">
                We only partner with established commercial line-hauls and logistics services to guarantee consignment safety. Our standard partners include:
              </p>
              <ul className="list-disc pl-5 flex flex-col gap-1.5">
                <li>**Safexpress**: Recommended for heavy FTL (Full Truckload) and LTL (Less Than Truckload) consolidations.</li>
                <li>**BlueDart Cargo / Delhivery B2B**: Recommended for time-critical, air-freight express parcels.</li>
                <li>**Gati / Spoton**: Standard regional rail and roadway shipping networks.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">3. Volumetric Shipping Calculations</h3>
              <p>
                B2B cargo pricing is computed using volumetric weight configurations rather than simple gross weights. Our billing desk prints absolute packaging parameters on Proforma sheets, helping resellers cross-audit transportation charges with carriers.
              </p>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-primary mb-2">4. Damaged Goods & Claims</h3>
              <p>
                We inspect and cushion all parcels prior to cargo loading. Should any master cartons arrive at your shipping dock with structural damage, please take photos, record note notations on the carrier's delivery sheet (LR copy), and notify our sales agent within **24 hours** to process claims.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-6 mt-4 text-[10px] text-gray-400">
              Last Updated: July 2026 • Logistics Operations, Bindal International
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
