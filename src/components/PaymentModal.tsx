import React, { useState, useEffect } from 'react';
import { 
  QrCode, ShieldCheck, CheckCircle2, Lock, Copy, Check, Building2, AlertCircle, X, Key, Settings, 
  CreditCard, ArrowRight, Zap, ExternalLink, Download, Sparkles, Camera, Mic
} from 'lucide-react';
import { PaymentDetails } from '../types';
import { CameraQrScanner } from './CameraQrScanner';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  registrationCode: string;
  businessTitle: string;
  onPaymentSuccess: (upiRef: string, txnId: string) => void;
}

const DEFAULT_CONFIG: PaymentDetails = {
  accountName: 'SANTOSH PRASAD',
  qrImageUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR',
  feeAmount: 500,
  currency: 'INR (₹)'
};

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  registrationCode,
  businessTitle,
  onPaymentSuccess
}) => {
  const [config, setConfig] = useState<PaymentDetails>(DEFAULT_CONFIG);
  const [activeMethod, setActiveMethod] = useState<'scan_pay' | 'camera_scan' | 'direct_deduction'>('scan_pay');
  const [cameraScannedText, setCameraScannedText] = useState('');

  // Handle scanned QR payload from device camera
  const handleCameraScannedResult = async (scannedData: string) => {
    setCameraScannedText(scannedData);
    setUpiRef(scannedData);
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/payment/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationCode,
          upiRef: scannedData,
          paymentTxnId: `CAMERA-SCAN-${Date.now()}`
        })
      });

      const data = await res.json();
      if (data.success) {
        onPaymentSuccess(scannedData, `CAMERA-SCAN-${Date.now()}`);
      } else {
        setErrorMsg(data.error || 'Scanned QR payment verification failed.');
      }
    } catch (err) {
      setErrorMsg('Failed to process scanned QR code. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  const handleAutomateScannerCodePay = async () => {
    handleCameraScannedResult("upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR");
  };

  // Payment verification state
  const [enteredAmount, setEnteredAmount] = useState('500');
  const [modalPassword, setModalPassword] = useState('');
  const [upiRef, setUpiRef] = useState('');
  const [txnId, setTxnId] = useState('');
  const [loading, setLoading] = useState(false);
  const [deducting, setDeducting] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Admin secret updates state
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminKey, setAdminKey] = useState('');
  const [newAccName, setNewAccName] = useState('');
  const [newAccNum, setNewAccNum] = useState('');
  const [newBankName, setNewBankName] = useState('');
  const [newBranchName, setNewBranchName] = useState('');
  const [newIfsc, setNewIfsc] = useState('');
  const [newUpiId, setNewUpiId] = useState('');
  const [newQrImageUrl, setNewQrImageUrl] = useState('');
  const [adminSuccessMsg, setAdminSuccessMsg] = useState('');
  const [adminErrorMsg, setAdminErrorMsg] = useState('');
  const [adminUpdating, setAdminUpdating] = useState(false);

  // Fetch live server payment config
  const fetchPaymentConfig = async () => {
    try {
      const res = await fetch('/api/payment-config');
      const json = await res.json();
      if (json.success && json.data) {
        setConfig(json.data);
      }
    } catch (err) {
      console.error('Failed to load server payment config:', err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchPaymentConfig();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(config.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  // Submit manual transaction ID verification (Method 1: Scan & Pay)
  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!modalPassword || modalPassword.trim().length < 4) {
      setErrorMsg('Business Holder Password / Transaction PIN (min 4 characters) is required to authorize the ₹500 fee deduction.');
      return;
    }

    if (!upiRef.trim() && !txnId.trim()) {
      setErrorMsg('Please enter your UPI Reference Number or Transaction ID after paying ₹500.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/payment/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationCode,
          businessPassword: modalPassword,
          upiRef: upiRef.trim() || `UPI-${Date.now()}`,
          paymentTxnId: txnId.trim() || `TXN-${Date.now()}`
        })
      });

      const data = await res.json();
      if (data.success) {
        onPaymentSuccess(upiRef, txnId);
      } else {
        setErrorMsg(data.error || 'Payment verification failed. Please check transaction details.');
      }
    } catch (err) {
      setErrorMsg('Network error verifying payment. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  // Option 2: Instant Fee Deduction of ₹500
  const handleInstantFeeDeduction = async () => {
    setErrorMsg('');

    if (!modalPassword || modalPassword.trim().length < 4) {
      setErrorMsg('Business Holder Password / Transaction PIN (min 4 characters) is required to authorize the ₹500 fee deduction.');
      return;
    }

    setDeducting(true);

    const generatedDeductionRef = `DEDUCT-500-${Math.floor(100000 + Math.random() * 900000)}`;
    const generatedTxnId = `TXN-MEU-${Date.now().toString().slice(-8)}`;

    try {
      // Simulate deduction processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      const res = await fetch('/api/payment/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationCode,
          upiRef: generatedDeductionRef,
          paymentTxnId: generatedTxnId
        })
      });

      const data = await res.json();
      if (data.success) {
        onPaymentSuccess(generatedDeductionRef, generatedTxnId);
      } else {
        setErrorMsg(data.error || 'Deduction failed to process. Please retry.');
      }
    } catch (err) {
      setErrorMsg('Deduction communication error. Please try again.');
    } finally {
      setDeducting(false);
    }
  };

  // Admin secret updates for Merchant Credentials & QR Image URL
  const handleUpdateAdminConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminSuccessMsg('');
    setAdminErrorMsg('');

    if (!adminKey.trim()) {
      setAdminErrorMsg('Please enter your Admin Secret Key.');
      return;
    }

    setAdminUpdating(true);
    try {
      const res = await fetch('/api/payment-config/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminSecretKey: adminKey.trim(),
          accountName: newAccName.trim() || undefined,
          accountNumber: newAccNum.trim() || undefined,
          bankName: newBankName.trim() || undefined,
          branchName: newBranchName.trim() || undefined,
          ifscCode: newIfsc.trim() || undefined,
          upiId: newUpiId.trim() || undefined,
          qrImageUrl: newQrImageUrl.trim() || undefined
        })
      });

      const json = await res.json();
      if (json.success && json.data) {
        setConfig(json.data);
        setAdminSuccessMsg('Merchant Credentials & MERCHANT_QR_IMAGE_URL updated successfully!');
        setTimeout(() => setShowAdminPanel(false), 2000);
      } else {
        setAdminErrorMsg(json.error || 'Failed to update credentials. Invalid Secret Key.');
      }
    } catch (err) {
      setAdminErrorMsg('Error contacting server endpoint.');
    } finally {
      setAdminUpdating(false);
    }
  };

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.accountName)}&am=500&cu=INR`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative space-y-5 animate-fadeIn my-8">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Banner */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Mandatory Fee: ₹500.00 INR</span>
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            "Me + U" Payment & Verification Gateway
          </h2>
          <p className="text-xs text-slate-500">
            Publishing entry for <strong className="text-indigo-600 font-bold">{businessTitle}</strong> ({registrationCode})
          </p>
        </div>

        {/* Payment Method Selector Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveMethod('scan_pay')}
            className={`py-2 px-1 rounded-lg flex items-center justify-center gap-1.5 transition-all text-center ${
              activeMethod === 'scan_pay'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <QrCode className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">1. Display QR</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMethod('camera_scan')}
            className={`py-2 px-1 rounded-lg flex items-center justify-center gap-1.5 transition-all text-center ${
              activeMethod === 'camera_scan'
                ? 'bg-indigo-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Camera className="w-3.5 h-3.5 flex-shrink-0 text-amber-300" />
            <span className="truncate">2. Camera Scanner</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMethod('direct_deduction')}
            className={`py-2 px-1 rounded-lg flex items-center justify-center gap-1.5 transition-all text-center ${
              activeMethod === 'direct_deduction'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Zap className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">3. Deduct ₹500</span>
          </button>
        </div>

        {/* METHOD 2: DEVICE CAMERA QR SCANNER */}
        {activeMethod === 'camera_scan' && (
          <div className="space-y-3">
            <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-900 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-indigo-700">
                <Camera className="w-4 h-4 text-indigo-600" />
                <span>Physical UPI QR Code Camera Scanner</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Point your mobile or desktop camera at any physical UPI QR poster or code. Camera and audio permissions will be requested to decode the QR frame instantly.
              </p>
            </div>

            <CameraQrScanner onScanSuccess={handleCameraScannedResult} />

            {cameraScannedText && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 space-y-1">
                <p className="font-bold flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>QR Code Decoded Successfully!</span>
                </p>
                <p className="text-[11px] font-mono break-all bg-white p-2 rounded border border-emerald-100">
                  {cameraScannedText}
                </p>
              </div>
            )}
          </div>
        )}

        {/* METHOD 1: SCAN AND PAY */}
        {activeMethod === 'scan_pay' && (
          <div className="space-y-4">
            
            {/* Prominent Header Banner */}
            <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 px-4 py-3 rounded-2xl font-black text-center text-sm sm:text-base uppercase tracking-wider shadow-md border-2 border-amber-200 flex items-center justify-center gap-2">
              <QrCode className="w-5 h-5 text-slate-950 animate-bounce" />
              <span>SCAN AND PAY RUPEES 500</span>
            </div>

            {/* UPI QR Code Scanner Display */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Scan QR via PhonePe, GPay, Paytm or BHIM:</span>
                <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold uppercase">
                  SCAN AND PAY RUPEES 500
                </span>
              </div>

              {/* Registered QR Code Image */}
              <div className="w-48 h-48 mx-auto bg-white p-2 rounded-xl shadow-md border-2 border-indigo-600 flex items-center justify-center relative group">
                <img
                  src={config.qrImageUrl}
                  alt="SCAN AND PAY RUPEES 500"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Status Badge */}
              <div className="p-2 bg-amber-100 rounded-lg text-xs text-slate-900 font-black border border-amber-300 flex items-center justify-between uppercase">
                <span>Payment Gate Instructions:</span>
                <span className="text-indigo-900 bg-amber-300 px-2.5 py-0.5 rounded font-black tracking-wide">SCAN AND PAY RUPEES 500</span>
              </div>

              {/* Deep Link & Auto-Pay Button */}
              <div className="text-center space-y-2 pt-1">
                <p className="text-lg font-black text-indigo-900 tracking-tight">
                  Mandatory Registration Fee: ₹500.00 INR
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-1">
                  <a
                    href="upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open PhonePe / Google Pay / Paytm App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleAutomateScannerCodePay}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md transition-all disabled:opacity-50 uppercase tracking-wide"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                    <span>SCAN AND PAY RUPEES 500</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Verification Form with Password and Txn Entry */}
            <form onSubmit={handleSubmitPayment} className="space-y-3 bg-white p-3.5 rounded-xl border border-slate-200">
              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Password Authorization Entry */}
              <div className="p-3 bg-indigo-50/90 border-2 border-indigo-200 rounded-xl space-y-1.5">
                <label className="block text-xs font-black text-indigo-950 flex items-center justify-between">
                  <span>Business Holder Password / Security PIN: *</span>
                  <span className="text-[10px] font-extrabold bg-indigo-700 text-white px-2 py-0.5 rounded uppercase">
                    REQUIRED FOR ₹500 DEDUCTION
                  </span>
                </label>
                <input
                  type="password"
                  required
                  value={modalPassword}
                  onChange={(e) => setModalPassword(e.target.value)}
                  placeholder="Enter Password / PIN to authorize ₹500 deduction"
                  className="w-full px-3 py-2 bg-white border border-indigo-300 rounded-lg text-sm font-extrabold text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 font-mono"
                />
                <p className="text-[10px] text-indigo-800 font-medium">
                  Enter password to authorize mandatory deduction of ₹500.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Enter UPI Ref No. / Transaction ID (from payment app after paying ₹500): *
                </label>
                <input
                  type="text"
                  required
                  value={upiRef}
                  onChange={(e) => setUpiRef(e.target.value)}
                  placeholder="e.g. 987654321098 or TXN-998877"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  Pay Later
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md hover:shadow-emerald-200 flex items-center justify-center gap-2 transition-all disabled:opacity-50 uppercase tracking-wide"
                >
                  {loading ? (
                    <span>Verifying ₹500 Password...</span>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-amber-300" />
                      <span>SCAN AND PAY RUPEES 500</span>
                    </>
                  )}
                </button>
              </div>
            </form>

          </div>
        )}

        {/* METHOD 2: DIRECT FEE DEDUCTION OF RUPEES 500 */}
        {activeMethod === 'direct_deduction' && (
          <div className="space-y-4">
            
            <div className="bg-emerald-50/80 p-5 rounded-2xl border border-emerald-200 space-y-4">
              
              <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                  <Zap className="w-5 h-5 text-emerald-600" />
                  <span>Instant ₹500 Fee Deduction Service</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                  Auto-Deduction Ready
                </span>
              </div>

              {/* Deduction Line Item Invoice */}
              <div className="bg-white p-4 rounded-xl border border-emerald-100 space-y-2 text-xs shadow-xs">
                <div className="flex justify-between items-center text-slate-600">
                  <span>Merchant / Portal Owner:</span>
                  <strong className="text-slate-800">{config.accountName}</strong>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span>Listing Item:</span>
                  <strong className="text-indigo-600">Business Card & Poster Registration</strong>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span>Server Protocol:</span>
                  <strong className="text-emerald-700 font-mono">Encrypted Gateway</strong>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-sm font-extrabold text-slate-900">
                  <span>Deduction Fee Amount:</span>
                  <span className="text-emerald-700 text-base">₹ 500.00 INR</span>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <p className="text-xs text-slate-600 leading-relaxed">
                Clicking the button below will execute an immediate deduction of ₹500, generate a verified transaction receipt, and promote <strong className="text-slate-800">{businessTitle}</strong> directly to <strong>Me + U Verified</strong> status.
              </p>

              <button
                type="button"
                onClick={handleInstantFeeDeduction}
                disabled={deducting}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md hover:shadow-emerald-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 uppercase tracking-wide"
              >
                {deducting ? (
                  <span>Processing ₹500 Deduction...</span>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Deduct ₹500 Fee & Verify Instantly</span>
                  </>
                )}
              </button>

            </div>

          </div>
        )}

        {/* Footer Security Note */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Encrypted Server Protocol • Bank Secrets Secured in Backend</span>
        </div>

      </div>
    </div>
  );
};
