import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, MessageSquare, ShoppingBag, Utensils, Truck, Store } from 'lucide-react';
import { Language, CartItem } from '../types';
import { translations } from '../data/translations';

interface WhatsAppCartModalProps {
  currentLang: Language;
  cart: CartItem[];
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClose: () => void;
  onClearCart: () => void;
}

export const WhatsAppCartModal: React.FC<WhatsAppCartModalProps> = ({
  currentLang,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onClearCart,
}) => {
  const t = translations[currentLang];

  const [orderType, setOrderType] = useState<'dine-in' | 'delivery' | 'pickup'>('dine-in');
  const [customerNotes, setCustomerNotes] = useState('');
  const [customerName, setCustomerName] = useState('');

  const totalPrice = cart.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);

  const handleSendWhatsApp = () => {
    if (cart.length === 0) return;

    let orderTypeLabel = 'Dine-In Advance Order';
    if (orderType === 'delivery') orderTypeLabel = 'Jeddah Delivery';
    if (orderType === 'pickup') orderTypeLabel = 'Takeaway Pickup';

    let messageText = `👑 *PAMIR GLOBAL RESTAURANT (PGR) JEDDAH*\n`;
    messageText += `*New Order Request*\n`;
    messageText += `-----------------------------------\n`;
    if (customerName) messageText += `*Customer Name:* ${customerName}\n`;
    messageText += `*Order Type:* ${orderTypeLabel}\n`;
    messageText += `-----------------------------------\n\n`;
    messageText += `*Items Ordered:*\n`;

    cart.forEach((item, index) => {
      const name =
        currentLang === 'ar'
          ? item.dish.nameAr
          : currentLang === 'ur'
          ? item.dish.nameUr
          : item.dish.nameEn;

      messageText += `${index + 1}. ${name} x${item.quantity} = ${item.dish.price * item.quantity} SAR\n`;
    });

    messageText += `\n-----------------------------------\n`;
    messageText += `*Total Amount:* ${totalPrice} SAR\n`;

    if (customerNotes) {
      messageText += `*Notes:* ${customerNotes}\n`;
    }

    messageText += `-----------------------------------\n`;
    messageText += `Please confirm my order. Thank you!`;

    const encodedMsg = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/966501234567?text=${encodedMsg}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#121212] border-2 border-[#D4AF37] rounded-3xl max-w-lg w-full overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.4)] flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-[#D4AF37]/30 bg-[#181818] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif-luxury font-bold text-lg text-white">
              {t.cart.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-[#D4AF37] hover:bg-[#222]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <p className="text-sm text-gray-400">{t.cart.empty}</p>
            </div>
          ) : (
            <>
              {/* Order Type Selector */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 font-semibold mb-2">
                  {t.cart.orderType}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setOrderType('dine-in')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      orderType === 'dine-in'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                        : 'border-gray-800 bg-[#1A1A1A] text-gray-400'
                    }`}
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Dine-In</span>
                  </button>

                  <button
                    onClick={() => setOrderType('delivery')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      orderType === 'delivery'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                        : 'border-gray-800 bg-[#1A1A1A] text-gray-400'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Delivery</span>
                  </button>

                  <button
                    onClick={() => setOrderType('pickup')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      orderType === 'pickup'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                        : 'border-gray-800 bg-[#1A1A1A] text-gray-400'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>Takeaway</span>
                  </button>
                </div>
              </div>

              {/* Customer Name Input */}
              <div>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name (Optional)"
                  className="w-full bg-[#181818] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              {/* Itemized List */}
              <div className="space-y-3">
                {cart.map((item) => {
                  const name =
                    currentLang === 'ar'
                      ? item.dish.nameAr
                      : currentLang === 'ur'
                      ? item.dish.nameUr
                      : item.dish.nameEn;

                  return (
                    <div
                      key={item.dish.id}
                      className="flex items-center justify-between bg-[#181818] border border-gray-800 p-3 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.dish.image}
                          alt={name}
                          className="w-12 h-12 rounded-lg object-cover border border-[#D4AF37]/30"
                        />
                        <div>
                          <h4 className="font-bold text-xs text-white">{name}</h4>
                          <span className="text-xs text-[#D4AF37]">
                            {item.dish.price * item.quantity} SAR
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateQuantity(item.dish.id, -1)}
                          className="p-1 rounded bg-black border border-gray-700 text-gray-300 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>

                        <span className="text-xs font-bold text-white px-1">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => onUpdateQuantity(item.dish.id, 1)}
                          className="p-1 rounded bg-black border border-gray-700 text-gray-300 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>

                        <button
                          onClick={() => onRemoveItem(item.dish.id)}
                          className="p-1 text-red-400 hover:text-red-300 ml-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Special Notes */}
              <div>
                <textarea
                  rows={2}
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="Delivery address or special spice instructions..."
                  className="w-full bg-[#181818] border border-gray-800 focus:border-[#D4AF37] text-white px-4 py-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-800 bg-[#181818]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                {t.cart.total}
              </span>
              <span className="font-serif-luxury font-bold text-xl text-[#D4AF37]">
                {totalPrice} SAR
              </span>
            </div>

            <button
              onClick={handleSendWhatsApp}
              className="w-full py-3.5 rounded-xl bg-[#25D366] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#20bd5a] shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.cart.sendWhatsapp}</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
