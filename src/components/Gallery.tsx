import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const categories = ['All', 'Food', 'Restaurant', 'Ambience', 'Special dishes'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        (selectedImageIndex - 1 + filteredItems.length) % filteredItems.length
      );
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#F4EFE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B83A24]/10 text-[#B83A24] text-xs font-semibold uppercase tracking-widest">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Visual Tour</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B2A29]">
            Grand Amrit Gallery
          </h2>
          <p className="text-[#6B655F] text-sm sm:text-base">
            Take a glance at our freshly crafted vegetarian delicacies, welcoming dining space, and warm family ambiance.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-[#B83A24] text-white shadow-md'
                  : 'bg-white text-[#4A4540] border border-[#E8DFC8] hover:bg-[#FAF0E6]'
              }`}
              id={`gallery-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="relative group rounded-2xl overflow-hidden cursor-pointer bg-white border border-[#E8DFC8] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-64"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 bg-amber-500 text-white text-[10px] font-bold rounded-xs uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="p-1.5 rounded-full bg-white/20 backdrop-blur-xs text-white">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-white text-base">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-gray-300 text-xs line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-3 text-white/80 hover:text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors z-50"
            aria-label="Close Lightbox"
            id="btn-lightbox-close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors z-50"
            aria-label="Previous Image"
            id="btn-lightbox-prev"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredItems[selectedImageIndex].image}
              alt={filteredItems[selectedImageIndex].title}
              className="max-h-[70vh] w-auto object-contain rounded-xl shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
            
            <div className="mt-4 text-center text-white space-y-1 max-w-xl">
              <span className="px-2.5 py-0.5 bg-[#B83A24] text-white text-[11px] font-bold rounded-full uppercase tracking-wider">
                {filteredItems[selectedImageIndex].category}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">
                {filteredItems[selectedImageIndex].title}
              </h3>
              {filteredItems[selectedImageIndex].description && (
                <p className="text-gray-300 text-xs sm:text-sm">
                  {filteredItems[selectedImageIndex].description}
                </p>
              )}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors z-50"
            aria-label="Next Image"
            id="btn-lightbox-next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
