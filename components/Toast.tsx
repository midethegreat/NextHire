
import React, { useEffect } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    success: 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500',
    error: 'bg-red-500/10 border-red-500/50 text-red-500',
    info: 'bg-blue-500/10 border-blue-500/50 text-blue-500',
  };

  const icons = {
    success: <CheckCircle2 className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-[200] flex justify-center px-4 pointer-events-none">
      <div className={`pointer-events-auto flex items-center gap-3 px-6 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl animate-in slide-in-from-top-10 duration-300 ${styles[type]} max-w-full sm:max-w-md w-full sm:w-auto`}>
        {icons[type]}
        <p className="text-xs sm:text-sm font-bold uppercase tracking-tight flex-1">{message}</p>
        <button onClick={onClose} className="ml-4 opacity-50 hover:opacity-100 transition-opacity shrink-0">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
