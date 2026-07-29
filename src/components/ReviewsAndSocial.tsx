import React from 'react';
import { Star, Instagram, Video, Quote, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { googleReviews } from '../data/restaurantData';

interface ReviewsAndSocialProps {
  currentLang: Language;
}

export const ReviewsAndSocial: React.FC<ReviewsAndSocialProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const socialPosts = [
    {
      id: 'post-1',
      platform: 'Instagram',
      handle: '@PamirGlobalJeddah',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      likes: '14.2K',
      title: 'Our signature Lamb Mandi cooked 6 hours underground in clay pit #JeddahFood',
    },
    {
      id: 'post-2',
      platform: 'TikTok',
      handle: '@PamirJeddahOfficial',
      image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80',
      likes: '89.5K',
      title: 'Kabuli Polaw rice garnished with sweet carrots & toasted almonds #PGR #SaudiDining',
    },
    {
      id: 'post-3',
      platform: 'Instagram',
      handle: '@PamirGlobalJeddah',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
      likes: '22.8K',
      title: 'Live charcoal grill Seekh Kebabs in our Royal Dining Hall #LuxuryJeddah',
    },
  ];

  return (
    <section className="py-24 bg-[#0F0F0F] relative overflow-hidden border-t border-[#D4AF37]/20">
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
            {t.contact.reviewsTitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-white tracking-tight mb-4">
            Loved By Royalty & Connoisseurs
          </h2>
          <div className="w-24 h-1 gold-gradient-bg mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-6" />

          {/* 4.9 Stars Rating Counter */}
          <div className="inline-flex items-center gap-2 bg-[#141414] border border-[#D4AF37]/30 px-5 py-2 rounded-full shadow-lg">
            <div className="flex text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
              ))}
            </div>
            <span className="text-xs font-bold text-white">{t.contact.ratingScore}</span>
          </div>
        </motion.div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {googleReviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-[#141414] border border-[#D4AF37]/20 p-8 rounded-2xl relative shadow-xl hover:border-[#D4AF37] transition-all flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#D4AF37]/20" />

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                      <span>{rev.author}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-gray-400">
                      <span className="text-[#D4AF37] font-bold">{rev.source} Verified Review</span>
                      <span>•</span>
                      <span>{rev.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex text-[#D4AF37] mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  "{currentLang === 'ar' ? rev.commentAr : currentLang === 'ur' ? rev.commentUr : rev.commentEn}"
                </p>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Social Media Feed Highlights (Instagram & TikTok) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="border-t border-gray-800 pt-16"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold block">
                #PamirGlobalJeddah
              </span>
              <h3 className="text-2xl font-serif-luxury font-bold text-white">
                Follow Us On Social Media
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-gray-700 hover:border-[#D4AF37] bg-[#141414] text-xs font-bold text-white px-4 py-2 rounded-full transition-all"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" />
                <span>Instagram Feed</span>
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-gray-700 hover:border-[#D4AF37] bg-[#141414] text-xs font-bold text-white px-4 py-2 rounded-full transition-all"
              >
                <Video className="w-4 h-4 text-[#D4AF37]" />
                <span>TikTok Channel</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {socialPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative h-64 rounded-2xl overflow-hidden border border-gray-800 hover:border-[#D4AF37] transition-all shadow-xl"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="bg-black/80 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {post.platform}
                    </span>
                    <span className="text-[11px] font-bold text-white bg-black/60 px-2 py-0.5 rounded">
                      ♥ {post.likes}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-[#D4AF37] block mb-1">
                      {post.handle}
                    </span>
                    <p className="text-xs text-white font-light line-clamp-2">
                      {post.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
