import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import MenuBoard from './components/MenuBoard';
import Cart from './components/Cart';
import OrderTracker from './components/OrderTracker';
import KitchenDashboard from './components/KitchenDashboard';
import { useSocket } from './hooks/useSocket';

const FAN_TABS = [
  { id: 'menu',   label: '🍔 Menu'      },
  { id: 'track',  label: '📦 Track Order' },
];

export default function App() {
  const [role, setRole] = useState('fan');           // 'fan' | 'kitchen'
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [fanTab, setFanTab] = useState('menu');
  const [myOrderId, setMyOrderId] = useState(null);

  const { connected, menu, orders, placeOrder, advanceOrderStatus, updateMenuItemStatus } = useSocket();

  const handlePlaceOrder = async (items, seat) => {
    const order = await placeOrder(items, seat);
    setMyOrderId(order.id);
    setCartItems([]);
    setCartOpen(false);
    setFanTab('track');   // auto-switch to tracker
    return order;
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header
        role={role}
        setRole={(r) => { setRole(r); setCartOpen(false); }}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        connected={connected}
      />

      {role === 'fan' ? (
        <>
          {/* Fan tab bar */}
          <div className="sticky top-[65px] z-30 bg-gray-950/90 backdrop-blur border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 flex gap-1 py-2">
              {FAN_TABS.map((tab) => (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setFanTab(tab.id)}
                  className={`relative px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    fanTab === tab.id
                      ? 'text-gray-900 bg-amber-500'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                  {tab.id === 'track' && myOrderId && fanTab !== 'track' && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Fan content */}
          <AnimatePresence mode="wait">
            {fanTab === 'menu' ? (
              <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <MenuBoard
                  menu={menu}
                  onCartUpdate={setCartItems}
                />
              </motion.div>
            ) : (
              <motion.div key="track" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <OrderTracker orders={orders} myOrderId={myOrderId} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cart drawer */}
          <Cart
            cartItems={cartItems}
            isOpen={isCartOpen}
            onClose={() => setCartOpen(false)}
            onPlaceOrder={handlePlaceOrder}
          />
        </>
      ) : (
        /* Kitchen view */
        <motion.div key="kitchen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <KitchenDashboard
            orders={orders}
            menu={menu}
            onAdvanceStatus={advanceOrderStatus}
            onUpdateMenuStatus={updateMenuItemStatus}
          />
        </motion.div>
      )}

      {/* Offline banner */}
      <AnimatePresence>
        {!connected && (
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-red-900/80 backdrop-blur border border-red-500/40 text-red-300 text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg z-50 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
            Backend disconnected — retrying…
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
