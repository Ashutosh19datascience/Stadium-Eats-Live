import { useEffect, useRef, useState, useCallback } from 'react';
import { io } from 'socket.io-client';

const BACKEND_URL = 'http://localhost:4000';

export function useSocket() {
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const socket = io(BACKEND_URL, { transports: ['websocket', 'polling'] });
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('init', ({ menu: m, orders: o }) => {
      setMenu(m);
      setOrders(o);
    });

    socket.on('order:new', (order) => {
      setOrders((prev) => [order, ...prev]);
    });

    socket.on('order:update', ({ id, status }) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    });

    socket.on('menu:update', ({ id, status }) => {
      setMenu((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    });

    return () => socket.disconnect();
  }, []);

  const placeOrder = useCallback(async (items, seat) => {
    const res = await fetch(`${BACKEND_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, seat }),
    });
    return res.json();
  }, []);

  const advanceOrderStatus = useCallback(async (orderId, status) => {
    await fetch(`${BACKEND_URL}/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
  }, []);

  const updateMenuItemStatus = useCallback(async (itemId, status) => {
    await fetch(`${BACKEND_URL}/menu/${itemId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
  }, []);

  return {
    connected,
    menu,
    orders,
    placeOrder,
    advanceOrderStatus,
    updateMenuItemStatus,
  };
}
