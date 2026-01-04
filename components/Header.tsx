
import React from 'react';

interface HeaderProps {
  onCartToggle: () => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ onCartToggle, cartCount }) => {
  return (
    <header className="bg-dominoBlue text-white sticky top-0 z-50">
      <div className="bg-dominoDark/20 text-[10px] font-bold uppercase tracking-widest py-2 px-4 text-center">
        FREE DELIVERY ON ALL ORDERS OVER $30! USE CODE: <span className="text-yellow-400">VIENNA24</span>
      </div>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 bg-white rotate-45 flex items-center justify-center shadow-lg relative overflow-hidden group">
              <div className="w-full h-full bg-dominoRed absolute top-0 left-0 transition-transform group-hover:scale-110" />
              <span className="-rotate-45 relative z-10 text-white font-black text-xl">V</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-black leading-none tracking-tighter italic">PIZZA VIENNA</h1>
              <div className="flex gap-1">
                 <div className="h-1 w-4 bg-dominoRed" />
                 <div className="h-1 w-2 bg-white" />
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-black uppercase tracking-wider">
            <a href="#" className="hover:text-dominoRed transition-colors">Menu</a>
            <a href="#" className="hover:text-dominoRed transition-colors">Coupons</a>
            <a href="#" className="hover:text-dominoRed transition-colors">Locations</a>
            <a href="#" className="text-yellow-400 hover:brightness-110 transition-all">Tracker</a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden lg:block text-xs font-bold hover:underline px-4">Log In</button>
          <button 
            onClick={onCartToggle}
            className="bg-dominoRed hover:bg-red-700 text-white px-4 py-2.5 rounded flex items-center gap-2 transition-all font-black text-xs uppercase shadow-lg active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.35l3.42 10.26a2.25 2.25 0 0 0 2.134 1.538h9.009a2.25 2.25 0 0 0 2.13-1.574l1.711-5.133A.75.75 0 0 0 21.25 7.5h-13.6l-.305-.915A2.25 2.25 0 0 0 5.21 5.25h-.837l-.31-1.24A.75.75 0 0 0 3.25 3h-1zM4.607 18.75a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0zM14.246 18.75a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0z" />
            </svg>
            <span className="hidden sm:inline">Checkout</span>
            {cartCount > 0 && (
              <span className="bg-white text-dominoBlue px-1.5 py-0.5 rounded text-[10px] font-black">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
