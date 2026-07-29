import React, { useState } from 'react';
import { Search, Flame, Star, Sparkles, Plus, QrCode, Download, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, MenuItem } from '../types';
import { translations } from '../data/translations';
import { menuItems } from '../data/menuData';

interface MenuSectionProps {
  currentLang: Language;
  onAddToCart: (dish: MenuItem) => void;
  onOpenQrMenu: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  currentLang,
  onAddToCart,
  onOpenQrMenu,
}) => {
  const t = translations[currentLang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: t.menu.all },
    { id: 'afghan', label: t.menu.afghan },
    { id: 'mandi', label: t.menu.mandi },
    { id: 'bbq', label: t.menu.bbq },
    { id: 'starters', label: t.menu.starters },
    { id: 'beverages', label: t.menu.beverages },
    { id: 'desserts', label: t.menu.desserts },
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.nameEn.toLowerCase().includes(query) ||
      item.nameAr.toLowerCase().includes(query) ||
      item.nameUr.toLowerCase().includes(query) ||
      item.descriptionEn.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const handleAddClick = (dish: MenuItem) => {
    onAddToCart(dish);
    setAddedItemIds((prev) => ({ ...prev, [dish.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [dish.id]: false }));
    }, 1800);
  };

  return (
    <section id="menu" className="py-24 bg-[#0F0F0F] relative overflow-hidden border-t border-[#D4AF37]/20">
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
            {t.menu.subtitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-white tracking-tight mb-4">
            {t.menu.title}
          </h2>
          <div className="w-24 h-1 gold-gradient-bg mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-8" />

          {/* Search Input & QR trigger */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.menu.searchPlaceholder}
                className="w-full bg-[#141414] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-white placeholder-gray-500 pl-11 pr-4 py-3 rounded-full text-xs sm:text-sm outline-none transition-all shadow-inner"
              />
            </div>
            
            <button
              onClick={onOpenQrMenu}
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all shadow-lg"
            >
              <QrCode className="w-4 h-4" />
              <span>{t.menu.viewQrMenu}</span>
            </button>
          </div>
        </motion.div>

        {/* Category Tabs */}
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
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'gold-gradient-bg text-black shadow-[0_0_15px_rgba(212,175,55,0.4)] font-bold scale-105'
                  : 'bg-[#181818] text-gray-400 hover:text-white border border-gray-800 hover:border-[#D4AF37]/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((dish, index) => {
              const isAdded = addedItemIds[dish.id];

              return (
                <motion.div
                  layout
                  key={dish.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
                  className="group bg-[#141414] border border-[#D4AF37]/20 hover:border-[#D4AF37] rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(0,0,0,0.8)] flex flex-col justify-between relative"
                >
                  {/* Image Section */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.nameEn}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-90" />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {dish.isBestseller && (
                        <span className="gold-gradient-bg text-black font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                          <Flame className="w-3 h-3" />
                          {t.menu.bestseller}
                        </span>
                      )}
                      {dish.isChefSpecial && (
                        <span className="bg-[#070D1E] text-[#D4AF37] border border-[#D4AF37]/50 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          {t.menu.chefSpecial}
                        </span>
                      )}
                    </div>

                    {/* Price Badge */}
                    <div className="absolute top-3 right-3 bg-black/90 backdrop-blur-md border border-[#D4AF37] text-[#D4AF37] font-black text-sm px-3 py-1 rounded-full shadow-lg">
                      {dish.price} {t.menu.sar}
                      {dish.originalPrice && (
                        <span className="text-gray-500 text-xs line-through ml-1.5 font-normal">
                          {dish.originalPrice}
                        </span>
                      )}
                    </div>

                    {/* Steam Animation Elements */}
                    <div className="steam-particle steam-1" />
                    <div className="steam-particle steam-2" />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-serif-luxury font-bold text-xl text-white group-hover:text-[#D4AF37] transition-colors">
                          {currentLang === 'ar' ? dish.nameAr : currentLang === 'ur' ? dish.nameUr : dish.nameEn}
                        </h3>
                        <div className="flex items-center gap-1 text-[#D4AF37] text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                          <span>{dish.rating}</span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-400 font-light leading-relaxed mb-4 line-clamp-3">
                        {currentLang === 'ar' ? dish.descriptionAr : currentLang === 'ur' ? dish.descriptionUr : dish.descriptionEn}
                      </p>

                      {/* Dish Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {dish.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] bg-[#1E1E1E] text-gray-300 border border-gray-800 px-2 py-0.5 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Bottom CTA */}
                    <button
                      onClick={() => handleAddClick(dish)}
                      className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
                        isAdded
                          ? 'bg-[#25D366] text-black shadow-lg scale-98'
                          : 'gold-gradient-bg text-black hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Order</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>{t.menu.orderNow}</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* PDF Download Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              alert('Downloading full PGR Luxury Royal Menu PDF...');
            }}
            className="inline-flex items-center gap-2 border border-gray-700 hover:border-[#D4AF37] bg-[#141414] text-gray-300 hover:text-[#D4AF37] px-6 py-3 rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>{t.menu.downloadPdf}</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
