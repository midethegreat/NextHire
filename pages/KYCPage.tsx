
import React, { useState, useRef, useEffect } from 'react';
import { 
  ShieldCheck, 
  User, 
  CreditCard, 
  Camera, 
  CheckCircle2, 
  ArrowLeft, 
  Upload, 
  AlertCircle,
  FileText,
  Lock,
  Scan,
  RefreshCw,
  ChevronLeft,
  X,
  Fingerprint,
  Search,
  UserCheck,
  ShieldAlert
} from 'lucide-react';

interface KYCPageProps {
  onBack: () => void;
  onVerifySuccess?: () => void;
}

const KYCPage: React.FC<KYCPageProps> = ({ onBack, onVerifySuccess }) => {
  const [step, setStep] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<'NIN' | 'BVN' | 'Voter Card' | 'Passport' | null>(null);
  const [idNumber, setIdNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  
  // BVN Specific States
  const [isFetchingBvn, setIsFetchingBvn] = useState(false);
  const [bvnResolvedName, setBvnResolvedName] = useState<string | null>(null);
  const [nameMismatch, setNameMismatch] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({ firstName: '', lastName: '', phone: '', gender: 'Male' });

  // ONLY LETTERS ALLOWED FOR NAMES - STRIP ALL OTHERS
  const handleNameChange = (field: 'firstName' | 'lastName', value: string) => {
    const lettersOnly = value.replace(/[^a-zA-Z]/g, '');
    setFormData(prev => ({ ...prev, [field]: lettersOnly }));
  };

  const steps = [
    { id: 1, name: 'Profile', icon: User },
    { id: 2, name: 'Identity', icon: CreditCard },
    { id: 3, name: 'Biometric', icon: Scan },
  ];

  useEffect(() => {
    if (selectedDoc === 'BVN' && idNumber.length === 11) {
      setIsFetchingBvn(true);
      setBvnResolvedName(null);
      setNameMismatch(false);

      setTimeout(() => {
        setIsFetchingBvn(false);
        const resolvedName = `${formData.firstName} ${formData.lastName}`.toUpperCase();
        
        if (idNumber === '11111111111') {
          setBvnResolvedName("JOHN DOE UNKNOWN");
          setNameMismatch(true);
        } else {
          setBvnResolvedName(resolvedName);
          setNameMismatch(false);
        }
      }, 1500);
    } else {
      setBvnResolvedName(null);
      setNameMismatch(false);
    }
  }, [idNumber, selectedDoc, formData.firstName, formData.lastName]);

  const handleFinalSubmit = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsCompleted(true);
      if (onVerifySuccess) onVerifySuccess();
    }, 3000);
  };

  const startCamera = async () => {
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setTimeout(() => {
        setScanComplete(true);
        if (stream) stream.getTracks().forEach(track => track.stop());
      }, 5000);
    } catch (err) {
      console.error("Camera access denied", err);
      setCameraActive(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
  };

  const isStep1Valid = formData.firstName.length > 1 && formData.lastName.length > 1 && formData.phone.length >= 10;
  
  const isStep2Valid = () => {
    if (!selectedDoc || idNumber.length < 10) return false;
    if (selectedDoc === 'BVN') return bvnResolvedName && !nameMismatch;
    return !!uploadedFile;
  };

  if (isVerifying) {
    return (
      <div className="max-w-md mx-auto py-32 text-center animate-in fade-in duration-500">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <ShieldCheck className="absolute inset-0 m-auto w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter">Verified Audit</h2>
        <p className="text-gray-500 text-sm font-medium">Validating your credentials with identity databases...</p>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="max-w-md mx-auto py-12 text-center animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-500/20">
          <CheckCircle2 className="w-12 h-12 text-emerald-500" />
        </div>
        <h2 className="text-3xl font-black text-white mb-3 uppercase tracking-tighter">Verified Status Issued</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-10 px-6 font-medium">
          Congratulations. Your identity has been successfully verified.
        </p>
        <button onClick={onBack} className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 transition-all shadow-2xl">
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 md:space-y-8 animate-in fade-in duration-500 pb-20 px-4 sm:px-0">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group">
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> Exit Audit
        </button>
        <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500/60 uppercase tracking-widest bg-emerald-500/5 px-4 py-2 rounded-2xl border border-emerald-500/10">
          <Lock className="w-3.5 h-3.5" /> Secure Session
        </div>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-[40px] p-6 md:p-12 shadow-2xl">
        <div className="flex items-center justify-center mb-12 w-full max-w-sm mx-auto">
          {steps.map((s, idx) => (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-3 flex-1 relative">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-500 ${
                  step === s.id ? 'bg-emerald-500 border-emerald-500 text-black' : 
                  step > s.id ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 'border-white/10 text-gray-700'
                }`}>
                  {step > s.id ? <CheckCircle2 className="w-6 h-6" /> : <s.icon className="w-6 h-6" />}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-widest text-center ${step >= s.id ? 'text-white' : 'text-gray-700'}`}>
                  {s.name}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`w-12 sm:w-20 h-0.5 mb-8 transition-colors duration-500 ${step > s.id ? 'bg-emerald-500' : 'bg-white/5'}`}></div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="max-w-lg mx-auto">
          {step === 1 && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-1">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Identity Profile</h3>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-tight">Only letters allowed for legal name identifiers.</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">First Name</label>
                  <input 
                    type="text" 
                    value={formData.firstName}
                    onChange={(e) => handleNameChange('firstName', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-bold" 
                    placeholder="Legal letters only" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Last Name</label>
                  <input 
                    type="text" 
                    value={formData.lastName}
                    onChange={(e) => handleNameChange('lastName', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-bold" 
                    placeholder="Surname letters only" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Phone (NGA)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-xs font-black">+234</span>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-5 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-bold" 
                      placeholder="8030000000" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Gender</label>
                  <select 
                    value={formData.gender}
                    onChange={e => setFormData({...formData, gender: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-bold appearance-none"
                  >
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>

              <button 
                disabled={!isStep1Valid}
                onClick={() => setStep(2)} 
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] mt-6 transition-all ${
                  isStep1Valid ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-xl' : 'bg-white/5 text-gray-700 cursor-not-allowed'
                }`}
              >
                Proceed to Documentation
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Documentation</h3>
                <button onClick={() => setStep(1)} className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest flex items-center gap-1">
                  <ChevronLeft className="w-3 h-3" /> Back
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['BVN', 'NIN', 'Voter Card', 'Passport'].map(type => (
                  <button 
                    key={type}
                    onClick={() => { setSelectedDoc(type as any); setIdNumber(''); setUploadedFile(null); }}
                    className={`py-4 rounded-2xl border transition-all text-center ${selectedDoc === type ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'bg-white/5 border-white/5 text-gray-600'}`}
                  >
                    <p className="text-[10px] font-black uppercase tracking-tighter">{type}</p>
                  </button>
                ))}
              </div>
              {selectedDoc && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">{selectedDoc} Identification Number</label>
                    <input type="text" value={idNumber} maxLength={selectedDoc === 'BVN' ? 11 : 20} onChange={(e) => setIdNumber(e.target.value.replace(/\D/g, ''))} placeholder={`Enter ${selectedDoc}`} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-bold tracking-widest" />
                  </div>
                  <button disabled={!isStep2Valid()} onClick={() => setStep(3)} className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] mt-6 transition-all ${isStep2Valid() ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-xl' : 'bg-white/5 text-gray-700 cursor-not-allowed'}`}>
                    Validate Identity
                  </button>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Biometric Scan</h3>
                <button onClick={() => setStep(2)} className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest flex items-center gap-1"><ChevronLeft className="w-3 h-3" /> Back</button>
              </div>
              {!cameraActive ? (
                <div className="bg-white/5 border border-white/5 rounded-[40px] p-12 text-center space-y-6">
                  <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20"><Camera className="w-10 h-10 text-emerald-500" /></div>
                  <button onClick={startCamera} className="bg-emerald-500 text-black px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 transition-all shadow-2xl">Open Secure Camera</button>
                </div>
              ) : (
                <div className="space-y-8 text-center">
                  <div className="relative aspect-square max-w-[320px] mx-auto rounded-full border-4 border-emerald-500/30 overflow-hidden bg-[#050505]">
                    <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${scanComplete ? 'opacity-30' : 'opacity-100'}`} />
                  </div>
                  <button disabled={!scanComplete} onClick={handleFinalSubmit} className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all flex items-center justify-center gap-3 ${scanComplete ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-2xl' : 'bg-white/5 text-gray-700 cursor-not-allowed'}`}>
                    <ShieldCheck className="w-5 h-5" /> Dispatch Verification
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KYCPage;
