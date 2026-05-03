import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, MapPin, ChevronRight } from 'lucide-react';

export default function Cart({ cartItems, isOpen, onClose, onPlaceOrder }) {
  const [seat, setSeat] = useState('');
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) return;
    setPlacing(true);
    try {
      await onPlaceOrder(cartItems, seat || 'General Stand');
      setPlaced(true);
      setTimeout(() => {
        setPlaced(false);
        onClose();
      }, 1800);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            key="cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 z-50 bg-gray-950 border-l border-white/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShoppingCart size={18} className="text-amber-400" />
                <h2 className="text-white font-bold text-lg">Your Order</h2>
                {cartItems.length > 0 && (
                  <span className="bg-amber-500 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartItems.reduce((s, i) => s + i.qty, 0)} items
                  </span>
                )}
              </div>
              <button
                id="cart-close-btn"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              <AnimatePresence>
                {cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full gap-4 text-gray-600 py-16"
                  >
                    <div className="text-6xl">🛒</div>
                    <p className="text-lg font-medium">Your cart is empty</p>
                    <p className="text-sm">Add some delicious items from the menu!</p>
                  </motion.div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/10"
                    >
                      <span className="text-2xl">{item.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold truncate">{item.name}</p>
                        <p className="text-gray-500 text-xs">₹{item.price} × {item.qty}</p>
                      </div>
                      <p className="text-amber-400 font-bold text-sm shrink-0">₹{item.price * item.qty}</p>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="px-5 py-5 border-t border-white/10 space-y-4">
                {/* Seat input */}
                <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2.5 border border-white/10">
                  <MapPin size={14} className="text-gray-500 shrink-0" />
                  <input
                    id="seat-input"
                    type="text"
                    value={seat}
                    onChange={(e) => setSeat(e.target.value)}
                    placeholder="Seat / Stand (e.g. Block C, Row 12)"
                    className="flex-1 bg-transparent text-white text-sm placeholder-gray-600 outline-none"
                    maxLength={40}
                  />
                </div>

                {/* Total */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white font-bold text-lg">₹{total}</span>
                </div>

                {/* Place order button */}
                <motion.button
                  id="place-order-btn"
                  whileTap={{ scale: 0.97 }}
                  onClick={handlePlaceOrder}
                  disabled={placing || placed}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                    placed
                      ? 'bg-emerald-500 text-white'
                      : 'bg-amber-500 hover:bg-amber-400 text-gray-900 active:scale-95'
                  } disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {placed ? (
                    <>✅ Order Placed!</>
                  ) : placing ? (
                    <><span className="animate-spin inline-block">⏳</span> Placing…</>
                  ) : (
                    <>Place Order <ChevronRight size={16} /></>
                  )}
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
