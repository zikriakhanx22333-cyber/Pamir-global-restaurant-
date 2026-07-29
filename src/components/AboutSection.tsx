import React from 'react';
import { ShieldCheck, Flame, Compass, Users, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface AboutSectionProps {
  currentLang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="about" className="py-24 bg-[#0B0B0B] relative overflow-hidden border-t border-[#D4AF37]/15">
      {/* Arabic Geometric Pattern Subtle Overlay */}
      <div className="absolute inset-0 bg-arabic-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-serif-luxury uppercase tracking-[0.3em] text-[#D4AF37] block mb-2">
            {t.about.subtitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-white tracking-tight mb-4">
            {t.about.title}
          </h2>
          <div className="w-24 h-1 gold-gradient-bg mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
        </motion.div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Text Description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="glass-panel p-8 rounded-2xl border border-[#D4AF37]/30 shadow-2xl relative">
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]" />

              <h3 className="text-2xl font-serif-luxury font-bold text-[#D4AF37] mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span>The Pamir Royal Promise</span>
              </h3>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                {t.about.paragraph1}
              </p>

              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {t.about.paragraph2}
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-[#121212] border border-[#D4AF37]/20 p-4 rounded-xl text-center hover:border-[#D4AF37] transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center mx-auto mb-3">
                  <Flame className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold uppercase text-white mb-1">{t.about.feature1Title}</h4>
                <p className="text-[11px] text-gray-400">{t.about.feature1Desc}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-[#121212] border border-[#D4AF37]/20 p-4 rounded-xl text-center hover:border-[#D4AF37] transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center mx-auto mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold uppercase text-white mb-1">{t.about.feature2Title}</h4>
                <p className="text-[11px] text-gray-400">{t.about.feature2Desc}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-[#121212] border border-[#D4AF37]/20 p-4 rounded-xl text-center hover:border-[#D4AF37] transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center mx-auto mb-3">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold uppercase text-white mb-1">{t.about.feature3Title}</h4>
                <p className="text-[11px] text-gray-400">{t.about.feature3Desc}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Visual Images Collage */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                    alt="PGR Royal Interior"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-serif-luxury font-bold text-[#D4AF37]">
                      Royal Main Dining Hall
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
                    alt="Charcoal BBQ Pit"
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-serif-luxury font-bold text-[#D4AF37]">
                      Live Charcoal Pit
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-8 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80"
                    alt="Private Family Majlis"
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-serif-luxury font-bold text-[#D4AF37]">
                      Private Family VIP Majlis
                    </span>
                  </div>
                </div>
              </div>

              {/* Central Seal Emblem */}
              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full gold-gradient-bg p-1 shadow-[0_0_30px_rgba(212,175,55,0.8)] flex items-center justify-center"
              >
                <div className="w-full h-full rounded-full bg-[#0B0B0B] flex flex-col items-center justify-center text-center p-1">
                  <Award className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-tighter">PGR JEDDAH</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Numbers & Accomplishments Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#141414]/90 border border-[#D4AF37]/30 rounded-2xl p-8 text-center shadow-2xl"
        >
          <div>
            <span className="text-3xl sm:text-4xl font-serif-luxury font-bold gold-gradient-text block mb-1">
              15+
            </span>
            <span className="text-xs uppercase tracking-widest text-gray-400">{t.about.statYears}</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-serif-luxury font-bold gold-gradient-text block mb-1">
              40+
            </span>
            <span className="text-xs uppercase tracking-widest text-gray-400">{t.about.statDishes}</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-serif-luxury font-bold gold-gradient-text block mb-1">
              150K+
            </span>
            <span className="text-xs uppercase tracking-widest text-gray-400">{t.about.statGuests}</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-serif-luxury font-bold gold-gradient-text block mb-1">
              4.9 ★
            </span>
            <span className="text-xs uppercase tracking-widest text-gray-400">Google Rating</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
