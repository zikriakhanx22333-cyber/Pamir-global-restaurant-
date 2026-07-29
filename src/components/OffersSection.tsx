import React, { useState, useEffect } from 'react';
import { Clock, Sparkles, Tag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, MenuItem } from '../types';
import { translations } from '../data/translations';
import { specialOffers } from '../data/restaurantData';
import { menuItems } from '../data/menuData';

interface OffersSectionProps {
  currentLang: Language;
  onAddToCart: (dish: MenuItem) => void;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ currentLang, onAddToCart }) => {
  const t = translations[currentLang];

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClaimOffer = (dishId?: string) => {
    const dish = menuItems.find((d) => d.id === dishId) || menuItems[0];
    onAddToCart(dish);
  };

  return (
    <section id="offers" className="py-24 bg-[#0B0B0B] relative overflow-hidden border-t border-[#D4AF37]/20">
      {/* Background Radial Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-xs font-serif-luxury uppercase tracking-[0.3em] text-[#D4AF37] block mb-2">
            {t.offers.subtitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-white tracking-tight mb-4">
            {t.offers.title}
          </h2>
          <div className="w-24 h-1 gold-gradient-bg mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-8" />

          {/* Live Countdown Timer Banner */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#141414] border border-[#D4AF37]/40 px-6 py-3.5 rounded-2xl shadow-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-300 font-bold">
              <Clock className="w-4 h-4 text-[#D4AF37] animate-pulse" />
              <span>{t.offers.endsIn}</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center bg-black border border-[#D4AF37]/30 px-3 py-1 rounded-lg">
                <span className="font-serif-luxury font-bold text-lg text-[#D4AF37]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase text-gray-400">{t.offers.hours}</span>
              </div>
              <span className="text-[#D4AF37] font-bold text-lg">:</span>
              <div className="flex flex-col items-center bg-black border border-[#D4AF37]/30 px-3 py-1 rounded-lg">
                <span className="font-serif-luxury font-bold text-lg text-[#D4AF37]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase text-gray-400">{t.offers.mins}</span>
              </div>
              <span className="text-[#D4AF37] font-bold text-lg">:</span>
              <div className="flex flex-col items-center bg-black border border-[#D4AF37]/30 px-3 py-1 rounded-lg">
                <span className="font-serif-luxury font-bold text-lg text-[#D4AF37]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase text-gray-400">{t.offers.secs}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Offers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialOffers.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group glass-panel-gold rounded-2xl overflow-hidden border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] flex flex-col justify-between"
            >
              <div>
                {/* Offer Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.titleEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-90" />

                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 gold-gradient-bg text-black font-black text-xs uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{currentLang === 'ar' ? offer.badgeAr : currentLang === 'ur' ? offer.badgeUr : offer.badgeEn}</span>
                  </div>

                  {/* Price Highlights */}
                  <div className="absolute bottom-4 right-4 bg-black/90 backdrop-blur-md border border-[#D4AF37] px-4 py-1.5 rounded-full text-right shadow-2xl">
                    <div className="text-xl font-black text-[#D4AF37]">
                      {offer.price} SAR
                    </div>
                    <div className="text-xs text-gray-400 line-through">
                      {offer.originalPrice} SAR
                    </div>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="p-6">
                  <h3 className="font-serif-luxury font-bold text-2xl text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {currentLang === 'ar' ? offer.titleAr : currentLang === 'ur' ? offer.titleUr : offer.titleEn}
                  </h3>

                  <p className="text-xs text-gray-300 font-light leading-relaxed mb-6">
                    {currentLang === 'ar' ? offer.descriptionAr : currentLang === 'ur' ? offer.descriptionUr : offer.descriptionEn}
                  </p>

                  <div className="space-y-2 mb-6 border-t border-gray-800 pt-4">
                    <div className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span>Includes Fresh Afghan Naan & Salad</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span>Valid for Dine-in or WhatsApp Delivery</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Claim Offer Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => handleClaimOffer(offer.dishId)}
                  className="w-full flex items-center justify-center gap-2 gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest py-3.5 px-4 rounded-xl hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  <span>{t.offers.claimOffer}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
