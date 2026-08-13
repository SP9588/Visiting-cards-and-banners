import React, { useState } from 'react';
import { Sparkles, Bot, Copy, Check, Send, ShieldCheck, Lock, Layers } from 'lucide-react';
import { AiGenerateResponse } from '../types';

export const AiStudio: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('raw_materials_construction');
  const [keywords, setKeywords] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiGenerateResponse | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) {
      setErrorMsg('Please enter a business or shop name.');
      return;
    }

    setErrorMsg('');
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/generate-ai-card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: businessName.trim(),
          category,
          keywords: keywords.trim(),
          type: 'full_card_details'
        })
      });

      const json = await res.json();
      if (json.success && json.data) {
        setResult(json.data);
      } else {
        setErrorMsg(json.error || 'AI Studio copy generation failed.');
      }
    } catch (err) {
      setErrorMsg('Server communication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="border-b border-slate-100 pb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-2">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>Server-Side Gemini 3.6 Flash Engine</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-800">
          Me + U AI Copy Studio & Poster Writer
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Generate catchy slogans, professional visiting card headlines, and high-impact poster bullet points in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Form Column */}
        <form onSubmit={handleGenerate} className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business / Shop Title: *
            </label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Mahavir Iron & Cement / Sangeet Studio"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Category:
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="raw_materials_construction">Cement, Iron Rods, TMT & Bricks</option>
              <option value="jewellery">Jewellery & Diamond Showroom</option>
              <option value="legal_lawyer">Lawyer & Legal Practice</option>
              <option value="hospital_clinic">Hospital, Doctors & Clinic</option>
              <option value="music_dance_coaching">Music, Vocal & Dance Academy</option>
              <option value="tour_travel_transport">Tour & Travel Bus Schedules</option>
              <option value="school_admission">School & College Admissions</option>
              <option value="mobile_electronics">Mobile & Electronics Store</option>
              <option value="fashion_cloth">Fashion, Garments & Shoes</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Special Keywords / USPs:
            </label>
            <textarea
              rows={3}
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. 550D TMT, Free site delivery, Kathak certified faculty, 24x7 OPD..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Bot className="w-4 h-4" />
            <span>{loading ? 'AI Writing Copy...' : 'Generate Card Copy with AI'}</span>
          </button>

          {errorMsg && (
            <p className="text-xs text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-200">
              {errorMsg}
            </p>
          )}

          {/* Security Banner */}
          <div className="p-3 bg-slate-900 text-white rounded-xl text-[11px] space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono">
              <Lock className="w-3.5 h-3.5" />
              <span>SECURITY PROTOCOL: ENCRYPTED</span>
            </div>
            <p className="text-slate-400 text-[10px] leading-tight">
              Gemini API Key is processed exclusively on server side (`server.ts`). Zero front-end key exposure during requests or rendering.
            </p>
          </div>
        </form>

        {/* Right Output Column */}
        <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-5 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" /> AI Generated Copy Results:
            </h3>

            {result ? (
              <div className="space-y-4">
                
                {/* Slogan */}
                {result.tagline && (
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-indigo-600 uppercase">Suggested Tagline:</span>
                      <button
                        onClick={() => copyToClipboard(result.tagline || '', 'tagline')}
                        className="text-xs text-slate-500 hover:text-indigo-600 flex items-center gap-1"
                      >
                        {copiedField === 'tagline' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedField === 'tagline' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 italic">
                      "{result.tagline}"
                    </p>
                  </div>
                )}

                {/* Description */}
                {result.description && (
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-indigo-600 uppercase">Business Highlight Description:</span>
                      <button
                        onClick={() => copyToClipboard(result.description || '', 'description')}
                        className="text-xs text-slate-500 hover:text-indigo-600 flex items-center gap-1"
                      >
                        {copiedField === 'description' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedField === 'description' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {result.description}
                    </p>
                  </div>
                )}

                {/* Services Bullets */}
                {result.suggestedServices && result.suggestedServices.length > 0 && (
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-indigo-600 uppercase">Key Services Bullets:</span>
                      <button
                        onClick={() => copyToClipboard(result.suggestedServices?.join(', ') || '', 'services')}
                        className="text-xs text-slate-500 hover:text-indigo-600 flex items-center gap-1"
                      >
                        {copiedField === 'services' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedField === 'services' ? 'Copied All' : 'Copy Bullets'}</span>
                      </button>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                      {result.suggestedServices.map((s, i) => (
                        <li key={i} className="flex items-center gap-1.5 bg-slate-50 p-2 rounded border border-slate-100">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 space-y-2">
                <Bot className="w-12 h-12 mx-auto text-slate-300" />
                <p className="text-xs font-medium">
                  Enter your business name on the left and click "Generate Card Copy" to receive AI-crafted taglines and poster copy.
                </p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-200 text-center">
            <span className="text-[10px] text-slate-400 font-mono uppercase">
              Powered by Gemini 3.6 Flash • Server-Side API Architecture
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
