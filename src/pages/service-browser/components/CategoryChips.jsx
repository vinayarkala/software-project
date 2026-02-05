import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryChips = ({ categories, activeCategory, onCategoryChange }) => {
  const categoryIcons = {
    all: 'Grid3X3',
    skincare: 'Sparkles',
    hair: 'Scissors',
    nails: 'Hand',
    spa: 'Waves'
  };

  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {categories?.map((category) => (
        <button
          key={category?.id}
          onClick={() => onCategoryChange(category?.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            activeCategory === category?.id
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
          }`}
        >
          <Icon 
            name={categoryIcons?.[category?.id]} 
            size={16} 
            className={activeCategory === category?.id ? 'text-primary-foreground' : 'text-muted-foreground'}
          />
          <span>{category?.label}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs ${
            activeCategory === category?.id
              ? 'bg-primary-foreground/20 text-primary-foreground'
              : 'bg-background text-muted-foreground'
          }`}>
            {category?.count}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CategoryChips;