import React, { useState, useEffect } from 'react';
import { 
  Building2, Search, PlusCircle, Sparkles, ShieldCheck, UserCheck, 
  Layers, Lock, CheckCircle2, QrCode, DollarSign, Award, RefreshCw, AlertCircle
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { CategoryBar } from './components/CategoryBar';
import { CardView } from './components/CardView';
import { RegisterForm } from './components/RegisterForm';
import { AiStudio } from './components/AiStudio';
import { AboutView } from './components/AboutView';
import { PaymentModal } from './components/PaymentModal';
import { BusinessCard, CategoryType, CardFormat } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'directory' | 'register' | 'aistudio' | 'about'>('directory');
  const [cards, setCards] = useState<BusinessCard[]>([]);
  const [loadingCards, setLoadingCards] = useState(true);
  
  // Filters
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedFormat, setSelectedFormat] = useState<CardFormat | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Payment Modal state
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [activePaymentCode, setActivePaymentCode] = useState('');
  const [activePaymentTitle, setActivePaymentTitle] = useState('');

  // Stats
  const [stats, setStats] = useState({ total: 0, verified: 0, categoriesCount: 0 });

  // Fetch Cards
  const fetchDirectory = async () => {
    setLoadingCards(true);
    try {
      const url = new URL('/api/cards', window.location.origin);
      if (selectedCategory !== 'all') url.searchParams.append('category', selectedCategory);
      if (selectedFormat !== 'all') url.searchParams.append('format', selectedFormat);
      if (searchQuery.trim()) url.searchParams.append('query', searchQuery.trim());

      const res = await fetch(url.toString());
      const data = await res.json();
      if (data.success && data.cards) {
        setCards(data.cards);
        setStats({
          total: data.total,
          verified: data.cards.filter((c: BusinessCard) => c.paymentStatus === 'verified').length,
          categoriesCount: 14
        });
      }
    } catch (err) {
      console.error('Failed to load directory cards:', err);
    } finally {
      setLoadingCards(false);
    }
  };

  useEffect(() => {
    fetchDirectory();
  }, [selectedCategory, selectedFormat, searchQuery]);

  // Handle successful registration -> trigger payment modal
  const handleRegistrationSuccess = (card: BusinessCard, regCode: string) => {
    setActivePaymentCode(regCode);
    setActivePaymentTitle(card.title);
    setPaymentModalOpen(true);
    fetchDirectory();
  };

  // Handle payment verification success
  const handlePaymentSuccess = (upiRef: string, txnId: string) => {
    setPaymentModalOpen(false);
    fetchDirectory();
    setActiveTab('directory');
  };

  // Open payment modal for unverified card in directory
  const handleVerifyClick = (regCode: string) => {
    const card = cards.find(c => c.registrationCode === regCode);
    setActivePaymentCode(regCode);
    setActivePaymentTitle(card ? card.title : 'Business Listing');
    setPaymentModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      
      {/* Navbar Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        verifiedCount={stats.verified}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        
        {/* Tab 1: Directory Search View */}
        {activeTab === 'directory' && (
          <div className="space-y-6">
            
            {/* Category & Search Filtering Bar */}
            <CategoryBar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedFormat={selectedFormat}
              setSelectedFormat={setSelectedFormat}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              totalCards={cards.length}
            />

            {/* Directory Cards Grid & Sidebar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Main Cards Feed (8 Cols) */}
                <div className="lg:col-span-8 space-y-4">
                  
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                        Live Business & Job Listings
                      </h2>
                      <p className="text-xs text-slate-500">
                        Whole-world business directory, raw materials, visiting cards & banners
                      </p>
                    </div>

                    <button
                      onClick={fetchDirectory}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors flex items-center gap-1 text-xs font-semibold"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingCards ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {loadingCards ? (
                    <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
                      <RefreshCw className="w-8 h-8 mx-auto text-indigo-600 animate-spin" />
                      <p className="text-sm font-semibold text-slate-600">
                        Searching automated memory database...
                      </p>
                    </div>
                  ) : cards.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {cards.map((card) => (
                        <CardView
                          key={card.id}
                          card={card}
                          onVerifyClick={handleVerifyClick}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
                      <AlertCircle className="w-10 h-10 mx-auto text-slate-400" />
                      <h3 className="text-base font-bold text-slate-800">No matching listings found</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Try clearing search keywords or register your business card to add it to the directory.
                      </p>
                      <button
                        onClick={() => setActiveTab('register')}
                        className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 shadow-sm transition-all"
                      >
                        Register New Card (₹500)
                      </button>
                    </div>
                  )}

                </div>

                {/* Right Sidebar: Me + U Digital Universal ID (4 Cols) */}
                <aside className="lg:col-span-4 space-y-6">
                  
                  {/* Hero Digital Card Banner */}
                  <div className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-indigo-900 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden space-y-5">
                    <div className="relative z-10 space-y-4">
                      <div>
                        <h2 className="text-3xl font-black italic tracking-tight text-white">Me + U</h2>
                        <p className="text-indigo-200 text-xs font-semibold uppercase tracking-widest mt-0.5">
                          Universal Business Digital Ledger
                        </p>
                      </div>

                      <div className="space-y-2 text-xs border-y border-indigo-500/30 py-3">
                        <div className="flex justify-between items-center">
                          <span className="text-indigo-200">Mandatory Registration</span>
                          <span className="font-extrabold text-amber-300 text-sm">₹ 500.00 INR</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-indigo-200">Database Engine</span>
                          <span className="font-bold text-emerald-300 text-[10px] uppercase">Automated Memory Sync</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-indigo-200">API Key Protocol</span>
                          <span className="font-mono text-emerald-400 text-[10px]">Server Encrypted</span>
                        </div>
                      </div>

                      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex flex-col items-center gap-3 border border-white/20 text-center">
                        <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
                          SCAN AND PAY RUPEES 500
                        </span>
                        <div className="w-28 h-28 bg-white p-2 rounded-lg shadow-md flex items-center justify-center">
                          <img
                            src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR"
                            alt="SCAN AND PAY RUPEES 500"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <p className="text-[11px] font-bold text-amber-200 uppercase tracking-tight">
                          SCAN AND PAY RUPEES 500
                        </p>
                        <button
                          onClick={() => setActiveTab('register')}
                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs py-2.5 rounded-lg shadow-md uppercase tracking-wider transition-colors"
                        >
                          Register Business Now
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* License & Owner Info Box */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                      <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                        Ownership & License Info
                      </h3>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-600">
                          <UserCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 uppercase">Santosh Prasad</p>
                          <p className="text-[10px] text-slate-500">Solo Developer & Private Owner</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-600">
                          <Award className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 uppercase">Full MIS License</p>
                          <p className="text-[10px] text-slate-500 leading-tight">
                            Privately owned & copyrighted. Encryption across all endpoints.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-600">
                          <Lock className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 uppercase">No Key Exposure</p>
                          <p className="text-[10px] text-slate-500 leading-tight">
                            Secret keys processed server-side only (`server.ts`). Never displayed in frontend.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 text-center">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">
                        Copyright © 12.08.2026 • Santosh Prasad
                      </p>
                    </div>
                  </div>

                </aside>

              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Register Form View */}
        {activeTab === 'register' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <RegisterForm
              onSuccess={handleRegistrationSuccess}
              onOpenAiHelper={() => setActiveTab('aistudio')}
            />
          </div>
        )}

        {/* Tab 3: AI Copy Studio View */}
        {activeTab === 'aistudio' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AiStudio />
          </div>
        )}

        {/* Tab 4: About View */}
        {activeTab === 'about' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AboutView />
          </div>
        )}

      </main>

      {/* Payment Gateway Modal */}
      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        registrationCode={activePaymentCode}
        businessTitle={activePaymentTitle}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Persistent Status Footer Bar */}
      <footer className="fixed bottom-0 inset-x-0 bg-slate-900 border-t border-slate-800 text-white py-2 px-4 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-2 z-30 text-xs">
        <div className="flex items-center gap-3 text-[11px] font-mono">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <Lock className="w-3.5 h-3.5" />
            <span>ENCRYPTION: ACTIVE [MIS LICENSE SECURED]</span>
          </div>
          <span className="text-slate-600 hidden md:inline">|</span>
          <span className="text-slate-400 hidden md:inline">Santosh Prasad (Solo) © 12.08.2026</span>
        </div>

        <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-wider text-slate-400">
          <span>GitHub / Vercel Deploy Ready</span>
          <div className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Automated Database Synced</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
