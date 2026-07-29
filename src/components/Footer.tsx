import React from 'react';
import { Instagram, Video, Facebook, MessageSquare, Send, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  currentLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <footer className="bg-[#070707] border-t-2 border-[#D4AF37]/40 text-gray-400 relative overflow-hidden">
      {/* Arabic Geometric Arch Border Line */}
      <div className="h-1 gold-gradient-bg shadow-[0_0_15px_rgba(212,175,55,0.6)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-[#D4AF37] bg-[#0B0B0B] rounded-sm flex items-center justify-center">
                <span className="font-serif-luxury font-bold text-[#D4AF37] text-base">PGR</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif-luxury text-xl font-bold tracking-widest text-white">
                  PAMIR <span className="text-[#D4AF37]">GLOBAL</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37]">
                  Jeddah • Saudi Arabia
                </span>
              </div>
            </a>

            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t.footer.desc}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#141414] border border-gray-800 hover:border-[#D4AF37] text-gray-300 hover:text-[#D4AF37] flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#141414] border border-gray-800 hover:border-[#D4AF37] text-gray-300 hover:text-[#D4AF37] flex items-center justify-center transition-all"
              >
                <Video className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#141414] border border-gray-800 hover:border-[#D4AF37] text-gray-300 hover:text-[#D4AF37] flex items-center justify-center transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366] text-black flex items-center justify-center font-bold hover:scale-110 transition-transform"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif-luxury font-bold text-sm text-[#D4AF37] uppercase tracking-widest mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-[#D4AF37] transition-colors">{t.nav.home}</a></li>
              <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">{t.nav.about}</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37] transition-colors">{t.nav.menu}</a></li>
              <li><a href="#offers" className="hover:text-[#D4AF37] transition-colors">{t.nav.offers}</a></li>
              <li><a href="#gallery" className="hover:text-[#D4AF37] transition-colors">{t.nav.gallery}</a></li>
              <li><a href="#reservations" className="hover:text-[#D4AF37] transition-colors">{t.nav.reservations}</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Dishes Quick Access */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-luxury font-bold text-sm text-[#D4AF37] uppercase tracking-widest mb-4">
              Signature Royal Dishes
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#menu" className="hover:text-[#D4AF37] transition-colors">Royal Kabuli Polaw (30 SAR)</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37] transition-colors">Underground Lamb Mandi (70 SAR)</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37] transition-colors">Charcoal Shawaya Chicken (38 SAR)</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37] transition-colors">Imperial Seekh Kebabs (52 SAR)</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37] transition-colors">Pamir Mixed BBQ Platter</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37] transition-colors">Authentic Saffron Green Tea</a></li>
            </ul>
          </div>

          {/* VIP Royal Club Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-luxury font-bold text-sm text-[#D4AF37] uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>{t.footer.newsletterTitle}</span>
            </h4>
            <p className="text-xs text-gray-400 font-light mb-4">
              {t.footer.newsletterDesc}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for joining the PGR VIP Royal Club!');
              }}
              className="flex items-center"
            >
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="w-full bg-[#141414] border border-gray-800 text-white placeholder-gray-500 px-3 py-2 text-xs rounded-l-lg outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="gold-gradient-bg text-black font-bold p-2.5 rounded-r-lg hover:brightness-110"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-gray-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Jeddah Municipality Halal Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
