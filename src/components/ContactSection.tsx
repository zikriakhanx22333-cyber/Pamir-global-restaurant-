import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface ContactSectionProps {
  currentLang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B] relative overflow-hidden border-t border-[#D4AF37]/20">
      {/* Radial Gold Lighting */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-serif-luxury uppercase tracking-[0.3em] text-[#D4AF37] block mb-2">
            {t.contact.subtitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-white tracking-tight mb-4">
            {t.contact.title}
          </h2>
          <div className="w-24 h-1 gold-gradient-bg mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-6" />
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Address Card */}
            <div className="bg-[#141414] border border-[#D4AF37]/20 p-6 rounded-2xl hover:border-[#D4AF37] transition-all flex items-start gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-full gold-gradient-bg text-black flex items-center justify-center shrink-0 shadow-lg">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-lg text-[#D4AF37] mb-1">
                  {t.contact.addressTitle}
                </h3>
                <p className="text-xs text-gray-300 font-light leading-relaxed mb-3">
                  {t.contact.addressText}
                </p>
                <a
                  href="https://maps.google.com/?q=Jeddah+Saudi+Arabia"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-bold hover:underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{t.contact.btnGetDirections}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-[#141414] border border-[#D4AF37]/20 p-6 rounded-2xl hover:border-[#D4AF37] transition-all flex items-start gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-[#25D366] text-black flex items-center justify-center shrink-0 shadow-lg">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-lg text-white mb-1">
                  {t.contact.phoneTitle}
                </h3>
                <p className="text-xs text-gray-400 mb-3">+966 50 123 4567 (Direct Reservations)</p>
                
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://wa.me/966501234567"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#25D366] text-black font-bold text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full"
                  >
                    <span>{t.contact.btnWhatsappOrder}</span>
                  </a>

                  <a
                    href="tel:+966501234567"
                    className="inline-flex items-center gap-1.5 border border-[#D4AF37] text-[#D4AF37] font-bold text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{t.contact.btnCallUs}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Email & Support */}
            <div className="bg-[#141414] border border-[#D4AF37]/20 p-6 rounded-2xl hover:border-[#D4AF37] transition-all flex items-start gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-[#1E1E1E] text-[#D4AF37] border border-[#D4AF37]/50 flex items-center justify-center shrink-0 shadow-lg">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-lg text-white mb-1">
                  {t.contact.emailTitle}
                </h3>
                <p className="text-xs text-gray-300">info@pamirglobal.com</p>
                <p className="text-[11px] text-gray-500 mt-1">Catering & Corporate VIP Majlis Bookings</p>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="bg-[#141414] border border-[#D4AF37]/20 p-6 rounded-2xl hover:border-[#D4AF37] transition-all flex items-start gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-[#1E1E1E] text-[#D4AF37] border border-[#D4AF37]/50 flex items-center justify-center shrink-0 shadow-lg">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-lg text-[#D4AF37] mb-1">
                  {t.contact.hoursTitle}
                </h3>
                <p className="text-xs text-gray-300">{t.contact.hoursWeekday}</p>
                <p className="text-xs text-gray-400 font-light mt-0.5">{t.contact.hoursWeekend}</p>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Google Maps Location View */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 h-full min-h-[480px]"
          >
            <div className="w-full h-full rounded-3xl overflow-hidden border-2 border-[#D4AF37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative bg-[#141414]">
              <iframe
                title="PGR Jeddah Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14841.597651034407!2d39.155462700000004!3d21.570776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d01f11111111%3A0x1111111111111111!2sPrince%20Sultan%20Rd%2C%20Al-Rawdah%2C%20Jeddah%20Saudi%20Arabia!5e0!3m2!1sen!2ssa!4v1700000000000!5m2!1sen!2ssa"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.2)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[480px]"
              />

              <div className="absolute top-4 left-4 glass-panel p-4 rounded-2xl border border-[#D4AF37]/50 shadow-2xl max-w-xs">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full bg-[#25D366] animate-ping" />
                  <span className="font-bold text-xs text-[#D4AF37] uppercase">PGR Jeddah Flagship</span>
                </div>
                <p className="text-[11px] text-gray-300 font-light">
                  Prince Sultan Road, Al-Rawdah, Jeddah (Opposite Luxury Mall)
                </p>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
