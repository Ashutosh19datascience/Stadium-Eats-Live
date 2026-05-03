# 🏟️ Stadium Eats Live

A **real-time stadium food ordering web app** built with React, Express, Socket.io, and TailwindCSS v4.

Order food directly from your seat and track it live — kitchen staff get instant updates and can manage orders in real time.

---

## ✨ Features

- 🍔 **Live Menu Board** — categorized food items with real-time availability status (Available / Busy / Sold Out)
- 🛒 **Cart & Ordering** — add items, enter your seat number, and place orders with one click
- 📦 **Live Order Tracker** — animated progress tracker (Placed → Preparing → Ready → Collected)
- 👨‍🍳 **Kitchen Dashboard** — manage all active orders, advance status, toggle menu item availability
- 🔌 **Real-time via WebSocket** — all updates broadcast instantly across all connected clients
- 🌙 **Premium dark UI** — built with TailwindCSS v4, framer-motion animations, and lucide-react icons

---

## 🗂️ Project Structure

```
stadium-eats-live/
├── backend/          # Express + Socket.io API
│   ├── index.js      # Main server file
│   └── .env          # Environment config (PORT)
└── frontend/         # React + Vite + TailwindCSS v4
    └── src/
        ├── components/
        │   ├── Header.jsx
        │   ├── MenuBoard.jsx
        │   ├── Cart.jsx
        │   ├── OrderTracker.jsx
        │   └── KitchenDashboard.jsx
        ├── hooks/useSocket.js
        ├── data/menuData.js
        └── App.jsx
```

---

## 🚀 Getting Started

### 1. Backend

```bash
cd backend
npm install
node index.js
# Runs on http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### 3. Usage

- Open **http://localhost:5173** in your browser
- Use the **Fan** role to browse the menu, add items to cart, place an order and track it live
- Switch to **Kitchen** role to see incoming orders, mark them as Preparing / Ready, and manage menu availability

---

## 🛠️ Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | React 19, Vite, TailwindCSS v4, Framer Motion, Lucide React |
| Backend  | Node.js, Express 5, Socket.io           |
| Real-time| WebSocket (socket.io-client ↔ socket.io) |

---

## 📄 License

MIT
