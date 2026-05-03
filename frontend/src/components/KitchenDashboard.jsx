import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, ArrowRight, Clock, CheckCircle, Package, Flame } from 'lucide-react';

const ORDER_STATUSES = ['placed', 'preparing', 'ready', 'collected'];

const STATUS_STYLE = {
  placed:    { label: 'Placed',    icon: Package,     color: 'text-blue-400',    bg: 'bg-blue-500/20 border-blue-500/30'     },
  preparing: { label: 'Preparing', icon: Flame,       color: 'text-amber-400',   bg: 'bg-amber-500/20 border-amber-500/30'   },
  ready:     { label: 'Ready!',    icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/20 border-emerald-500/30'},
  collected: { label: 'Collected', icon: CheckCircle, color: 'text-gray-400',    bg: 'bg-gray-700/40 border-gray-600/30'     },
};

const MENU_STATUS_CYCLE = ['available', 'busy', 'soldout'];
const MENU_BADGE = {
  available: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  busy:      'bg-amber-500/20  text-amber-400  border-amber-500/30',
  soldout:   'bg-red-500/20    text-red-400    border-red-500/30',
};

function timeAgo(isoString) {
  if (!isoString) return '';
  const diff = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  return `${Math.floor(diff / 60)}m ago`;
}

export default function KitchenDashboard({ orders, menu, onAdvanceStatus, onUpdateMenuStatus }) {
  const activeOrders = orders.filter((o) => o.status !== 'collected');
  const completedToday = orders.filter((o) => o.status === 'collected').length;

  return (
    <section className="max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active Orders',  value: activeOrders.length,                  color: 'text-amber-400' },
          { label: 'Completed Today',value: completedToday,                        color: 'text-emerald-400' },
          { label: 'Preparing',      value: orders.filter(o=>o.status==='preparing').length, color: 'text-blue-400' },
          { label: 'Ready',          value: orders.filter(o=>o.status==='ready').length,     color: 'text-rose-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-gray-900 border border-white/10 rounded-xl p-4 text-center">
            <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
            <p className="text-gray-500 text-xs mt-1 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Active orders */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <ChefHat size={20} className="text-rose-400" />
          <h2 className="text-white font-bold text-xl">Active Orders</h2>
          {activeOrders.length > 0 && (
            <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold px-2 py-0.5 rounded-full">
              {activeOrders.length} pending
            </span>
          )}
        </div>

        {activeOrders.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-600 gap-3">
            <div className="text-5xl">🎉</div>
            <p className="text-lg font-medium">All caught up!</p>
            <p className="text-sm">No active orders at the moment.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {activeOrders.map((order) => {
                const cfg = STATUS_STYLE[order.status];
                const Icon = cfg.icon;
                const nextStatus = ORDER_STATUSES[ORDER_STATUSES.indexOf(order.status) + 1];

                return (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-gray-900 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    {/* Status badge */}
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border self-start sm:self-auto ${cfg.bg}`}>
                      <Icon size={14} className={cfg.color} />
                      <span className={`text-xs font-bold ${cfg.color}`}>{cfg.label}</span>
                    </div>

                    {/* Order info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold">{order.id}</span>
                        <span className="text-gray-500 text-xs">📍 {order.seat}</span>
                        <span className="text-gray-600 text-xs ml-auto">{timeAgo(order.orderedAt)}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {order.items.map((item) => (
                          <span key={item.id} className="text-xs bg-white/5 border border-white/10 text-gray-400 px-2 py-0.5 rounded-full">
                            {item.emoji} {item.name} ×{item.qty}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Total + advance button */}
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-amber-400 font-bold">₹{order.total}</span>
                      {nextStatus && (
                        <button
                          id={`advance-${order.id}`}
                          onClick={() => onAdvanceStatus(order.id, nextStatus)}
                          className="flex items-center gap-1.5 bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors"
                        >
                          Mark {STATUS_STYLE[nextStatus].label} <ArrowRight size={12} />
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Menu availability manager */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Clock size={20} className="text-amber-400" />
          <h2 className="text-white font-bold text-xl">Menu Availability</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {menu.map((item) => {
            const nextStatus = MENU_STATUS_CYCLE[(MENU_STATUS_CYCLE.indexOf(item.status) + 1) % MENU_STATUS_CYCLE.length];
            return (
              <div key={item.id} className="bg-gray-900 border border-white/10 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{item.emoji}</span>
                  <p className="text-white text-xs font-semibold leading-tight flex-1 min-w-0 truncate">{item.name}</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${MENU_BADGE[item.status]}`}>
                    {item.status}
                  </span>
                  <button
                    id={`menu-toggle-${item.id}`}
                    onClick={() => onUpdateMenuStatus(item.id, nextStatus)}
                    className="text-[10px] text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-1 rounded-lg transition-colors font-medium"
                  >
                    → {nextStatus}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
