import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FilterPanel = ({ 
  filters, 
  onFiltersChange, 
  isOpen, 
  onToggle, 
  serviceCount 
}) => {
  const [priceRange, setPriceRange] = useState(filters?.priceRange || [0, 500]);
  const [searchQuery, setSearchQuery] = useState(filters?.search || '');

  const categories = [
    { id: 'all', label: 'All Services', count: 24 },
    { id: 'skincare', label: 'Skincare', count: 8 },
    { id: 'hair', label: 'Hair Care', count: 6 },
    { id: 'nails', label: 'Nail Care', count: 5 },
    { id: 'spa', label: 'Spa Treatments', count: 5 }
  ];

  const durations = [
    { id: 'all', label: 'Any Duration' },
    { id: '30', label: '30 minutes or less' },
    { id: '60', label: '1 hour' },
    { id: '90', label: '1.5 hours' },
    { id: '120', label: '2+ hours' }
  ];

  const sortOptions = [
    { id: 'popularity', label: 'Most Popular' },
    { id: 'price-low', label: 'Price: Low to High' },
    { id: 'price-high', label: 'Price: High to Low' },
    { id: 'duration', label: 'Duration' },
    { id: 'newest', label: 'Newest First' }
  ];

  const handleCategoryChange = (categoryId) => {
    onFiltersChange({
      ...filters,
      category: categoryId
    });
  };

  const handleDurationChange = (durationId) => {
    onFiltersChange({
      ...filters,
      duration: durationId
    });
  };

  const handleSortChange = (sortId) => {
    onFiltersChange({
      ...filters,
      sort: sortId
    });
  };

  const handlePriceRangeChange = (newRange) => {
    setPriceRange(newRange);
    onFiltersChange({
      ...filters,
      priceRange: newRange
    });
  };

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    onFiltersChange({
      ...filters,
      search: value
    });
  };

  const clearAllFilters = () => {
    setPriceRange([0, 500]);
    setSearchQuery('');
    onFiltersChange({
      category: 'all',
      duration: 'all',
      sort: 'popularity',
      priceRange: [0, 500],
      search: '',
      staffAvailable: false
    });
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Input
          type="search"
          placeholder="Search services..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full"
        />
      </div>

      {/* Sort Options */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Sort By</h3>
        <div className="space-y-2">
          {sortOptions?.map((option) => (
            <button
              key={option?.id}
              onClick={() => handleSortChange(option?.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-150 ${
                filters?.sort === option?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-muted-foreground'
              }`}
            >
              {option?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Categories</h3>
        <div className="space-y-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => handleCategoryChange(category?.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors duration-150 ${
                filters?.category === category?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-muted-foreground'
              }`}
            >
              <span>{category?.label}</span>
              <span className="text-xs opacity-75">{category?.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Price Range</h3>
        <div className="px-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">${priceRange?.[0]}</span>
            <span className="text-sm text-muted-foreground">${priceRange?.[1]}</span>
          </div>
          <input
            type="range"
            min="0"
            max="500"
            step="25"
            value={priceRange?.[1]}
            onChange={(e) => handlePriceRangeChange([priceRange?.[0], parseInt(e?.target?.value)])}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {/* Duration */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Duration</h3>
        <div className="space-y-2">
          {durations?.map((duration) => (
            <button
              key={duration?.id}
              onClick={() => handleDurationChange(duration?.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-150 ${
                filters?.duration === duration?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-muted-foreground'
              }`}
            >
              {duration?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Availability */}
      <div>
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={filters?.staffAvailable || false}
            onChange={(e) => onFiltersChange({
              ...filters,
              staffAvailable: e?.target?.checked
            })}
            className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring focus:ring-2"
          />
          <span className="text-sm text-foreground">Staff Available Today</span>
        </label>
      </div>

      {/* Clear Filters */}
      <div className="pt-4 border-t border-border">
        <Button
          variant="outline"
          onClick={clearAllFilters}
          fullWidth
          iconName="X"
          iconPosition="left"
        >
          Clear All Filters
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Filter Panel */}
      <div className="hidden lg:block w-80 bg-card border border-border rounded-lg p-6 h-fit sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          <span className="text-sm text-muted-foreground">
            {serviceCount} services found
          </span>
        </div>
        <FilterContent />
      </div>
      {/* Mobile Filter Button */}
      <div className="lg:hidden fixed bottom-6 left-6 z-40">
        <Button
          variant="default"
          onClick={onToggle}
          iconName="Filter"
          iconPosition="left"
          className="shadow-lg"
        >
          Filters
        </Button>
      </div>
      {/* Mobile Filter Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={onToggle}>
          <div 
            className="absolute right-0 top-0 h-full w-80 bg-card border-l border-border overflow-y-auto"
            onClick={(e) => e?.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">Filters</h2>
                <button
                  onClick={onToggle}
                  className="p-2 hover:bg-muted rounded-md transition-colors duration-150"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
              <FilterContent />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FilterPanel;