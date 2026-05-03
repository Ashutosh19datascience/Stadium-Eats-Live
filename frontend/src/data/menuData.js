export const menuCategories = ['All', 'Snacks', 'Mains', 'Drinks', 'Desserts'];

export const initialMenu = [
  // Snacks
  { id: 'm1', name: 'Loaded Nachos',       category: 'Snacks',   price: 180, emoji: '🧀', description: 'Crispy tortilla chips with melted cheese, jalapeños & salsa', status: 'available' },
  { id: 'm2', name: 'Crispy Chicken Wings', category: 'Snacks',   price: 220, emoji: '🍗', description: '6-piece wings with your choice of BBQ or hot sauce',          status: 'available' },
  { id: 'm3', name: 'Masala Fries',         category: 'Snacks',   price: 120, emoji: '🍟', description: 'Golden fries tossed in our stadium spice blend',              status: 'available' },
  { id: 'm4', name: 'Veg Spring Rolls',     category: 'Snacks',   price: 140, emoji: '🥢', description: 'Crispy rolls stuffed with spiced veggies & noodles',         status: 'available' },

  // Mains
  { id: 'm5', name: 'Classic Burger',       category: 'Mains',    price: 280, emoji: '🍔', description: 'Double patty, lettuce, tomato, cheddar & special sauce',     status: 'available' },
  { id: 'm6', name: 'Paneer Tikka Wrap',    category: 'Mains',    price: 240, emoji: '🌯', description: 'Grilled paneer, onions, peppers in a toasted whole-wheat wrap', status: 'available' },
  { id: 'm7', name: 'Spicy Chicken Sub',    category: 'Mains',    price: 260, emoji: '🥖', description: 'Fried chicken fillet, coleslaw & chipotle mayo in a sub',    status: 'busy' },
  { id: 'm8', name: 'Veg Pizza Slice',      category: 'Mains',    price: 160, emoji: '🍕', description: 'Loaded veggie slice with mozzarella & basil pesto',          status: 'available' },

  // Drinks
  { id: 'm9',  name: 'Ice Cold Cola',       category: 'Drinks',   price: 60,  emoji: '🥤', description: '500ml chilled cola or lemon soda',                           status: 'available' },
  { id: 'm10', name: 'Fresh Lime Water',    category: 'Drinks',   price: 50,  emoji: '🍋', description: 'Freshly squeezed lime with mint & chaat masala',             status: 'available' },
  { id: 'm11', name: 'Cold Coffee',         category: 'Drinks',   price: 100, emoji: '☕', description: 'Blended iced coffee with milk & a hint of caramel',          status: 'available' },
  { id: 'm12', name: 'Mango Lassi',         category: 'Drinks',   price: 90,  emoji: '🥭', description: 'Thick creamy mango lassi, perfectly chilled',                status: 'soldout' },

  // Desserts
  { id: 'm13', name: 'Chocolate Brownie',   category: 'Desserts', price: 110, emoji: '🍫', description: 'Warm fudge brownie with vanilla ice cream drizzle',          status: 'available' },
  { id: 'm14', name: 'Soft Serve Cone',     category: 'Desserts', price: 80,  emoji: '🍦', description: 'Classic vanilla soft serve in a waffle cone',                status: 'available' },
  { id: 'm15', name: 'Gulab Jamun Cup',     category: 'Desserts', price: 70,  emoji: '🍮', description: '3-piece warm gulab jamun in rose syrup',                     status: 'busy' },
];
