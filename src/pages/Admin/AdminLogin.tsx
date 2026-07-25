import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Lock, ShieldAlert, KeyRound, ArrowRight } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { loginAdmin } = useApp();
  const [accessCode, setAccessCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin(accessCode);
  };

  return (
    <div className="pt-28 pb-20 min-h-[90vh] flex items-center justify-center relative bg-grid">
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full mx-6 relative z-10">
        
        {/* Border Glow card */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-premium flex flex-col gap-6 text-left">
          
          {/* Header icon */}
          <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white">
              <Lock size={20} />
            </div>
            <div>
              <h2 className="font-extrabold text-lg text-primary leading-none">
                Enterprise Dashboard
              </h2>
              <span className="text-[10px] tracking-[0.25em] font-bold text-accent block uppercase mt-1">
                Security Core
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            Authorized admin access only. Please enter the cryptographic authorization code to unlock database records, dealer applications, and quotes.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                Security Access Code
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  className="w-full bg-secondary border border-gray-100 rounded-xl py-3 pl-10 pr-4 text-xs font-bold focus:outline-none focus:border-accent"
                />
                <KeyRound size={14} className="absolute left-3.5 top-3.5 text-gray-400" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-accent text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 shadow-premium hover:shadow-glow hover:-translate-y-0.5"
            >
              <span>Unlock Admin Console</span>
              <ArrowRight size={14} />
            </button>
          </form>

          {/* Verification Warning */}
          <div className="flex gap-2.5 items-start bg-gray-50 border border-gray-100 p-3.5 rounded-xl text-[10px] text-gray-400 font-semibold leading-normal">
            <ShieldAlert className="text-gray-500 flex-shrink-0 mt-0.5" size={14} />
            <div>
              <p>Demo Credentials: <strong>admin123</strong> or <strong>bindal2026</strong></p>
              <p className="mt-0.5">All authentication attempts and administrative operations are indexed in security audits.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
