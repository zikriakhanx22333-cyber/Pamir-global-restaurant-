import React from 'react';
import { X, QrCode, Sparkles, Smartphone, Download, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface QRMenuModalProps {
  currentLang: Language;
  onClose: () => void;
}

export const QRMenuModal: React.FC<QRMenuModalProps> = ({ currentLang, onClose }) => {
  const t = translations[currentLang];

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#121212] border-2 border-[#D4AF37] rounded-3xl max-w-sm w-full p-8 text-center shadow-[0_0_60px_rgba(212,175,55,0.4)] relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-[#D4AF37]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Royal Emblem */}
        <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] bg-black text-[#D4AF37] flex items-center justify-center mx-auto mb-3 font-serif-luxury font-bold">
          PGR
        </div>

        <h3 className="font-serif-luxury font-bold text-xl text-white mb-1">
          {t.menu.viewQrMenu}
        </h3>
        <p className="text-xs text-gray-400 font-light mb-6">
          Scan this QR Code at your table in PGR Jeddah to open the touchless digital menu on your phone.
        </p>

        {/* Simulated QR Code Visual Frame */}
        <div className="bg-white p-4 rounded-2xl inline-block shadow-2xl mb-6 relative group">
          <div className="w-44 h-44 bg-white flex items-center justify-center relative border border-gray-200">
            {/* Synthetic SVG QR Code */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-black fill-current">
              <path d="M0,0 h30 v30 h-30 z M5,5 v20 h20 v-20 z M10,10 h10 v10 h-10 z" />
              <path d="M70,0 h30 v30 h-30 z M75,5 v20 h20 v-20 z M80,10 h10 v10 h-10 z" />
              <path d="M0,70 h30 v30 h-30 z M5,75 v20 h20 v-20 z M10,80 h10 v10 h-10 z" />
              <rect x="35" y="5" width="10" height="10" />
              <rect x="50" y="5" width="10" height="10" />
              <rect x="35" y="20" width="10" height="20" />
              <rect x="50" y="25" width="15" height="10" />
              <rect x="5" y="35" width="15" height="15" />
              <rect x="25" y="40" width="15" height="10" />
              <rect x="45" y="45" width="10" height="20" />
              <rect x="60" y="35" width="15" height="10" />
              <rect x="80" y="40" width="15" height="20" />
              <rect x="35" y="70" width="20" height="10" />
              <rect x="60" y="70" width="15" height="15" />
              <rect x="80" y="75" width="10" height="20" />
              <rect x="40" y="85" width="15" height="10" />
              {/* PGR center logo badge */}
              <circle cx="50" cy="50" r="12" fill="#000" />
              <text x="50" y="54" textAnchor="middle" fill="#D4AF37" fontSize="8" fontWeight="bold">PGR</text>
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#D4AF37] font-semibold mb-6">
          <Smartphone className="w-4 h-4" />
          <span>Point Camera to Scan</span>
        </div>

        <div className="space-y-2">
          <a
            href="#menu"
            onClick={onClose}
            className="w-full block py-2.5 rounded-xl gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest"
          >
            Browse Menu Directly
          </a>
        </div>
      </div>
    </div>
  );
};
