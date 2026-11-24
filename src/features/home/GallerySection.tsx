import React, { useState } from 'react';
import {
  galleryItems,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem
} from '@/data/gallery';
import { LightboxModal } from './LightboxModal';
import { ZoomIn } from 'lucide-react';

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
      className="py-16 md:py-20 bg-background relative border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Galeria de fotos
          </h2>
          <p className="mt-4 text-muted text-base leading-relaxed">
            Fotos de treinos, jogos e comemorações da ACEFF.
          </p>
        </div>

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
                className={`px-4 py-2 rounded-control text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border border-primary bg-primary text-primary-foreground hover:bg-deep'
                    : 'border border-field bg-background text-foreground hover:bg-accent-soft'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {!filteredItems.length && (
          <p role="status" className="mb-6 text-center text-muted">
            Nenhuma foto nesta categoria. Selecione “Todos” para ver a galeria.
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group relative rounded-panel overflow-hidden border border-line bg-surface aspect-square text-left hover:border-primary"
            >
              <span className="sr-only">Ver imagem ampliada: </span>
              <img
                src={item.thumbnail}
                alt={item.alt}
                aria-hidden="true"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="theme-dark absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-brand-dark/90 p-3">
                <span>
                  <span className="block text-xs font-bold text-accent">
                    {item.category}
                  </span>
                  <span className="block text-sm font-bold text-foreground">
                    {item.title}
                  </span>
                </span>
                <ZoomIn
                  aria-hidden="true"
                  className="size-5 shrink-0 text-foreground"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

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
