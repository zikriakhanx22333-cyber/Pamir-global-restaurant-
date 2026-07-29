import React, { useState, useEffect } from 'react';
import { Globe, ShoppingBag, Menu as MenuIcon, X, Phone, Calendar, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenQrMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  cartCount,
  onOpenCart,
  onOpenQrMenu,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = translations[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#menu', label: t.nav.menu },
    { href: '#offers', label: t.nav.offers },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#reservations', label: t.nav.reservations },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0B0B0B]/90 backdrop-blur-md py-3 border-b border-[#D4AF37]/30 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 border-2 border-[#D4AF37] bg-[#0B0B0B] rounded-sm flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.6)]">
              <span className="font-serif-luxury font-bold text-[#D4AF37] text-lg tracking-wider">
                PGR
              </span>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#D4AF37] rotate-45" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#D4AF37] rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury text-lg sm:text-xl font-bold tracking-widest text-white group-hover:text-[#D4AF37] transition-colors">
                PAMIR <span className="text-[#D4AF37]">GLOBAL</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37]/80">
                Jeddah • Royal Dining
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs xl:text-sm uppercase tracking-wider text-gray-300 hover:text-[#D4AF37] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons & Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#D4AF37] border border-[#D4AF37]/40 bg-[#141414]/80 hover:bg-[#D4AF37]/10 px-3 py-1.5 rounded-sm transition-all"
                title="Change Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="uppercase">{currentLang}</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#141414] border border-[#D4AF37]/40 rounded-sm shadow-2xl py-1 z-50">
                  <button
                    onClick={() => {
                      onLanguageChange('en');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs transition-colors flex items-center justify-between ${
                      currentLang === 'en'
                        ? 'text-[#D4AF37] bg-[#D4AF37]/10 font-bold'
                        : 'text-gray-300 hover:bg-[#1A1A1A]'
                    }`}
                  >
                    <span>English</span>
                    <span className="text-[10px] text-gray-500">EN</span>
                  </button>
                  <button
                    onClick={() => {
                      onLanguageChange('ar');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-right px-4 py-2 text-xs font-arabic transition-colors flex items-center justify-between ${
                      currentLang === 'ar'
                        ? 'text-[#D4AF37] bg-[#D4AF37]/10 font-bold'
                        : 'text-gray-300 hover:bg-[#1A1A1A]'
                    }`}
                  >
                    <span>العربية</span>
                    <span className="text-[10px] text-gray-500">AR</span>
                  </button>
                  <button
                    onClick={() => {
                      onLanguageChange('ur');
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-right px-4 py-2 text-xs font-arabic transition-colors flex items-center justify-between ${
                      currentLang === 'ur'
                        ? 'text-[#D4AF37] bg-[#D4AF37]/10 font-bold'
                        : 'text-gray-300 hover:bg-[#1A1A1A]'
                    }`}
                  >
                    <span>اردو</span>
                    <span className="text-[10px] text-gray-500">UR</span>
                  </button>
                </div>
              )}
            </div>

            {/* QR Menu Button */}
            <button
              onClick={onOpenQrMenu}
              className="hidden md:flex items-center gap-1.5 text-xs uppercase tracking-wider text-white hover:text-[#D4AF37] bg-[#1A1A1A] border border-gray-800 hover:border-[#D4AF37]/50 px-3 py-1.5 rounded-sm transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.nav.qrMenu}</span>
            </button>

            {/* WhatsApp Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-gray-300 hover:text-[#D4AF37] transition-colors border border-gray-800 hover:border-[#D4AF37]/50 bg-[#141414] rounded-sm"
              title="View WhatsApp Order Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#D4AF37] text-black font-bold text-[10px] rounded-full flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Book Table Button (Desktop) */}
            <a
              href="#reservations"
              className="hidden sm:flex items-center gap-2 gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:brightness-110 transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.hero.btnReserve}</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-[#D4AF37] transition-colors border border-gray-800 bg-[#141414] rounded-sm"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-[#0B0B0B]/98 border-b border-[#D4AF37]/30 backdrop-blur-xl px-6 py-8 shadow-2xl z-40">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base uppercase tracking-widest text-gray-200 hover:text-[#D4AF37] py-2 border-b border-gray-900 transition-colors"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  onOpenQrMenu();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 border border-[#D4AF37]/50 text-[#D4AF37] py-2.5 text-xs uppercase tracking-widest rounded-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.menu.viewQrMenu}</span>
              </button>

              <a
                href="#reservations"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 gold-gradient-bg text-black font-bold py-3 text-xs uppercase tracking-widest rounded-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.hero.btnReserve}</span>
              </a>

              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-black font-bold py-3 text-xs uppercase tracking-widest rounded-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{t.hero.btnWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
