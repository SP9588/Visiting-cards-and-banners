import React from 'react';
import { Building2, Search, PlusCircle, Sparkles, ShieldCheck, UserCheck, CreditCard } from 'lucide-react';

interface NavbarProps {
  activeTab: 'directory' | 'register' | 'aistudio' | 'about';
  setActiveTab: (tab: 'directory' | 'register' | 'aistudio' | 'about') => void;
  verifiedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, verifiedCount }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('directory')}>
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200 text-white font-bold">
              <span className="text-lg tracking-tighter">M+U</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-800">
                  Me + U
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  ₹500 Ledger
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium hidden sm:block uppercase tracking-wider">
                Universal Business & Job Poster Portal
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('directory')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'directory'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-100'
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Search Directory</span>
            </button>

            <button
              onClick={() => setActiveTab('register')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'register'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-100'
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <PlusCircle className="w-4 h-4 text-indigo-500" />
              <span>Register Business (₹500)</span>
            </button>

            <button
              onClick={() => setActiveTab('aistudio')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'aistudio'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-100'
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="hidden md:inline">AI Studio</span>
              <span className="md:hidden">AI</span>
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'about'
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-100'
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span className="hidden lg:inline">About Me & MIS</span>
              <span className="lg:hidden">About</span>
            </button>
          </nav>

          {/* Security Badge */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="font-semibold text-[11px] uppercase tracking-wider">Encrypted API Keys</span>
          </div>

        </div>
      </div>
    </header>
  );
};
