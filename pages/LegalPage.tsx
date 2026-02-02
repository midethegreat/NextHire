
import React from 'react';
import { ArrowLeft, ShieldCheck, Lock, FileText, Scale } from 'lucide-react';

interface LegalPageProps {
  type: 'TERMS' | 'PRIVACY';
  onBack: () => void;
}

const LegalPage: React.FC<LegalPageProps> = ({ type, onBack }) => {
  const isTerms = type === 'TERMS';

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 py-20 px-4 sm:px-6 animate-in fade-in duration-500">
      <div className="max-w-3xl mx-auto space-y-10">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <header className="space-y-4">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
            {isTerms ? <Scale className="w-8 h-8 text-emerald-500" /> : <Lock className="w-8 h-8 text-emerald-500" />}
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter">
            {isTerms ? 'Terms of Service' : 'Privacy Policy'}
          </h1>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Last Updated: February 2026</p>
        </header>

        <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 sm:p-12 space-y-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <FileText className="w-40 h-40 text-emerald-500" />
          </div>

          <div className="prose prose-invert max-w-none relative z-10 space-y-8">
            {isTerms ? (
              <>
                <section className="space-y-4">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">1. Acceptance of Terms</h3>
                  <p className="text-gray-400 leading-relaxed font-medium">By accessing NextHire Labs, you agree to comply with our professional standards and verification protocols. We reserve the right to suspend accounts that fail to meet technical integrity requirements.</p>
                </section>
                <section className="space-y-4">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">2. Talent Verification</h3>
                  <p className="text-gray-400 leading-relaxed font-medium">All "Proof of Work" submitted remains the intellectual property of the student unless otherwise specified in a specific challenge contract. NextHire Labs maintains a record of performance for ranking purposes.</p>
                </section>
                <section className="space-y-4">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">3. Corporate Conduct</h3>
                  <p className="text-gray-400 leading-relaxed font-medium">Companies must fulfill financial bounty commitments through the platform's escrow system within 7 days of audit approval.</p>
                </section>
              </>
            ) : (
              <>
                <section className="space-y-4">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">1. Data Encryption</h3>
                  <p className="text-gray-400 leading-relaxed font-medium">NextHire Labs utilizes AES-256 encryption for all biometric data. Identity documents are processed via federal API nodes and never stored in plain text on our servers.</p>
                </section>
                <section className="space-y-4">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">2. Information we collect</h3>
                  <ul className="space-y-3 text-gray-400 font-medium">
                    <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Professional Node Metadata</li>
                    <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Verified Code Samples</li>
                    <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-500" /> KYC Identity Records</li>
                  </ul>
                </section>
                <section className="space-y-4">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">3. Third Party Audits</h3>
                  <p className="text-gray-400 leading-relaxed font-medium">We do not sell your data. We only share performance scores with verified corporate partners upon your explicit challenge participation.</p>
                </section>
              </>
            )}
          </div>
        </div>

        <button onClick={onBack} className="w-full py-5 bg-emerald-500 text-black rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl hover:bg-emerald-400 transition-all">
          Acknowledge & Return
        </button>
      </div>
    </div>
  );
};

export default LegalPage;
