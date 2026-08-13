import React, { useState } from 'react';
import { 
  Phone, MessageSquare, MapPin, Clock, ShieldCheck, Mail, Printer, QrCode, 
  CheckCircle2, ChevronDown, ChevronUp, Copy, Check, Building2
} from 'lucide-react';
import { BusinessCard } from '../types';

interface CardViewProps {
  card: BusinessCard;
  onVerifyClick?: (registrationCode: string) => void;
}

export const CardView: React.FC<CardViewProps> = ({ card, onVerifyClick }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  // Determine theme styles for Professional Polish look
  const getThemeClasses = (color: string) => {
    switch (color) {
      case 'amber':
        return {
          bg: 'bg-white',
          border: 'border-amber-200 hover:border-amber-400',
          accent: 'text-amber-800',
          badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
          buttonBg: 'bg-amber-600 text-white hover:bg-amber-700 font-bold',
          headerBg: 'bg-amber-50/50'
        };
      case 'slate':
        return {
          bg: 'bg-white',
          border: 'border-slate-200 hover:border-slate-400',
          accent: 'text-slate-800',
          badgeBg: 'bg-slate-100 text-slate-700 border-slate-300',
          buttonBg: 'bg-slate-800 text-white hover:bg-slate-900 font-semibold',
          headerBg: 'bg-slate-50'
        };
      case 'crimson':
        return {
          bg: 'bg-white',
          border: 'border-rose-200 hover:border-rose-400',
          accent: 'text-rose-800',
          badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
          buttonBg: 'bg-rose-600 text-white hover:bg-rose-700 font-semibold',
          headerBg: 'bg-rose-50/50'
        };
      case 'emerald':
        return {
          bg: 'bg-white',
          border: 'border-emerald-200 hover:border-emerald-400',
          accent: 'text-emerald-800',
          badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          buttonBg: 'bg-emerald-600 text-white hover:bg-emerald-700 font-semibold',
          headerBg: 'bg-emerald-50/50'
        };
      case 'purple':
        return {
          bg: 'bg-white',
          border: 'border-purple-200 hover:border-purple-400',
          accent: 'text-purple-800',
          badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
          buttonBg: 'bg-purple-600 text-white hover:bg-purple-700 font-semibold',
          headerBg: 'bg-purple-50/50'
        };
      case 'sapphire':
      case 'indigo':
      default:
        return {
          bg: 'bg-white',
          border: 'border-slate-200 hover:border-indigo-300',
          accent: 'text-indigo-900',
          badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          buttonBg: 'bg-indigo-600 text-white hover:bg-indigo-700 font-semibold',
          headerBg: 'bg-slate-50/70'
        };
    }
  };

  const theme = getThemeClasses(card.themeColor || 'indigo');

  const handleCopyCode = () => {
    navigator.clipboard.writeText(card.registrationCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintCard = () => {
    window.print();
  };

  return (
    <div className={`rounded-2xl border ${theme.border} ${theme.bg} shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md flex flex-col justify-between`}>
      
      {/* Top Header */}
      <div className={`p-4 sm:p-5 ${theme.headerBg} border-b border-slate-100 flex items-start justify-between gap-3`}>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border ${theme.badgeBg}`}>
              {card.cardFormat.replace('_', ' ')}
            </span>
            <span className="text-[10px] font-mono font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
              {card.registrationCode}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight line-clamp-1">
            {card.title}
          </h3>
          <p className="text-xs text-slate-600 font-medium flex items-center gap-1.5 mt-0.5">
            <span className="text-indigo-600 font-bold">{card.ownerName}</span>
            <span>•</span>
            <span className="text-slate-500">{card.city}, {card.state}</span>
          </p>
        </div>

        {/* Verification Status */}
        <div className="text-right flex-shrink-0">
          {card.paymentStatus === 'verified' ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Me + U Verified</span>
            </div>
          ) : (
            <div className="flex flex-col items-end gap-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-semibold">
                Fee Pending: ₹500
              </span>
              {onVerifyClick && (
                <button
                  onClick={() => onVerifyClick(card.registrationCode)}
                  className="text-xs text-indigo-600 hover:underline font-bold"
                >
                  Verify Now →
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Body */}
      <div className="p-4 sm:p-5 space-y-4 flex-1">
        
        {/* Tagline / Headline */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <p className={`text-xs sm:text-sm font-bold italic text-slate-800`}>
            "{card.tagline}"
          </p>
        </div>

        {/* Business Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {card.description}
        </p>

        {/* Services & Offerings */}
        {card.servicesOrProducts && card.servicesOrProducts.length > 0 && (
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Key Offerings & Materials:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {card.servicesOrProducts.map((srv, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                  <span className="truncate">{srv}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedule & Timing */}
        {card.timing && (
          <div className="flex items-center gap-2 text-xs text-slate-700 bg-amber-50/80 px-3 py-2 rounded-lg border border-amber-200">
            <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span><strong>Timings / Schedule:</strong> {card.timing}</span>
          </div>
        )}

        {/* Location & Contact */}
        <div className="space-y-1 text-xs text-slate-600 pt-1 border-t border-slate-100">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
            <span>{card.address}, {card.city}, {card.state}</span>
          </div>
          {card.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span>{card.email}</span>
            </div>
          )}
        </div>

        {/* Expandable Specifications */}
        {card.specifications && Object.keys(card.specifications).length > 0 && (
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center justify-between w-full text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <span>Faculty, Materials, Certificates & Details</span>
              {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {showDetails && (
              <div className="mt-2 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700">
                {Object.entries(card.specifications).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1 border-b border-slate-200/60 last:border-0 last:pb-0">
                    <span className="font-semibold text-slate-500">{key}:</span>
                    <span className="font-bold text-slate-800">{value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* QR Code toggle view */}
        {showQr && (
          <div className="bg-slate-900 p-4 rounded-xl text-white text-center space-y-2 border border-slate-800 animate-fadeIn">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">Me + U Digital vCard QR Code</p>
            <div className="w-32 h-32 mx-auto bg-white p-2 rounded-lg flex flex-col items-center justify-center">
              <QrCode className="w-24 h-24 text-slate-900" />
            </div>
            <p className="text-[11px] font-mono text-slate-300">{card.registrationCode}</p>
            <p className="text-[10px] text-slate-400">Scan with any smartphone camera to view business card</p>
          </div>
        )}

      </div>

      {/* Footer Controls */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
        
        {/* Left Actions */}
        <div className="flex items-center gap-2">
          <a
            href={`tel:${card.phone}`}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>

          {card.whatsapp && (
            <a
              href={`https://wa.me/${card.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(card.title)}!%20I%20saw%20your%20Me%20%2B%20U%20card.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          )}
        </div>

        {/* Right Tools */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowQr(!showQr)}
            title="Toggle QR Code"
            className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <QrCode className="w-4 h-4 text-indigo-600" />
          </button>

          <button
            onClick={handleCopyCode}
            title="Copy Registration Code"
            className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors flex items-center gap-1"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handlePrintCard}
            title="Print or Save Card"
            className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-600" />
          </button>
        </div>

      </div>

    </div>
  );
};
