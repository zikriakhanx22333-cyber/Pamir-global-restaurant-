import React, { useState, useEffect } from 'react';
import { Language, MenuItem, CartItem } from './types';
import { GoldParticles } from './components/GoldParticles';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { OffersSection } from './components/OffersSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsAndSocial } from './components/ReviewsAndSocial';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppCartModal } from './components/WhatsAppCartModal';
import { QRMenuModal } from './components/QRMenuModal';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  // Update HTML document direction and lang attribute whenever language changes
  useEffect(() => {
    const htmlElem = document.documentElement;
    htmlElem.lang = currentLang;

    if (currentLang === 'ar' || currentLang === 'ur') {
      htmlElem.dir = 'rtl';
      if (currentLang === 'ar') {
        document.body.className = 'bg-[#0B0B0B] text-white selection:bg-[#D4AF37] selection:text-black font-arabic';
      } else {
        document.body.className = 'bg-[#0B0B0B] text-white selection:bg-[#D4AF37] selection:text-black font-arabic';
      }
    } else {
      htmlElem.dir = 'ltr';
      document.body.className = 'bg-[#0B0B0B] text-white selection:bg-[#D4AF37] selection:text-black';
    }
  }, [currentLang]);

  // Add item to WhatsApp Cart
  const handleAddToCart = (dish: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prevCart.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { dish, quantity: 1 }];
    });
  };

  // Update quantity in cart
  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  // Remove item from cart
  const handleRemoveItem = (dishId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.dish.id !== dishId));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white relative selection:bg-[#D4AF37] selection:text-black">
      {/* Background Ambient Gold Dust Animation */}
      <GoldParticles />

      {/* Sticky Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={(lang) => setCurrentLang(lang)}
        cartCount={totalCartCount}
        onOpenCart={() => setCartModalOpen(true)}
        onOpenQrMenu={() => setQrModalOpen(true)}
      />

      {/* Main Sections */}
      <main>
        <Hero currentLang={currentLang} />

        <AboutSection currentLang={currentLang} />

        <MenuSection
          currentLang={currentLang}
          onAddToCart={handleAddToCart}
          onOpenQrMenu={() => setQrModalOpen(true)}
        />

        <OffersSection
          currentLang={currentLang}
          onAddToCart={handleAddToCart}
        />

        <GallerySection currentLang={currentLang} />

        <ReservationSection currentLang={currentLang} />

        <ReviewsAndSocial currentLang={currentLang} />

        <ContactSection currentLang={currentLang} />
      </main>

      {/* Footer */}
      <Footer currentLang={currentLang} />

      {/* WhatsApp Cart Modal */}
      {cartModalOpen && (
        <WhatsAppCartModal
          currentLang={currentLang}
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClose={() => setCartModalOpen(false)}
          onClearCart={() => setCart([])}
        />
      )}

      {/* QR Code Menu Modal */}
      {qrModalOpen && (
        <QRMenuModal
          currentLang={currentLang}
          onClose={() => setQrModalOpen(false)}
        />
      )}
    </div>
  );
}
