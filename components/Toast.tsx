
import React, { useEffect } from 'react';
import { ToastState } from '../types';

interface ToastProps {
  toast: ToastState;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.visible, onClose]);

  const icons = {
    success: 'fa-check-circle text-green-400',
    error: 'fa-exclamation-circle text-red-400',
    info: 'fa-info-circle text-blue-400'
  };

  return (
    <div 
      className={`fixed bottom-4 right-4 lg:bottom-8 lg:right-8 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-2xl transition-all duration-300 flex items-center gap-3 z-[200] ${
        toast.visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
    >
      <i className={`fas ${icons[toast.type]}`}></i>
      <span className="text-sm">{toast.message}</span>
    </div>
  );
};

export default Toast;
