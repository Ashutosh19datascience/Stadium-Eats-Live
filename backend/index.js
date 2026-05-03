import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});

app.use(cors());
app.use(express.json());

// ── In-memory store ───────────────────────────────────────────────────────────

const menuItems = [
  { id: 'm1',  name: 'Loaded Nachos',        category: 'Snacks',   price: 180, emoji: '🧀', status: 'available' },
  { id: 'm2',  name: 'Crispy Chicken Wings',  category: 'Snacks',   price: 220, emoji: '🍗', status: 'available' },
  { id: 'm3',  name: 'Masala Fries',          category: 'Snacks',   price: 120, emoji: '🍟', status: 'available' },
  { id: 'm4',  name: 'Veg Spring Rolls',      category: 'Snacks',   price: 140, emoji: '🥢', status: 'available' },
  { id: 'm5',  name: 'Classic Burger',        category: 'Mains',    price: 280, emoji: '🍔', status: 'available' },
  { id: 'm6',  name: 'Paneer Tikka Wrap',     category: 'Mains',    price: 240, emoji: '🌯', status: 'available' },
  { id: 'm7',  name: 'Spicy Chicken Sub',     category: 'Mains',    price: 260, emoji: '🥖', status: 'busy'      },
  { id: 'm8',  name: 'Veg Pizza Slice',       category: 'Mains',    price: 160, emoji: '🍕', status: 'available' },
  { id: 'm9',  name: 'Ice Cold Cola',         category: 'Drinks',   price: 60,  emoji: '🥤', status: 'available' },
  { id: 'm10', name: 'Fresh Lime Water',      category: 'Drinks',   price: 50,  emoji: '🍋', status: 'available' },
  { id: 'm11', name: 'Cold Coffee',           category: 'Drinks',   price: 100, emoji: '☕', status: 'available' },
  { id: 'm12', name: 'Mango Lassi',           category: 'Drinks',   price: 90,  emoji: '🥭', status: 'soldout'   },
  { id: 'm13', name: 'Chocolate Brownie',     category: 'Desserts', price: 110, emoji: '🍫', status: 'available' },
  { id: 'm14', name: 'Soft Serve Cone',       category: 'Desserts', price: 80,  emoji: '🍦', status: 'available' },
  { id: 'm15', name: 'Gulab Jamun Cup',       category: 'Desserts', price: 70,  emoji: '🍮', status: 'busy'      },
];

/** @type {Array<{id:string, items:Array, total:number, status:string, orderedAt:Date, seat:string}>} */
const orders = [];

let orderCounter = 1000;

const ORDER_STATUSES = ['placed', 'preparing', 'ready', 'collected'];

// ── REST Routes ───────────────────────────────────────────────────────────────

app.get('/menu', (_req, res) => res.json(menuItems));

app.get('/orders', (_req, res) => res.json(orders));

app.post('/orders', (req, res) => {
  const { items, seat } = req.body;
  if (!items || !items.length) return res.status(400).json({ error: 'No items in order' });

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const order = {
    id: `ORD-${++orderCounter}`,
    items,
    total,
    seat: seat || 'General',
    status: 'placed',
    orderedAt: new Date().toISOString(),
  };

  orders.push(order);
  io.emit('order:new', order);
  res.status(201).json(order);
});

app.patch('/orders/:id/status', (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  const { status } = req.body;
  if (!ORDER_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });

  order.status = status;
  io.emit('order:update', { id: order.id, status });
  res.json(order);
});

app.patch('/menu/:id/status', (req, res) => {
  const item = menuItems.find((m) => m.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });

  const { status } = req.body;
  if (!['available', 'busy', 'soldout'].includes(status))
    return res.status(400).json({ error: 'Invalid status' });

  item.status = status;
  io.emit('menu:update', { id: item.id, status });
  res.json(item);
});

// ── Socket.io ─────────────────────────────────────────────────────────────────

io.on('connection', (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // Send current state on connect
  socket.emit('init', { menu: menuItems, orders });

  socket.on('disconnect', () => console.log(`❌ Client disconnected: ${socket.id}`));
});

// ── Start ─────────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Stadium Eats Live backend running on http://localhost:${PORT}`);
});
