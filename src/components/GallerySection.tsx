import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, GalleryItem } from '../types';
import { translations } from '../data/translations';
import { galleryItems } from '../data/restaurantData';

interface GallerySectionProps {
  currentLang: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: t.gallery.all },
    { id: 'interior', label: t.gallery.interior },
    { id: 'food', label: t.gallery.food },
    { id: 'bbq', label: t.gallery.bbq },
    { id: 'tea', label: t.gallery.tea },
    { id: 'desserts', label: t.gallery.desserts },
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const handleNextLightbox = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) => ((prev ?? 0) + 1) % filteredItems.length);
  };

  const handlePrevLightbox = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) =>
      (prev ?? 0) === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1
    );
  };

  const currentLightboxItem =
    activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <section id="gallery" className="py-24 bg-[#0F0F0F] relative overflow-hidden border-t border-[#D4AF37]/20">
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
            {t.gallery.subtitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-white tracking-tight mb-4">
            {t.gallery.title}
          </h2>
          <div className="w-24 h-1 gold-gradient-bg mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-8" />
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-12 no-scrollbar"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'gold-gradient-bg text-black shadow-[0_0_15px_rgba(212,175,55,0.4)] font-bold scale-105'
                  : 'bg-[#181818] text-gray-400 hover:text-white border border-gray-800 hover:border-[#D4AF37]/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Masonry / Grid Gallery */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
                onClick={() => setActiveLightboxIndex(index)}
                className="group relative h-72 rounded-2xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37] cursor-pointer transition-all duration-500 hover:shadow-[0_15px_35px_rgba(212,175,55,0.25)]"
              >
                <img
                  src={item.image}
                  alt={item.titleEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                {/* Hover Overlay Icon & Title */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-black/80 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center shadow-lg">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-luxury font-bold text-xl text-white group-hover:text-[#D4AF37] transition-colors mb-1">
                      {currentLang === 'ar' ? item.titleAr : currentLang === 'ur' ? item.titleUr : item.titleEn}
                    </h3>
                    <p className="text-xs text-gray-300 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {currentLang === 'ar' ? item.captionAr : currentLang === 'ur' ? item.captionUr : item.captionEn}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setActiveLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-[#1A1A1A] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all z-50"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={handlePrevLightbox}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#1A1A1A] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNextLightbox}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#1A1A1A] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-[0_0_50px_rgba(212,175,55,0.4)] max-h-[75vh]">
                <img
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.titleEn}
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-serif-luxury text-2xl font-bold text-[#D4AF37]">
                  {currentLang === 'ar' ? currentLightboxItem.titleAr : currentLang === 'ur' ? currentLightboxItem.titleUr : currentLightboxItem.titleEn}
                </h3>
                <p className="text-sm text-gray-300 font-light mt-1">
                  {currentLang === 'ar' ? currentLightboxItem.captionAr : currentLang === 'ur' ? currentLightboxItem.captionUr : currentLightboxItem.captionEn}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
