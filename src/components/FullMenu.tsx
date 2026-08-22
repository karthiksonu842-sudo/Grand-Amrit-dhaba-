import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategory } from '../types';
import { MENU_CATEGORIES } from '../data/menuData';
import { Search, Sparkles, Info, Utensils, ShoppingBag, ExternalLink } from 'lucide-react';

interface FullMenuProps {
  items: MenuItem[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export const FullMenu: React.FC<FullMenuProps> = ({
  items,
  selectedCategory,
  onCategoryChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'bestseller' | 'jain'>('all');

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      // Search match
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Filter match
      const matchesFilter =
        filterType === 'all'
          ? true
          : filterType === 'bestseller'
          ? item.isBestseller
          : filterType === 'jain'
          ? item.isJain
          : true;

      return matchesCategory && matchesSearch && matchesFilter;
    });
  }, [items, selectedCategory, searchQuery, filterType]);

  return (
    <section id="menu" className="py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E3F20]/10 text-[#1E3F20] text-xs font-semibold uppercase tracking-widest">
            <Utensils className="w-3.5 h-3.5" />
            <span>Our Full Menu</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B2A29]">
            Explore Pure Vegetarian Delights
          </h2>
          <p className="text-[#6B655F] text-sm sm:text-base">
            From sunrise South Indian tiffins to midnight North Indian gravies & clay-oven tandoori breads.
          </p>

          {/* Swiggy & Zomato Order Callout Banner */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.swiggy.com/menu/394174?source=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#FC8019] hover:bg-[#e66f0d] text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="banner-menu-swiggy"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">Fast Delivery</p>
                <p className="text-xs sm:text-sm font-bold">Order on Swiggy</p>
              </div>
              <ExternalLink className="w-4 h-4 ml-1 opacity-80 shrink-0" />
            </a>

            <a
              href="https://zomato.onelink.me/xqzv/ko3smorp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#E23744] hover:bg-[#cb202d] text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="banner-menu-zomato"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">Fast Delivery</p>
                <p className="text-xs sm:text-sm font-bold">Order on Zomato</p>
              </div>
              <ExternalLink className="w-4 h-4 ml-1 opacity-80 shrink-0" />
            </a>
          </div>
        </div>

        {/* Search Bar & Quick Tags */}
        <div className="max-w-3xl mx-auto mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8C847C]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes (e.g. Paneer, Biryani, Naan, Lassi)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-[#E8DFC8] text-[#2B2A29] placeholder-[#8C847C] text-sm focus:outline-hidden focus:ring-2 focus:ring-[#B83A24] focus:border-transparent shadow-xs"
              id="input-menu-search"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#8C847C] hover:text-[#2B2A29]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3.5 py-1.5 rounded-full transition-colors ${
                filterType === 'all'
                  ? 'bg-[#2B2A29] text-white font-semibold'
                  : 'bg-white text-[#524C46] border border-[#E8DFC8] hover:bg-[#FAF0E6]'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setFilterType('bestseller')}
              className={`px-3.5 py-1.5 rounded-full transition-colors ${
                filterType === 'bestseller'
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'bg-white text-[#524C46] border border-[#E8DFC8] hover:bg-[#FAF0E6]'
              }`}
            >
              ⭐ Bestsellers Only
            </button>
            <button
              onClick={() => setFilterType('jain')}
              className={`px-3.5 py-1.5 rounded-full transition-colors ${
                filterType === 'jain'
                  ? 'bg-emerald-700 text-white font-semibold'
                  : 'bg-white text-[#524C46] border border-[#E8DFC8] hover:bg-[#FAF0E6]'
              }`}
            >
              🌱 Jain Options Available
            </button>
          </div>
        </div>

        {/* Category Navigation Bar (Scrollable on Mobile) */}
        <div className="relative mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              onClick={() => onCategoryChange('All')}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                selectedCategory === 'All'
                  ? 'bg-[#B83A24] text-white shadow-md'
                  : 'bg-white text-[#4A4540] border border-[#E8DFC8] hover:bg-[#FAF0E6]'
              }`}
              id="cat-tab-all"
            >
              All Categories
            </button>

            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#B83A24] text-white font-semibold shadow-md'
                    : 'bg-white text-[#4A4540] border border-[#E8DFC8] hover:bg-[#FAF0E6]'
                }`}
                id={`cat-tab-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Informational Disclaimer Box */}
        <div className="mb-8 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Note for Guests:</strong> All dishes are freshly prepared to order using 100% pure vegetarian ingredients and desi ghee. Daily menu specials & actual pricing may vary at the restaurant.
          </p>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E8DFC8] space-y-3">
            <Search className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-[#2B2A29]">No dishes match your search</h3>
            <p className="text-xs text-[#6B655F]">Try clearing your search query or selecting a different category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('All');
                setFilterType('all');
              }}
              className="mt-2 inline-block px-4 py-2 bg-[#B83A24] text-white text-xs font-semibold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-[#E8DFC8] shadow-2xs hover:shadow-md transition-all duration-200 flex gap-4 items-center group"
                >
                  {/* Thumbnail Image */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    {item.isBestseller && (
                      <span className="absolute bottom-1 left-1 right-1 text-center bg-amber-500/90 text-white text-[9px] font-bold py-0.5 rounded-xs uppercase tracking-wider backdrop-blur-2xs">
                        Bestseller
                      </span>
                    )}
                  </div>

                  {/* Content Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between h-full space-y-1">
                    <div>
                      {/* Name & Veg Badge */}
                      <div className="flex items-start justify-between gap-1">
                        <h3 className="font-serif font-bold text-sm sm:text-base text-[#2B2A29] truncate group-hover:text-[#B83A24] transition-colors">
                          {item.name}
                        </h3>
                        <span
                          className="shrink-0 w-3.5 h-3.5 border border-emerald-600 p-0.5 inline-flex items-center justify-center bg-white rounded-xs shadow-2xs"
                          title="100% Pure Vegetarian"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                        </span>
                      </div>

                      <p className="text-[11px] sm:text-xs text-[#6B655F] line-clamp-2 mt-1">
                        {item.description}
                      </p>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#FAF0E6] text-[#B83A24] rounded-xs font-semibold">
                          {item.category}
                        </span>
                        {item.prepTime && (
                          <span className="text-[10px] text-gray-500">
                            ⏱️ {item.prepTime}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bottom Row: Price + Tag */}
                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-bold text-[#B83A24]">
                        {item.pricePlaceholder}
                      </span>

                      <span className="px-2 py-0.5 text-[10px] font-medium bg-[#FAF0E6] text-[#B83A24] rounded-xs border border-[#E8DFC8]">
                        Pure Veg
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
