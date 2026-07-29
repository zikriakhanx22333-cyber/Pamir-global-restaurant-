import React, { useState, useEffect } from 'react';
import { ChevronRight, Phone, MessageSquare, Utensils, Star, Clock, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { menuItems } from '../data/menuData';

interface HeroProps {
  currentLang: Language;
}

export const Hero: React.FC<HeroProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  // Signature dishes to showcase in Hero slider
  const heroDishes = menuItems.slice(0, 5);
  const [currentDishIndex, setCurrentDishIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDishIndex((prev) => (prev + 1) % heroDishes.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroDishes.length]);

  const activeDish = heroDishes[currentDishIndex];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0B0B0B]">
      {/* Background Dark Overlay with Soft Golden Radial Glow */}
      <div className="absolute inset-0 bg-arabic-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Royal Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#141414]/90 text-[#D4AF37] text-xs uppercase tracking-[0.2em] mb-6 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
            >
              <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span>{t.hero.badgeAuthentic}</span>
            </motion.div>

            {/* Main Headlines */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg md:text-xl font-serif-luxury text-[#D4AF37] tracking-[0.3em] uppercase mb-2"
            >
              {t.hero.tagline}
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-serif-luxury font-black text-white tracking-tight leading-[1.1] mb-6"
            >
              PAMIR <span className="gold-gradient-text">GLOBAL</span> RESTAURANT
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-base sm:text-lg text-gray-300 max-w-2xl font-light mb-4"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xs sm:text-sm text-[#D4AF37]/90 tracking-widest uppercase mb-8 border-y border-[#D4AF37]/20 py-2 inline-block"
            >
              {t.hero.cuisineList}
            </motion.p>

            {/* Action Buttons Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-xl mb-10"
            >
              {/* Explore Menu */}
              <a
                href="#menu"
                className="flex items-center justify-center gap-2 gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:brightness-110 transition-all text-center"
              >
                <Utensils className="w-4 h-4" />
                <span>{t.hero.btnMenu}</span>
              </a>

              {/* Reserve Table */}
              <a
                href="#reservations"
                className="flex items-center justify-center gap-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold text-xs uppercase tracking-wider py-3.5 px-4 rounded-sm transition-all text-center"
              >
                <span>{t.hero.btnReserve}</span>
              </a>

              {/* WhatsApp Order */}
              <a
                href="https://wa.me/966501234567?text=Hello%20PGR%20Jeddah,%20I%20would%20like%20to%20order%20food"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-black font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-sm shadow-[0_0_15px_rgba(37,211,102,0.3)] hover:bg-[#20bd5a] transition-all text-center"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              {/* Call Now */}
              <a
                href="tel:+966501234567"
                className="flex items-center justify-center gap-2 border border-gray-700 bg-[#141414] hover:border-[#D4AF37] text-white text-xs uppercase tracking-wider py-3.5 px-4 rounded-sm transition-all text-center"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.hero.btnCall}</span>
              </a>
            </motion.div>

            {/* Opening Hours & Location Info pill */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center gap-3 text-xs text-gray-400 bg-[#121212]/90 border border-gray-800 px-4 py-2 rounded-full"
            >
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.hero.openingHours}</span>
            </motion.div>
          </motion.div>

          {/* Right Column: Animated Luxury Showcase Dish Slider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-md aspect-square rounded-3xl p-3 bg-gradient-to-b from-[#D4AF37]/40 via-[#997A15]/20 to-transparent shadow-[0_20px_60px_rgba(0,0,0,0.9)] border border-[#D4AF37]/30">
              
              {/* Dish Image Frame */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#0F0F0F] group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeDish.id}
                    src={activeDish.image}
                    alt={activeDish.nameEn}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Steam Particles Overlay */}
                <div className="steam-particle steam-1" />
                <div className="steam-particle steam-2" />
                <div className="steam-particle steam-3" />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-[#D4AF37]/40 px-3 py-1 rounded-full text-[11px] font-bold text-[#D4AF37]">
                  {currentLang === 'ar' ? activeDish.nameAr : currentLang === 'ur' ? activeDish.nameUr : activeDish.nameEn}
                </div>

                <div className="absolute top-4 right-4 bg-[#D4AF37] text-black font-black text-xs px-3 py-1 rounded-full shadow-lg">
                  {activeDish.price} SAR
                </div>

                {/* Bottom Dish Information Glass Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDish.id + '-info'}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="absolute bottom-4 inset-x-4 glass-panel p-4 rounded-xl border border-[#D4AF37]/30"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif-luxury font-bold text-lg text-white">
                        {currentLang === 'ar' ? activeDish.nameAr : currentLang === 'ur' ? activeDish.nameUr : activeDish.nameEn}
                      </h3>
                      <div className="flex items-center gap-1 text-[#D4AF37] text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                        <span>{activeDish.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-300 line-clamp-2 font-light">
                      {currentLang === 'ar' ? activeDish.descriptionAr : currentLang === 'ur' ? activeDish.descriptionUr : activeDish.descriptionEn}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Controls */}
              <button
                onClick={() => setCurrentDishIndex((prev) => (prev === 0 ? heroDishes.length - 1 : prev - 1))}
                className="absolute top-1/2 -left-4 -translate-y-1/2 w-10 h-10 rounded-full bg-black/90 border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all shadow-xl z-30"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentDishIndex((prev) => (prev + 1) % heroDishes.length)}
                className="absolute top-1/2 -right-4 -translate-y-1/2 w-10 h-10 rounded-full bg-black/90 border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all shadow-xl z-30"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Slider Dots */}
              <div className="flex items-center justify-center gap-2 mt-4">
                {heroDishes.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentDishIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentDishIndex ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-gray-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
