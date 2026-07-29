import React, { useState } from 'react';
import { Calendar, Users, Clock, MapPin, Sparkles, CheckCircle, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, ReservationData } from '../types';
import { translations } from '../data/translations';

interface ReservationSectionProps {
  currentLang: Language;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: new Date().toISOString().split('T')[0],
    time: '20:00',
    seatingArea: 'main-royal-hall',
    specialRequest: '',
  });

  const [bookingConfirmation, setBookingConfirmation] = useState<{
    reference: string;
    details: ReservationData;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = 'PGR-' + Math.floor(100000 + Math.random() * 900000);
    setBookingConfirmation({
      reference: refCode,
      details: { ...formData },
    });
  };

  return (
    <section id="reservations" className="py-24 bg-[#0B0B0B] relative overflow-hidden border-t border-[#D4AF37]/20">
      {/* Background Arch Pattern */}
      <div className="absolute inset-0 bg-arabic-pattern opacity-30 pointer-events-none" />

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
            {t.reservation.subtitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-white tracking-tight mb-4">
            {t.reservation.title}
          </h2>
          <div className="w-24 h-1 gold-gradient-bg mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-6" />
          <p className="text-sm text-gray-300 font-light">
            {t.reservation.desc}
          </p>
        </motion.div>

        {/* Main Reservation Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto glass-panel p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative"
        >
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
                  {t.reservation.fieldName} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Prince Faisal Al-Saud"
                  className="w-full bg-[#141414] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-3 rounded-xl text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
                  {t.reservation.fieldPhone} *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+966 5X XXX XXXX"
                  className="w-full bg-[#141414] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-3 rounded-xl text-sm outline-none transition-all"
                />
              </div>
            </div>

            {/* Guests, Date, Time */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t.reservation.fieldGuests}</span>
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                  className="w-full bg-[#141414] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-3 rounded-xl text-sm outline-none transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t.reservation.fieldDate}</span>
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-[#141414] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-3 rounded-xl text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t.reservation.fieldTime}</span>
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-[#141414] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-3 rounded-xl text-sm outline-none transition-all"
                >
                  {['12:30', '13:00', '14:00', '19:00', '20:00', '21:00', '22:00', '23:00', '00:00'].map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Seating Preference Selector */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-3 font-semibold">
                {t.reservation.fieldSeating}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, seatingArea: 'main-royal-hall' })}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    formData.seatingArea === 'main-royal-hall'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-white shadow-lg'
                      : 'border-gray-800 bg-[#141414] text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <div className="font-bold text-xs uppercase text-[#D4AF37] mb-1">{t.reservation.seatingMain}</div>
                  <div className="text-[11px] text-gray-400 font-light">Chandelier hall with live Oud music ambience</div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, seatingArea: 'private-family-majlis' })}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    formData.seatingArea === 'private-family-majlis'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-white shadow-lg'
                      : 'border-gray-800 bg-[#141414] text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <div className="font-bold text-xs uppercase text-[#D4AF37] mb-1">{t.reservation.seatingMajlis}</div>
                  <div className="text-[11px] text-gray-400 font-light">Complete family privacy with plush carpets</div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, seatingArea: 'vip-terrace' })}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    formData.seatingArea === 'vip-terrace'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-white shadow-lg'
                      : 'border-gray-800 bg-[#141414] text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <div className="font-bold text-xs uppercase text-[#D4AF37] mb-1">{t.reservation.seatingTerrace}</div>
                  <div className="text-[11px] text-gray-400 font-light">Open air breeze overlooking Jeddah nightlife</div>
                </button>
              </div>
            </div>

            {/* Special Request */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
                {t.reservation.fieldNotes}
              </label>
              <textarea
                rows={3}
                value={formData.specialRequest}
                onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                placeholder="Mention allergies, anniversary setup, birthday cake, or high chairs..."
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-3 rounded-xl text-sm outline-none transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl gold-gradient-bg text-black font-bold text-sm uppercase tracking-widest hover:brightness-110 shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.reservation.btnSubmit}</span>
            </button>

          </form>

        </motion.div>

      </div>

      {/* Booking Confirmation Modal */}
      <AnimatePresence>
        {bookingConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-[#141414] border-2 border-[#D4AF37] rounded-3xl p-8 max-w-md w-full text-center shadow-[0_0_50px_rgba(212,175,55,0.4)] relative"
            >
              <div className="w-16 h-16 rounded-full gold-gradient-bg text-black flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CheckCircle className="w-8 h-8" />
              </div>

              <h3 className="font-serif-luxury font-bold text-2xl text-white mb-2">
                Royal Table Reserved!
              </h3>

              <p className="text-xs text-gray-300 mb-6">
                {t.reservation.successMessage}
              </p>

              {/* Booking Ticket Summary */}
              <div className="bg-[#0B0B0B] border border-dashed border-[#D4AF37]/50 p-4 rounded-2xl mb-6 text-left space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Reference:</span>
                  <span className="font-bold text-[#D4AF37] font-mono">{bookingConfirmation.reference}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Name:</span>
                  <span className="text-white font-semibold">{bookingConfirmation.details.name}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Date & Time:</span>
                  <span className="text-white font-semibold">{bookingConfirmation.details.date} at {bookingConfirmation.details.time}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Guests & Area:</span>
                  <span className="text-white font-semibold">{bookingConfirmation.details.guests} Guests ({bookingConfirmation.details.seatingArea})</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mb-6">
                <QrCode className="w-12 h-12 text-[#D4AF37]" />
                <div className="text-[10px] text-gray-400 text-left">
                  Show this digital pass upon entry at PGR Jeddah reception.
                </div>
              </div>

              <button
                onClick={() => setBookingConfirmation(null)}
                className="w-full py-3 rounded-xl gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest shadow-md"
              >
                Done & Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
