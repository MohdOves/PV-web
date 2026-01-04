
import React from 'react';
import { MenuItem } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onAdd }) => {
  return (
    <div className="bg-white border border-stone-200 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="relative aspect-[16/9] overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover"
        />
        {item.popular && (
          <div className="absolute top-0 right-0 bg-dominoBlue text-white text-[10px] font-black px-3 py-1.5 uppercase italic">
            Fan Favorite
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-black text-base text-dominoBlue uppercase mb-1 leading-tight">
          {item.name}
        </h3>
        
        <p className="text-xs text-stone-500 line-clamp-2 mb-4 leading-relaxed">
          {item.description}
        </p>

        <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-stone-400 font-bold uppercase">Starting at</span>
            <span className="font-black text-lg text-dominoDark leading-none">
              ${item.price.toFixed(2)}
            </span>
          </div>
          
          <button
            onClick={() => onAdd(item)}
            className="px-6 py-2 bg-dominoRed hover:bg-red-700 text-white text-xs font-black uppercase rounded shadow-sm transition-colors active:scale-95"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;
