import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, WifiOff, ShoppingCart, ChefHat, User } from 'lucide-react';

export default function Header({ role, setRole, cartCount, onCartOpen, connected }) {
  return (
    <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="text-3xl">🏟️</div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">Stadium Eats Live</h1>
            <p className="text-amber-400 text-xs font-medium tracking-wide">MATCHDAY FOOD • GATE 5 KITCHEN</p>
          </div>
        </div>

        {/* Live ticker */}
        <div className="hidden md:flex items-center gap-2 bg-white/5 rounded-full px-4 py-1.5 border border-white/10 overflow-hidden">
          <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
          <span className="text-gray-300 text-xs whitespace-nowrap">IND vs AUS • T20 World Cup • Live from 7:30 PM</span>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Connection dot */}
          <div className="flex items-center gap-1.5">
            {connected
              ? <Wifi size={14} className="text-green-400" />
              : <WifiOff size={14} className="text-red-400" />}
            <span className={`text-xs font-medium ${connected ? 'text-green-400' : 'text-red-400'}`}>
              {connected ? 'Live' : 'Offline'}
            </span>
          </div>

          {/* Role toggle */}
          <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
            <button
              id="fan-role-btn"
              onClick={() => setRole('fan')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                role === 'fan'
                  ? 'bg-amber-500 text-gray-900 shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <User size={12} /> Fan
            </button>
            <button
              id="kitchen-role-btn"
              onClick={() => setRole('kitchen')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                role === 'kitchen'
                  ? 'bg-rose-500 text-white shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <ChefHat size={12} /> Kitchen
            </button>
          </div>

          {/* Cart button (fan only) */}
          <AnimatePresence>
            {role === 'fan' && (
              <motion.button
                id="cart-open-btn"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={onCartOpen}
                className="relative p-2.5 bg-amber-500 hover:bg-amber-400 rounded-full text-gray-900 transition-colors shadow"
              >
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
