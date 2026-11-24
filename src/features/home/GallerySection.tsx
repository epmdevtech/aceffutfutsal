import React, { useState } from 'react';
import {
  galleryItems,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem
} from '@/data/gallery';
import { LightboxModal } from './LightboxModal';
import { ZoomIn, Camera } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('Todos');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'Todos'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const handlePrev = () => {
    if (!activeItem) return;
    const currentIndex = filteredItems.findIndex(
      (it) => it.id === activeItem.id
    );
    const prevIndex =
      (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveItem(filteredItems[prevIndex]);
  };

  const handleNext = () => {
    if (!activeItem) return;
    const currentIndex = filteredItems.findIndex(
      (it) => it.id === activeItem.id
    );
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setActiveItem(filteredItems[nextIndex]);
  };

  return (
    <section
      id="galeria"
      className="py-24 bg-slate-950 relative border-t border-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Camera className="w-3.5 h-3.5" />
            <span>Galeria de Imagens</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Momentos Marcantes em Quadra
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Fotografias reais que retratam o dia a dia, a vibração dos jogos, os
            treinos de fundamento e as grandes comemorações da ACEFF Futsal.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="group"
          aria-label="Filtros da Galeria"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-100 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {!filteredItems.length && (
          <p role="status" className="mb-6 text-center text-slate-300">
            Nenhuma foto nesta categoria. Selecione “Todos” para ver a galeria.
          </p>
        )}
        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 aspect-square text-left focus:outline-none focus:ring-2 focus:ring-amber-400 hover:border-amber-500/50 shadow-xl"
              aria-label={`Ver imagem ampliada: ${item.title}`}
            >
              <img
                src={item.thumbnail}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  {item.category}
                </span>
                <p className="font-bold text-slate-100 text-sm mt-0.5 line-clamp-1">
                  {item.title}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-300 font-semibold">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Ampliar foto</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <LightboxModal
          item={activeItem}
          onClose={() => setActiveItem(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
};
