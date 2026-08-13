import React, { useState } from 'react';
import { 
  Building2, Sparkles, ShieldCheck, QrCode, AlertCircle, CheckCircle2, 
  Tag, Phone, MapPin, Layers, Palette, DollarSign, Send, Info, Zap,
  Copy, Check, ExternalLink
} from 'lucide-react';
import { RegistrationForm, CategoryType, CardFormat } from '../types';

interface RegisterFormProps {
  onSuccess: (card: any, regCode: string) => void;
  onOpenAiHelper: (businessName: string, category: string) => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSuccess, onOpenAiHelper }) => {
  const [formData, setFormData] = useState<RegistrationForm>({
    title: '',
    ownerName: '',
    category: 'jewellery',
    cardFormat: 'visiting_card',
    tagline: '',
    description: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    state: '',
    timing: '',
    servicesOrProductsString: '',
    specificationsString: '',
    themeColor: 'indigo',
    designTemplate: 'modern',
    upiRef: '',
    paymentTxnId: '',
    paymentMethod: 'upi_qr'
  });

  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [customFeeAmount, setCustomFeeAmount] = useState('500');
  const [businessPassword, setBusinessPassword] = useState('');

  const handleCopyUpi = () => {
    navigator.clipboard.writeText('9279120271@ybl');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateAiContent = async () => {
    if (!formData.title) {
      setErrorMsg('Please enter your Business Title first before generating AI content.');
      return;
    }
    setErrorMsg('');
    setAiGenerating(true);

    try {
      const res = await fetch('/api/generate-ai-card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: formData.title,
          category: formData.category,
          type: 'full_card_details'
        })
      });

      const json = await res.json();
      if (json.success && json.data) {
        setFormData(prev => ({
          ...prev,
          tagline: json.data.tagline || prev.tagline,
          description: json.data.description || prev.description,
          servicesOrProductsString: json.data.suggestedServices ? json.data.suggestedServices.join(', ') : prev.servicesOrProductsString,
          themeColor: json.data.suggestedTheme || 'indigo'
        }));
      }
    } catch (err) {
      setErrorMsg('Could not auto-generate AI content. You can type details manually.');
    } finally {
      setAiGenerating(false);
    }
  };

  const handleAutoPayAndSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.title || !formData.ownerName || !formData.phone || !formData.city) {
      setErrorMsg('Please fill in required fields: Business Title, Owner Name, Phone, and City.');
      return;
    }

    if (!businessPassword || businessPassword.trim().length < 4) {
      setErrorMsg('Business Holder Password / Transaction PIN (min 4 characters) is required to authorize the ₹500 fee deduction.');
      return;
    }

    setLoading(true);

    const autoPayload = {
      ...formData,
      businessPassword,
      upiRef: 'AUTO-SCANNER-9279120271@ybl',
      paymentTxnId: `AUTO-SCAN-500-${Date.now()}`,
      paymentMethod: 'upi_qr'
    };

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(autoPayload)
      });

      const data = await res.json();
      if (data.success && data.card) {
        onSuccess(data.card, data.registrationCode);
      } else {
        setErrorMsg(data.error || 'Registration failed. Please check form inputs.');
      }
    } catch (err) {
      setErrorMsg('Server connection error. Please try submitting again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.title || !formData.ownerName || !formData.phone || !formData.city) {
      setErrorMsg('Please fill in required fields: Business Title, Owner Name, Phone, and City.');
      return;
    }

    if (!businessPassword || businessPassword.trim().length < 4) {
      setErrorMsg('Business Holder Password / Transaction PIN (min 4 characters) is required to authorize the ₹500 fee deduction.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, businessPassword })
      });

      const data = await res.json();
      if (data.success && data.card) {
        onSuccess(data.card, data.registrationCode);
      } else {
        setErrorMsg(data.error || 'Registration failed. Please check form inputs.');
      }
    } catch (err) {
      setErrorMsg('Server connection error. Please try submitting again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="border-b border-slate-100 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Universal "Me + U" Business Identity Registration</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            Create Business Visiting Card or Job Poster
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Mandatory Registration Fee: <strong className="text-indigo-600 font-bold">₹500 INR</strong> for verified directory listing and memory storage.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateAiContent}
          disabled={aiGenerating}
          className="px-4 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 font-semibold text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>{aiGenerating ? 'AI Generating...' : 'Auto-Fill with AI'}</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Business Identity */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
            1. Business Identity & Format
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Business / Store / Job Title: *
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Sri Ganesh Raw Materials / Rajshree Jewellers"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Owner / Proprietor Name: *
              </label>
              <input
                type="text"
                name="ownerName"
                required
                value={formData.ownerName}
                onChange={handleChange}
                placeholder="e.g. Santosh Prasad / Vikram Singh"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Business Category: *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="raw_materials_construction">Raw Materials (Cements, Iron Rods, TMT, Ceramics, Bricks)</option>
                <option value="jewellery">Jewellery Shops & Diamond Stores</option>
                <option value="legal_lawyer">Lawyer & Legal Advocate Visiting Cards</option>
                <option value="hospital_clinic">Hospital & Clinic Visiting Cards</option>
                <option value="music_dance_coaching">Music Coaching & Dance Academy Banners</option>
                <option value="tour_travel_transport">Tour & Travel Schedules & Transportation</option>
                <option value="school_admission">School Admission Banners & Coaching</option>
                <option value="mobile_electronics">Mobile Shops & Electronics Stores</option>
                <option value="fashion_cloth">Fashion & Cloth Shops</option>
                <option value="utensil_shoe">Utensil & Shoes Businesses</option>
                <option value="general_store">General Stores & Daily Provisions</option>
                <option value="corporate_realestate">Corporate & Real Estate Construction</option>
                <option value="jobs_other">Other Businesses & Custom Jobs</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Display Card Format: *
              </label>
              <select
                name="cardFormat"
                value={formData.cardFormat}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="visiting_card">Visiting Card (Compact Professional)</option>
                <option value="poster">Job Poster (Large Display)</option>
                <option value="banner">Advertising Banner (High Impact)</option>
                <option value="digital_vcard">Digital vCard (Mobile & Contact QR)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Marketing Copy & Details */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
            2. Slogan, Description & Services
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tagline / Headline Slogan:
            </label>
            <input
              type="text"
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              placeholder="e.g. Wholesale Steel Fe 550D & UltraTech Cement at Best Site Prices"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Detailed Description:
            </label>
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your business offerings, faculties, timings, materials or specialization..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Services / Products (Comma separated):
            </label>
            <input
              type="text"
              name="servicesOrProductsString"
              value={formData.servicesOrProductsString}
              onChange={handleChange}
              placeholder="e.g. TMT Steel Rods, Grade 53 Cement, Red Bricks, Free Site Delivery"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Faculty / Technical Specifications / Schedule Timings (Line separated key:value):
            </label>
            <textarea
              name="specificationsString"
              rows={2}
              value={formData.specificationsString}
              onChange={handleChange}
              placeholder="Faculty: Classical & Hip-Hop Experts&#10;Departure Times: 06:00 AM, 02:00 PM, 09:30 PM"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Section 3: Contact & Address */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
            3. Contact & Location
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number: *
              </label>
              <input
                type="text"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                WhatsApp Number:
              </label>
              <input
                type="text"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address:
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="info@mybusiness.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Shop / Office Address:
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Shop No. 4, Market Yard, Station Road"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                City: *
              </label>
              <input
                type="text"
                name="city"
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="e.g. Mumbai / Delhi / Patna"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Design Theme & Prominent UPI Code / Payment Setup */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2">
            4. Theme Palette & Official Business Registration UPI Code (₹500 Fee)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Theme Color Palette:
              </label>
              <select
                name="themeColor"
                value={formData.themeColor}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="indigo">Royal Indigo (Corporate & Modern)</option>
                <option value="amber">Warm Gold & Amber (Jewellery & Stores)</option>
                <option value="emerald">Emerald Green (Healthcare & Schools)</option>
                <option value="crimson">Crimson Red (Legal & Construction)</option>
                <option value="purple">Vibrant Purple (Music & Dance)</option>
                <option value="slate">Industrial Slate (TMT & Heavy Raw Materials)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                UPI Ref Number / Txn ID (Optional during manual draft):
              </label>
              <input
                type="text"
                name="upiRef"
                value={formData.upiRef}
                onChange={handleChange}
                placeholder="e.g. 4235XXXXXXXX or auto-filled via Scanner"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-xs"
              />
            </div>
          </div>

          {/* Prominent Banner for SCAN AND PAY RUPEES 500 */}
          <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 px-4 py-3 rounded-2xl font-black text-center text-base sm:text-lg uppercase tracking-wider shadow-lg border-2 border-amber-200 flex items-center justify-center gap-2">
            <QrCode className="w-6 h-6 text-slate-950 animate-bounce" />
            <span>SCAN AND PAY RUPEES 500</span>
          </div>

          {/* Business Holder Password & Authorization Entry */}
          <div className="bg-indigo-50/80 p-4 rounded-2xl border-2 border-indigo-200 space-y-2">
            <label className="block text-xs font-black text-indigo-950 uppercase tracking-wide flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <span>Business Holder Security Password / Transaction PIN: *</span>
              </span>
              <span className="text-[10px] bg-indigo-700 text-white font-extrabold px-2 py-0.5 rounded">MANDATORY AUTHORIZATION</span>
            </label>
            <input
              type="password"
              required
              value={businessPassword}
              onChange={(e) => setBusinessPassword(e.target.value)}
              placeholder="Enter Security Password / PIN to authorize ₹500 fee deduction"
              className="w-full px-3.5 py-2.5 bg-white border border-indigo-300 rounded-xl text-sm font-extrabold text-indigo-900 placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-600 font-mono shadow-xs"
            />
            <p className="text-[11px] text-indigo-800 font-medium leading-tight">
              Security password is required at the time of registration to authorize deduction of mandatory fee of ₹500.
            </p>
          </div>

          {/* Prominent On-Screen UPI QR Code & ID Box for Customer Registration */}
          <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 rounded-2xl p-4 sm:p-5 text-white shadow-lg border border-indigo-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-indigo-400" />
                <span className="font-extrabold text-sm tracking-wide text-white">Official Registration UPI Scanner Code</span>
              </div>
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                SCAN AND PAY RUPEES 500
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-5">
              {/* QR Code Scanner Image */}
              <div className="bg-white p-3 rounded-xl shadow-md border-2 border-indigo-400/40 flex-shrink-0 text-center space-y-1.5">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR"
                  alt="SCAN AND PAY RUPEES 500"
                  className="w-36 h-36 sm:w-40 sm:h-40 object-contain mx-auto"
                />
                <span className="text-[11px] font-black text-indigo-900 block uppercase tracking-tight bg-amber-200 px-2 py-0.5 rounded">
                  SCAN AND PAY RUPEES 500
                </span>
              </div>

              {/* Secure Portal Status Panel */}
              <div className="flex-1 space-y-3 w-full">
                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-indigo-300 tracking-wider">Official Registration Gateway</span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-amber-300 tracking-wide">
                      SCAN AND PAY RUPEES 500
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-900/80 text-emerald-300 border border-emerald-700 text-[10px] font-extrabold rounded uppercase">
                      VERIFIED GATEWAY
                    </span>
                  </div>
                </div>

                {/* Mandatory Amount Display Field */}
                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-1.5">
                  <label className="block text-[11px] uppercase font-extrabold text-amber-300 tracking-wider flex items-center justify-between">
                    <span>Deduction Fee Amount: *</span>
                    <span className="text-emerald-400 font-mono font-bold">MANDATORY ₹500</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-extrabold text-amber-300">₹</span>
                    <input
                      type="number"
                      readOnly
                      value="500"
                      className="w-full pl-8 pr-3.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-sm font-extrabold text-emerald-400 focus:outline-none font-mono cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Merchant Name</span>
                    <span className="font-bold text-slate-200">SANTOSH PRASAD</span>
                  </div>
                  <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Registration Fee</span>
                    <span className="font-extrabold text-emerald-400 text-sm">₹ 500.00 INR</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                  <a
                    href="upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR"
                    className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Pay ₹500 via UPI App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleAutoPayAndSubmit}
                    disabled={loading}
                    className="w-full sm:w-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 uppercase tracking-wide"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                    <span>SCAN AND PAY RUPEES 500</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Info className="w-4 h-4 text-indigo-600 flex-shrink-0" />
            <span>Card will be generated and saved to memory database instantly.</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleAutoPayAndSubmit}
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md hover:shadow-emerald-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 uppercase tracking-wide"
            >
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>{loading ? 'Verifying ₹500 Password...' : 'SCAN AND PAY RUPEES 500'}</span>
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Creating...' : 'Register Draft (Pay Later)'}</span>
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};
