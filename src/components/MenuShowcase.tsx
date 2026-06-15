import React, { useState } from 'react';
import { Flame, Leaf } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const MenuShowcase: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredDishes = siteContent.menu.dishes.filter((dish) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Veg') return dish.isVeg;
    if (activeFilter === 'Non-Veg') return !dish.isVeg;
    return dish.filter === activeFilter;
  });

  const renderSpiceLevel = (level: number) => {
    if (level === 0) return null;
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: level }).map((_, i) => (
          <Flame key={i} className="w-3 h-3 text-Accent fill-Accent" />
        ))}
      </div>
    );
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-Background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold text-Primary mb-4">
            {siteContent.menu.title}
          </h2>
          <p className="text-lg md:text-xl text-Text-muted max-w-2xl mx-auto">
            {siteContent.menu.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 justify-center mb-12 flex-wrap">
          {siteContent.menu.categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeFilter === category
                  ? 'bg-Primary text-white shadow-md scale-105'
                  : 'bg-Surface text-Text hover:bg-Primary/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-Surface rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Veg/Non-Veg Badge */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow">
                  {dish.isVeg ? (
                    <div className="w-4 h-4 border-2 border-Success flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-Success" />
                    </div>
                  ) : (
                    <div className="w-4 h-4 border-2 border-red-600 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-red-600" />
                    </div>
                  )}
                </div>
                {/* Spice Level */}
                {dish.spiceLevel > 0 && (
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow">
                    {renderSpiceLevel(dish.spiceLevel)}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-wide text-Text-muted mb-1 font-medium">
                      {dish.category}
                    </p>
                    <h3 className="text-xl md:text-2xl font-semibold text-Text">
                      {dish.name}
                    </h3>
                  </div>
                  <span className="text-xl font-bold text-Primary ml-3">
                    {dish.price}
                  </span>
                </div>
                <p className="text-sm text-Text-muted leading-relaxed line-clamp-2">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredDishes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-Text-muted">No dishes found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};
