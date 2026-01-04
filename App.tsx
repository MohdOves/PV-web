
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import MenuItemCard from './components/MenuItemCard';
import Cart from './components/Cart';
import AIAssistant from './components/AIAssistant';
import { MENU_ITEMS } from './constants';
import { Category, CartItem, MenuItem } from './types';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Pizza');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderType, setOrderType] = useState<'delivery' | 'carryout'>('delivery');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => 
      item.category === selectedCategory &&
      (item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       item.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [selectedCategory, searchQuery]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { 
        ...item, 
        cartId: Math.random().toString(36).substr(2, 9), 
        quantity: 1, 
        selectedOptions: {}, 
        totalItemPrice: item.price 
      }];
    });
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col">
      <Header onCartToggle={() => setIsCartOpen(!isCartOpen)} cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />

      {/* Hero Banner Section */}
      <section className="bg-dominoBlue relative overflow-hidden h-64 sm:h-80 lg:h-96">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Hero promo" 
        />
        <div className="container mx-auto px-4 relative z-20 h-full flex flex-col justify-center text-white">
          <div className="max-w-xl">
             <div className="bg-dominoRed inline-block px-4 py-1 font-black text-xs uppercase mb-4 italic">Limited Time Offer</div>
             <h2 className="text-4xl sm:text-6xl font-black italic uppercase leading-none mb-4 tracking-tighter">
               Any 2 Pizzas<br/><span className="text-yellow-400">for only $19.99</span>
             </h2>
             <button className="bg-white text-dominoBlue px-8 py-3 rounded font-black text-sm uppercase shadow-xl hover:scale-105 transition-transform">
               Order Now
             </button>
          </div>
        </div>
      </section>

      {/* Delivery Toggle & Search */}
      <div className="bg-white border-b border-stone-200 py-6 sticky top-16 z-40">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="bg-stone-100 p-1 rounded flex gap-1 w-full md:w-auto">
            <button 
              onClick={() => setOrderType('delivery')}
              className={`flex-1 md:w-40 py-2 rounded font-black text-xs uppercase transition-all ${orderType === 'delivery' ? 'bg-dominoBlue text-white shadow-md' : 'text-stone-500 hover:bg-stone-200'}`}
            >
              Delivery
            </button>
            <button 
              onClick={() => setOrderType('carryout')}
              className={`flex-1 md:w-40 py-2 rounded font-black text-xs uppercase transition-all ${orderType === 'carryout' ? 'bg-dominoBlue text-white shadow-md' : 'text-stone-500 hover:bg-stone-200'}`}
            >
              Carryout
            </button>
          </div>

          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="What are you craving?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-100 border border-stone-200 rounded py-3 pl-4 pr-12 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-dominoBlue/20"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu Area */}
      <main id="menu" className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Categories (Domino's Style) */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="bg-white border border-stone-200 rounded sticky top-[160px]">
            <div className="p-4 border-b border-stone-100">
              <h3 className="font-black text-xs uppercase text-stone-400 tracking-widest">Explore Menu</h3>
            </div>
            <nav className="flex flex-col">
              {['Pizza', 'Pasta', 'Salads', 'Desserts', 'Drinks'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as Category)}
                  className={`px-4 py-4 text-left font-black text-sm uppercase transition-all border-l-4 ${
                    selectedCategory === cat 
                      ? 'border-dominoRed bg-stone-50 text-dominoBlue' 
                      : 'border-transparent text-stone-500 hover:bg-stone-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-black italic uppercase text-dominoBlue tracking-tight">
              {selectedCategory} <span className="text-stone-300">/</span>
            </h2>
            <div className="text-xs font-bold text-stone-500 uppercase">{filteredItems.length} Products Found</div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredItems.map(item => (
                <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-white border border-stone-200">
              <span className="text-4xl">🍕</span>
              <h3 className="text-lg font-black uppercase text-stone-900 mt-4">We're sorry</h3>
              <p className="text-stone-500 text-sm">No items found matching your search.</p>
            </div>
          )}

          {/* Special Promos Section (Grid Style) */}
          <div className="mt-20 grid md:grid-cols-2 gap-6">
            <div className="bg-yellow-400 p-8 flex flex-col justify-center rounded">
              <h4 className="text-3xl font-black italic uppercase text-dominoBlue leading-none mb-4">Family Night<br/>Special</h4>
              <p className="text-dominoBlue font-bold text-sm mb-6">2 Medium Pizzas + 1 Side + 1 Large Drink</p>
              <div className="text-4xl font-black text-dominoRed mb-6">$29.99</div>
              <button className="bg-dominoBlue text-white w-fit px-8 py-3 rounded font-black text-xs uppercase shadow-lg">Get Deal</button>
            </div>
            <div className="bg-dominoRed p-8 flex flex-col justify-center text-white rounded">
              <h4 className="text-3xl font-black italic uppercase leading-none mb-4">Lunch Rush</h4>
              <p className="font-bold text-sm mb-6">Personal Pizza + Small Drink</p>
              <div className="text-4xl font-black mb-6">$9.99</div>
              <button className="bg-white text-dominoRed w-fit px-8 py-3 rounded font-black text-xs uppercase shadow-lg">Grab Lunch</button>
            </div>
          </div>
        </div>
      </main>

      {/* Order Tracker Mock (Floating bottom center) */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4">
          <div className="bg-white border-2 border-dominoBlue rounded p-4 shadow-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-dominoBlue text-white rounded-full flex items-center justify-center animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                   <path d="M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM6.182 4.06a.75.75 0 0 1 1.06 0l1.061 1.06a.75.75 0 0 1-1.06 1.061L6.182 5.121a.75.75 0 0 1 0-1.06Zm10.576 0a.75.75 0 0 1 0 1.06l-1.06 1.061a.75.75 0 1 1-1.061-1.06l1.06-1.061a.75.75 0 0 1 1.061 0ZM12 6.75a.75.75 0 0 1 .75.75V11a.75.75 0 0 1-1.5 0V7.5a.75.75 0 0 1 .75-.75ZM18.75 12a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75ZM12 18.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75ZM5.25 12a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75ZM16.818 19.939a.75.75 0 0 1 0 1.06l-1.06 1.061a.75.75 0 1 1-1.061-1.06l1.06-1.061a.75.75 0 0 1 1.061 0ZM7.182 19.939a.75.75 0 0 1 1.061 0l1.06 1.061a.75.75 0 1 1-1.06 1.06l-1.061-1.06a.75.75 0 0 1 0-1.061Z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-stone-400">Your Current Order</p>
                <p className="text-sm font-black text-dominoBlue uppercase italic">In Your Cart</p>
              </div>
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-xs font-black text-dominoRed uppercase hover:underline"
            >
              Review
            </button>
          </div>
        </div>
      )}

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      
      <AIAssistant />

      <footer className="bg-dominoDark py-20 text-white mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
               <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white rotate-45 flex items-center justify-center">
                  <span className="-rotate-45 text-dominoRed font-black text-lg">V</span>
                </div>
                <h2 className="font-black italic text-xl">PIZZA VIENNA</h2>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed">
                Your neighborhood favorite for fast, fresh, and delicious artisan pizza. Hot and ready in minutes!
              </p>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-widest mb-6">Customer Service</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li><a href="#" className="hover:text-white">Track Order</a></li>
                <li><a href="#" className="hover:text-white">Nutrition Info</a></li>
                <li><a href="#" className="hover:text-white">Store Locator</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-widest mb-6">About Us</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li><a href="#" className="hover:text-white">Our Story</a></li>
                <li><a href="#" className="hover:text-white">Sustainability</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Investor Relations</a></li>
              </ul>
            </div>
            <div>
               <h4 className="font-black text-xs uppercase tracking-widest mb-6">Connect</h4>
               <div className="flex gap-4">
                 <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-dominoBlue transition-colors cursor-pointer">FB</div>
                 <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-dominoRed transition-colors cursor-pointer">IG</div>
                 <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors cursor-pointer">TW</div>
               </div>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-stone-500 text-[10px] font-bold uppercase tracking-widest">
            <div>&copy; 2024 Pizza Vienna Artisan Bakery. All rights reserved.</div>
            <div className="flex gap-8">
               <a href="#" className="hover:text-white">Legal</a>
               <a href="#" className="hover:text-white">Privacy Policy</a>
               <a href="#" className="hover:text-white">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
