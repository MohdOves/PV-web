
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // PIZZAS
  {
    id: 'p1',
    name: 'Margherita Royale',
    description: 'San Marzano tomatoes, fresh buffalo mozzarella, basil, extra virgin olive oil.',
    price: 14.50,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800',
    popular: true,
    dietary: ['Vegetarian'],
  },
  {
    id: 'p2',
    name: 'Diavola Inferno',
    description: 'Spicy salami, Calabrian chili, red onions, mozzarella, honey drizzle.',
    price: 16.00,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800',
    dietary: ['Spicy'],
  },
  {
    id: 'p3',
    name: 'Truffle & Forest Mushroom',
    description: 'White base, wild mushrooms, black truffle oil, parmesan, chives.',
    price: 18.50,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    dietary: ['Vegetarian'],
    popular: true
  },
  {
    id: 'p4',
    name: 'Quattro Formaggi',
    description: 'Mozzarella, gorgonzola, fontina, and parmesan flakes.',
    price: 15.50,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&q=80&w=800',
    dietary: ['Vegetarian']
  },
  {
    id: 'p5',
    name: 'Prosciutto e Rucola',
    description: 'Thinly sliced Prosciutto di Parma, fresh arugula, parmesan shavings, lemon oil.',
    price: 19.00,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'p6',
    name: 'Vegan Garden',
    description: 'Vegan mozzarella, roasted bell peppers, artichokes, kalamata olives, basil oil.',
    price: 16.50,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1511688868353-3a3f734650bb?auto=format&fit=crop&q=80&w=800',
    dietary: ['Vegan', 'Vegetarian']
  },
  {
    id: 'p7',
    name: 'The Burrata Heart',
    description: 'Whole burrata cheese center, San Marzano base, basil, cherry tomatoes.',
    price: 21.00,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    popular: true,
    dietary: ['Vegetarian']
  },

  // PASTAS
  {
    id: 'pa1',
    name: 'Tagliatelle Carbonara',
    description: 'Traditional egg pasta, guanciale, pecorino romano, black pepper.',
    price: 17.00,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1612459284970-e8f027596582?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'pa2',
    name: 'Pesto Genovese',
    description: 'Fresh trofie pasta, basil pesto, pine nuts, sun-dried tomatoes.',
    price: 15.00,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
    dietary: ['Vegetarian']
  },
  {
    id: 'pa3',
    name: 'Lasagna Classica',
    description: 'Layered pasta with slow-cooked Bolognese ragù, béchamel, and parmesan.',
    price: 18.00,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'pa4',
    name: 'Seafood Linguine',
    description: 'Clams, mussels, prawns, calamari, white wine, garlic, and cherry tomatoes.',
    price: 24.00,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&q=80&w=800'
  },

  // SALADS
  {
    id: 's1',
    name: 'Burrata & Heirloom',
    description: 'Creamy burrata, heirloom tomatoes, balsamic reduction, sourdough.',
    price: 13.50,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800',
    dietary: ['Vegetarian']
  },
  {
    id: 's2',
    name: 'Caesar Royale',
    description: 'Romaine lettuce, grilled chicken, crispy pancetta, sourdough croutons, caesar dressing.',
    price: 14.00,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's3',
    name: 'Rocket & Pear',
    description: 'Wild arugula, poached pear, gorgonzola dolce, walnuts, honey vinaigrette.',
    price: 12.50,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    dietary: ['Vegetarian']
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Authentic Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone cream, dark cocoa.',
    price: 8.50,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'd2',
    name: 'Panna Cotta',
    description: 'Vanilla bean custard, fresh forest berries, mint leaf.',
    price: 7.50,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800',
    dietary: ['Vegetarian']
  },
  {
    id: 'd3',
    name: 'Cannoli Siciliani',
    description: 'Two shells filled with sweet ricotta, pistachios, and chocolate chips.',
    price: 9.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800'
  },

  // DRINKS
  {
    id: 'dr1',
    name: 'Chianti Classico',
    description: 'Full-bodied red wine from Tuscany, Italy (Glass/Bottle).',
    price: 12.00,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dr2',
    name: 'Aperol Spritz',
    description: 'Aperol, Prosecco, soda, orange slice. The classic Italian aperitivo.',
    price: 10.50,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1578664182354-e3878516220d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dr3',
    name: 'Peroni Nastro Azzurro',
    description: 'Premium Italian lager, crisp and refreshing.',
    price: 6.50,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dr4',
    name: 'San Pellegrino',
    description: 'Sparkling mineral water (500ml).',
    price: 4.50,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1559839914-17aae19cea9e?auto=format&fit=crop&q=80&w=800'
  }
];

export const CATEGORIES: { id: string; name: any; icon: string }[] = [
  { id: 'Pizza', name: 'Pizza', icon: '🍕' },
  { id: 'Pasta', name: 'Pasta', icon: '🍝' },
  { id: 'Salads', name: 'Salads', icon: '🥗' },
  { id: 'Desserts', name: 'Desserts', icon: '🍰' },
  { id: 'Drinks', name: 'Drinks', icon: '🍷' },
];
