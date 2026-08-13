import React from 'react';
import { 
  UserCheck, ShieldCheck, Lock, Code2, Github, Globe, FileText, CheckCircle2, Award, Key, DollarSign
} from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-4xl mx-auto space-y-8">
      
      {/* Header Profile Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg space-y-4 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600 border-2 border-indigo-400 flex items-center justify-center font-bold text-2xl text-white shadow-xl">
              SP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-white">
                  SANTOSH PRASAD
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold">
                  Solo Developer & Owner
                </span>
              </div>
              <p className="text-xs text-indigo-200 mt-1 font-medium">
                Privately Owned Software Application • Full MIS License Holder
              </p>
            </div>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-right space-y-1 text-xs">
            <p className="text-slate-400 text-[10px] uppercase font-bold">Copyright Statement</p>
            <p className="font-extrabold text-amber-300">© 12 . 08 . 2026</p>
            <p className="text-slate-300 text-[10px]">All Rights Privately Reserved</p>
          </div>
        </div>
      </div>

      {/* Grid Features & Compliance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Security & API Key Protocol */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <Lock className="w-5 h-5" />
            <span>API Secret Key & Bank Details Protection</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            In compliance with strict security standards, all Gemini API keys, Bank Account Numbers, Branch Names, IFSC codes, and UPI ID keys remain static in the server backend (`server.ts` / `.env`). At no time are any secret keys or bank credentials displayed or exposed to browser clients.
          </p>
          <div className="p-2.5 bg-slate-900 text-emerald-400 rounded-xl text-[11px] font-mono border border-slate-800 flex items-center justify-between">
            <span>BACKEND STATIC SECRETS: ACTIVE</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        {/* Mandatory Fee & Payment Gateway */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <DollarSign className="w-5 h-5" />
            <span>Encrypted Registration Fee Gateway</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Business registrations utilize an encrypted server-side gateway with a standard registration fee of ₹500.00 INR. All transactions are securely logged without exposing sensitive bank credentials.
          </p>
          <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-semibold border border-indigo-200 flex items-center justify-between">
            <span>Registration Fee: ₹500.00 INR</span>
            <span>Server Encrypted</span>
          </div>
        </div>

        {/* Automated Database Memory */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <Code2 className="w-5 h-5" />
            <span>Automated In-Memory Database & Live Updates</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Directory records are automatically saved in server memory and instantly returned to visitors upon front-end searching. Real-time updates occur whenever new business entries are published or verified.
          </p>
          <div className="p-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold border border-slate-200">
            <span>Automated Syncing & Server-Side Persistence</span>
          </div>
        </div>

        {/* Deployment Readiness */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <Globe className="w-5 h-5" />
            <span>Deployment Target: GitHub & Vercel Ready</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Designed and configured for seamless deployment to Vercel or GitHub repositories. Fully packaged with Express node server, ESBuild CJS bundling, and Vite SPA client architecture.
          </p>
          <div className="p-2.5 bg-slate-900 text-slate-300 rounded-xl text-xs font-mono flex items-center justify-between">
            <span>Repo Ready: GitHub / Vercel</span>
            <Github className="w-4 h-4 text-white" />
          </div>
        </div>

      </div>

      {/* Covered Business Directory Scope */}
      <div className="p-5 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-3">
        <h3 className="text-sm font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-2">
          <Award className="w-4 h-4 text-indigo-600" />
          Supported Business & Industry Scope:
        </h3>
        <p className="text-xs text-indigo-950 leading-relaxed">
          General Stores, Jewellery & Gold Shops, Fashion & Cloth Shops, Utensil & Shoe Business, Lawyer Visiting Cards, Hospital & Clinic Visiting Cards, Corporate Business Cards, Real Estate Construction, Raw Materials (Cements, Iron Rods, TMT Steel, Ceramics, Bricks), Transportation & Touring Schedule Inquiries, Music & Vocal Coaching Academies, Dance Form Banners (Kathak, Bharatanatyam, Hip-Hop), New School Admission Banners, Mobile & Electronics Shops.
        </p>
      </div>

      {/* Footer License */}
      <div className="pt-4 border-t border-slate-200 text-center text-xs text-slate-500 space-y-1">
        <p className="font-semibold text-slate-700">
          DEVELOPER: SANTOSH PRASAD ( SOLO ) • PRIVACY: OWNED PRIVATELY
        </p>
        <p className="text-[11px] text-slate-400">
          MIS License Certification Code: MIS-SP-2026-PRIV-1208 • Version 1.0.8.2026
        </p>
      </div>

    </div>
  );
};
