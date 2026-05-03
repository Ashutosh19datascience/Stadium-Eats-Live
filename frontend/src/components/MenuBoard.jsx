import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, Flame } from 'lucide-react';
import { menuCategories } from '../data/menuData';

const STATUS_CONFIG = {
  available: { label: 'Available',  color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  busy:      { label: '~25 min wait', color: 'bg-amber-500/20  text-amber-400  border-amber-500/30'  },
  soldout:   { label: 'Sold Out',   color: 'bg-red-500/20    text-red-400    border-red-500/30'    },
};

function MenuCard({ item, onAdd }) {
  const [qty, setQty] = useState(0);
  const cfg = STATUS_CONFIG[item.status];
  const isUnavailable = item.status === 'soldout';

  const handleAdd = () => {
    const newQty = qty + 1;
    setQty(newQty);
    onAdd(item, newQty);
  };
  const handleRemove = () => {
    if (qty === 0) return;
    const newQty = qty - 1;
    setQty(newQty);
    onAdd(item, newQty);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`relative flex flex-col bg-gray-900 border rounded-2xl overflow-hidden transition-all duration-300 ${
        isUnavailable ? 'border-white/5 opacity-60' : 'border-white/10 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5'
      }`}
    >
      {/* Emoji banner */}
      <div className="flex items-center justify-center h-24 bg-gradient-to-br from-gray-800 to-gray-900 text-5xl select-none">
        {item.emoji}
      </div>

      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Status badge */}
        <span className={`self-start text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cfg.color}`}>
          {cfg.label}
        </span>

        <h3 className="text-white font-semibold text-sm leading-tight">{item.name}</h3>
        <p className="text-gray-500 text-xs leading-relaxed flex-1">{item.description}</p>

        <div className="flex items-center justify-between mt-2">
          <span className="text-amber-400 font-bold text-lg">₹{item.price}</span>

          {isUnavailable ? (
            <span className="text-red-400 text-xs font-medium">Not available</span>
          ) : qty === 0 ? (
            <motion.button
              id={`add-${item.id}`}
              whileTap={{ scale: 0.9 }}
              onClick={handleAdd}
              className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full transition-colors"
            >
              <Plus size={12} /> Add
            </motion.button>
          ) : (
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-1 py-0.5">
              <button id={`remove-${item.id}`} onClick={handleRemove} className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                <Minus size={12} />
              </button>
              <span className="text-white font-bold text-sm w-4 text-center">{qty}</span>
              <button id={`inc-${item.id}`} onClick={handleAdd} className="w-6 h-6 rounded-full bg-amber-500 hover:bg-amber-400 flex items-center justify-center text-gray-900 transition-colors">
                <Plus size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function MenuBoard({ menu, onCartUpdate }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartMap, setCartMap] = useState({});

  const handleAdd = (item, qty) => {
    const updated = { ...cartMap };
    if (qty === 0) delete updated[item.id];
    else updated[item.id] = { ...item, qty };
    setCartMap(updated);
    onCartUpdate(Object.values(updated));
  };

  const filtered = activeCategory === 'All'
    ? menu
    : menu.filter((i) => i.category === activeCategory);

  // Show available first, then busy, then soldout
  const sorted = [...filtered].sort((a, b) => {
    const order = { available: 0, busy: 1, soldout: 2 };
    return order[a.status] - order[b.status];
  });

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      {/* Section title */}
      <div className="flex items-center gap-2 mb-6">
        <Flame size={20} className="text-amber-400" />
        <h2 className="text-white font-bold text-xl">Today's Menu</h2>
        <span className="ml-auto text-gray-500 text-sm">{menu.filter(i => i.status === 'available').length} items available</span>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-none">
        {menuCategories.map((cat) => (
          <button
            key={cat}
            id={`cat-${cat}`}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-amber-500 text-gray-900 shadow'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu grid */}
      <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <AnimatePresence mode="popLayout">
          {sorted.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={handleAdd} />
          ))}
        </AnimatePresence>
      </motion.div>

      {sorted.length === 0 && (
        <div className="text-center py-16 text-gray-600">
          <div className="text-5xl mb-3">🍽️</div>
          <p className="text-lg font-medium">No items in this category</p>
        </div>
      )}
    </section>
  );
}
