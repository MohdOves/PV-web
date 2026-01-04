
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemove: (cartId: string) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, items, onClose, onUpdateQuantity, onRemove }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = subtotal > 0 ? 3.50 : 0;
  const total = subtotal + delivery;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="relative w-screen max-w-md bg-white shadow-2xl flex flex-col">
          <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
            <div>
              <h2 className="text-xl font-serif font-bold text-stone-900">Your Selection</h2>
              <p className="text-xs text-stone-500 font-medium">{items.length} items added</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl">🍕</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">Your cart is empty</h3>
                <p className="text-stone-500 text-sm mb-6">Seems like you haven't added any of our artisan creations yet.</p>
                <button onClick={onClose} className="text-red-600 font-bold hover:underline">Start Exploring</button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.cartId} className="flex gap-4 group">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-stone-900 text-sm">{item.name}</h4>
                        <button onClick={() => onRemove(item.cartId)} className="text-stone-300 hover:text-red-500 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <p className="text-xs text-stone-500 mb-3 line-clamp-1">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 bg-stone-100 rounded-lg p-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.cartId, -1)}
                            className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm text-stone-600"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.cartId, 1)}
                            className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm text-stone-600"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-bold text-stone-900 text-sm">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 border-t border-stone-100 space-y-4 bg-stone-50">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Delivery Fee</span>
                  <span>${delivery.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-900 font-bold text-lg pt-2 border-t border-stone-200">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full py-4 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 shadow-xl shadow-red-200 transition-all flex items-center justify-center gap-2 group">
                Checkout Now
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 transition-transform group-hover:translate-x-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
