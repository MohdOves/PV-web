
import React from 'react';
import { CATEGORIES } from '../constants';
import { Category } from '../types';

interface CategoryBarProps {
  selected: Category;
  onSelect: (category: Category) => void;
}

const CategoryBar: React.FC<CategoryBarProps> = ({ selected, onSelect }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id as Category)}
          className={`flex flex-col items-center gap-2 px-4 py-3 rounded min-w-[80px] transition-all border ${
            selected === cat.id
              ? 'bg-dominoBlue border-dominoBlue text-white shadow-md'
              : 'bg-white border-stone-200 text-stone-500 hover:border-dominoBlue hover:text-dominoBlue'
          }`}
        >
          <span className="text-2xl">{cat.icon}</span>
          <span className="font-black text-[10px] uppercase tracking-tighter">{cat.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryBar;
