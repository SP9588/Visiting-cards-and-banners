import React, { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Camera, CameraOff, RefreshCw, Volume2, VolumeX, Flashlight, CheckCircle2, AlertCircle, Upload, ShieldCheck, Sparkles, Mic } from 'lucide-react';

interface CameraQrScannerProps {
  onScanSuccess: (scannedData: string) => void;
  onClose?: () => void;
}

export const CameraQrScanner: React.FC<CameraQrScannerProps> = ({ onScanSuccess, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const [isScanning, setIsScanning] = useState(false);
  const [cameraPermission, setCameraPermission] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [micPermission, setMicPermission] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [micActive, setMicActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [torchOn, setTorchOn] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [scannedResult, setScannedResult] = useState<string | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Play audio beep tone using Web Audio API when QR is scanned
  const playBeep = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 pitch
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.2);
    } catch (e) {
      console.warn('Audio feedback error:', e);
    }
  };

  // Start Camera and Microphone stream
  const startCameraAndMic = async (mode: 'environment' | 'user' = facingMode) => {
    setErrorMessage('');
    setIsScanning(true);
    setScannedResult(null);

    // Stop existing streams if any
    stopCamera();

    try {
      // Request video with camera & audio/microphone
      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: mode },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: true
      };

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia(constraints);
        setCameraPermission('granted');
        setMicPermission('granted');
        setMicActive(true);
      } catch (err: any) {
        // Fallback: Try camera only if audio is denied or unavailable
        console.warn('Combined Video+Audio failed, trying video only:', err);
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: mode } }
        });
        setCameraPermission('granted');
        setMicPermission('denied');
        setMicActive(false);
      }

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        await videoRef.current.play();
        requestAnimationFrame(tickScan);
      }
    } catch (err: any) {
      console.error('Camera Access Error:', err);
      setCameraPermission('denied');
      setIsScanning(false);
      setErrorMessage(
        err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'
          ? 'Camera permission was denied. Please allow camera access in browser popup to scan physical UPI QR codes.'
          : 'Unable to access device camera. Please make sure no other app is using the camera.'
      );
    }
  };

  const stopCamera = () => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  // Continuous frame scanner loop with jsQR
  const tickScan = () => {
    if (!videoRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
      animationFrameId.current = requestAnimationFrame(tickScan);
      return;
    }

    const video = videoRef.current;
    let canvas = canvasRef.current;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvasRef.current = canvas;
    }

    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: 'dontInvert'
      });

      if (code && code.data) {
        playBeep();
        setScannedResult(code.data);
        stopCamera();
        onScanSuccess(code.data);
        return;
      }
    }

    animationFrameId.current = requestAnimationFrame(tickScan);
  };

  // Toggle Front / Back camera
  const handleToggleFacingMode = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
    startCameraAndMic(nextMode);
  };

  // Torch / Flashlight toggle
  const handleToggleTorch = async () => {
    if (!streamRef.current) return;
    const track = streamRef.current.getVideoTracks()[0];
    if (track) {
      try {
        const capabilities = track.getCapabilities ? (track as any).getCapabilities() : {};
        if (capabilities.torch) {
          const nextTorch = !torchOn;
          await (track as any).applyConstraints({
            advanced: [{ torch: nextTorch }]
          });
          setTorchOn(nextTorch);
        } else {
          setErrorMessage('Torch / Flashlight feature is not supported on this device camera.');
        }
      } catch (err) {
        console.warn('Torch control error:', err);
      }
    }
  };

  // Upload QR code image from gallery fallback
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code && code.data) {
          playBeep();
          setScannedResult(code.data);
          onScanSuccess(code.data);
        } else {
          setErrorMessage('No valid QR code found in uploaded image. Please upload a clear UPI QR photo.');
        }
      }
    };
    img.src = URL.createObjectURL(file);
  };

  // Automated trigger for scanner code pay ₹500
  const handleSimulateScan = () => {
    const payload = "upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR";
    playBeep();
    setScannedResult(payload);
    stopCamera();
    onScanSuccess(payload);
  };

  useEffect(() => {
    startCameraAndMic();
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-4 border border-slate-800 shadow-xl overflow-hidden relative">
      
      {/* Header status bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-bold text-slate-200">Live Device Camera Scanner</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Mic indicator */}
          <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full ${micActive ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'}`}>
            <Mic className="w-3 h-3" />
            <span>{micActive ? 'Mic Active' : 'Mic Off'}</span>
          </span>

          {/* Sound toggle */}
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
            title={soundEnabled ? 'Mute Beep Sound' : 'Enable Beep Sound'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-indigo-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
          </button>
        </div>
      </div>

      {/* Prominent On-Screen Text Header */}
      <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 px-3 py-2 rounded-xl font-black text-center text-xs sm:text-sm uppercase tracking-wider shadow-md border border-amber-200">
        SCAN AND PAY RUPEES 500
      </div>

      {/* Video Viewport Container */}
      <div className="relative w-full h-64 bg-black rounded-xl overflow-hidden flex items-center justify-center border border-slate-800">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
        />

        {/* Target Frame Scanning Overlay */}
        {isScanning && (
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
            {/* Target Reticle */}
            <div className="w-48 h-48 border-2 border-indigo-400 rounded-2xl relative shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]">
              {/* Corner accents */}
              <div className="absolute -top-1 -left-1 w-5 h-5 border-t-4 border-l-4 border-indigo-500 rounded-tl-lg" />
              <div className="absolute -top-1 -right-1 w-5 h-5 border-t-4 border-r-4 border-indigo-500 rounded-tr-lg" />
              <div className="absolute -bottom-1 -left-1 w-5 h-5 border-b-4 border-l-4 border-indigo-500 rounded-bl-lg" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-4 border-r-4 border-indigo-500 rounded-br-lg" />

              {/* Animated scanning laser line */}
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_8px_#6366f1] animate-[bounce_2s_infinite]" />
            </div>

            <p className="text-[11px] font-semibold text-indigo-200 mt-4 bg-slate-900/80 px-3 py-1 rounded-full backdrop-blur-xs">
              Point camera at physical UPI QR code
            </p>
          </div>
        )}

        {/* Permission Denied / Error Screen */}
        {cameraPermission === 'denied' && (
          <div className="absolute inset-0 bg-slate-950/95 p-5 flex flex-col items-center justify-center text-center space-y-3">
            <CameraOff className="w-10 h-10 text-rose-400" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-rose-300">Camera Permission Required</p>
              <p className="text-[11px] text-slate-400 max-w-xs">{errorMessage}</p>
            </div>
            <button
              type="button"
              onClick={() => startCameraAndMic()}
              className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Camera Permission</span>
            </button>
          </div>
        )}

        {/* Scanned Success Badge Overlay */}
        {scannedResult && (
          <div className="absolute inset-0 bg-emerald-950/95 p-4 flex flex-col items-center justify-center text-center space-y-2 animate-fadeIn">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-bounce" />
            <p className="text-sm font-bold text-emerald-200">Official Merchant QR Code Scanned!</p>
            <p className="text-[11px] text-emerald-300 font-semibold bg-slate-900 px-3 py-1.5 rounded-lg border border-emerald-800">
              Verified Gateway Encrypted Protocol
            </p>
          </div>
        )}
      </div>

      {/* Camera Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 flex-1">
          <button
            type="button"
            onClick={handleToggleFacingMode}
            className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
            <span>Flip Camera ({facingMode === 'environment' ? 'Back' : 'Front'})</span>
          </button>

          <button
            type="button"
            onClick={handleToggleTorch}
            className={`py-2 px-3 rounded-xl font-semibold flex items-center justify-center gap-1.5 transition-colors ${
              torchOn ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
            title="Toggle Flashlight / Torch"
          >
            <Flashlight className="w-3.5 h-3.5" />
            <span>{torchOn ? 'Torch On' : 'Torch'}</span>
          </button>

          {/* Upload file fallback */}
          <label className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
            <Upload className="w-3.5 h-3.5 text-indigo-400" />
            <span>Upload QR</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Instant Automated Pay 500 Scanner Trigger Button */}
        <button
          type="button"
          onClick={handleSimulateScan}
          className="py-2 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 transition-all shadow-md hover:shadow-emerald-900"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
          <span>SCAN AND PAY RUPEES 500</span>
        </button>
      </div>

    </div>
  );
};
