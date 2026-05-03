import { motion } from 'framer-motion';
import { Clock, Package, Flame, CheckCircle } from 'lucide-react';

const STEPS = [
  { key: 'placed',     label: 'Order Placed',  icon: Package,      color: 'text-blue-400',   bg: 'bg-blue-500/20 border-blue-500/30'   },
  { key: 'preparing',  label: 'Preparing',      icon: Flame,        color: 'text-amber-400',  bg: 'bg-amber-500/20 border-amber-500/30' },
  { key: 'ready',      label: 'Ready!',         icon: CheckCircle,  color: 'text-emerald-400',bg: 'bg-emerald-500/20 border-emerald-500/30' },
  { key: 'collected',  label: 'Collected',      icon: CheckCircle,  color: 'text-gray-400',   bg: 'bg-gray-700/40 border-gray-600/30'  },
];

function timeAgo(isoString) {
  if (!isoString) return '';
  const diff = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  return `${Math.floor(diff / 60)}m ago`;
}

function OrderCard({ order }) {
  const currentIdx = STEPS.findIndex((s) => s.key === order.status);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-900 border border-white/10 rounded-2xl p-5 space-y-5"
    >
      {/* Order header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-white font-bold text-base">{order.id}</p>
          <p className="text-gray-500 text-xs">📍 {order.seat} • {timeAgo(order.orderedAt)}</p>
        </div>
        <span className="text-amber-400 font-bold text-lg shrink-0">₹{order.total}</span>
      </div>

      {/* Items */}
      <div className="flex flex-wrap gap-2">
        {order.items.map((item) => (
          <span
            key={item.id}
            className="text-xs bg-white/5 border border-white/10 text-gray-300 px-2.5 py-1 rounded-full"
          >
            {item.emoji} {item.name} ×{item.qty}
          </span>
        ))}
      </div>

      {/* Progress stepper */}
      <div className="flex items-center gap-0">
        {STEPS.map((step, idx) => {
          const done   = idx <= currentIdx;
          const active = idx === currentIdx;
          const Icon   = step.icon;

          return (
            <div key={step.key} className="flex items-center flex-1">
              {/* Step circle */}
              <div className="flex flex-col items-center flex-shrink-0">
                <motion.div
                  animate={{ scale: active ? [1, 1.15, 1] : 1 }}
                  transition={{ repeat: active ? Infinity : 0, duration: 1.2 }}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${
                    done ? `${step.bg} ${step.color}` : 'bg-gray-800 border-white/10 text-gray-600'
                  }`}
                >
                  {active && step.key !== 'collected'
                    ? <span className="animate-pulse"><Icon size={14} /></span>
                    : <Icon size={14} />
                  }
                </motion.div>
                <p className={`text-[9px] font-medium mt-1 text-center leading-tight ${done ? step.color : 'text-gray-600'}`}>
                  {step.label}
                </p>
              </div>

              {/* Connector */}
              {idx < STEPS.length - 1 && (
                <div className="flex-1 h-px mx-1 relative overflow-hidden bg-white/10">
                  {done && idx < currentIdx && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className={`absolute inset-0 origin-left ${STEPS[idx + 1].color.replace('text-', 'bg-').replace('-400', '-500')}`}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function OrderTracker({ orders, myOrderId }) {
  // Show the specific fan's order first if available, then other recent ones
  const myOrder = orders.find((o) => o.id === myOrderId);
  const otherActive = orders.filter((o) => o.id !== myOrderId && o.status !== 'collected');

  const displayOrders = [
    ...(myOrder ? [myOrder] : []),
    ...otherActive,
  ].slice(0, 5);

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center gap-2 mb-6">
        <Clock size={20} className="text-amber-400" />
        <h2 className="text-white font-bold text-xl">Live Order Tracker</h2>
        {myOrder && (
          <span className="ml-2 text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-semibold">
            Your order is live
          </span>
        )}
      </div>

      {displayOrders.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-gray-600 gap-3">
          <div className="text-5xl">📋</div>
          <p className="text-lg font-medium">No active orders yet</p>
          <p className="text-sm">Place an order and track it live here!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </section>
  );
}
