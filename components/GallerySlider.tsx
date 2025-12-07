'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageInfo } from '@/lib/getImages';
import { useLanguage } from '@/contexts/LanguageContext';

interface GallerySliderProps {
  images: ImageInfo[];
}

export default function GallerySlider({ images }: GallerySliderProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadedImages, setLoadedImages] = useState<ImageInfo[]>([]);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  useEffect(() => {
    // Filter out images that failed to load
    const validImages = images.filter((img) => !imageErrors.has(img.number));
    setLoadedImages(validImages);
  }, [images, imageErrors]);

  const handleImageError = (number: number) => {
    setImageErrors((prev) => new Set(prev).add(number));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % loadedImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + loadedImages.length) % loadedImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (loadedImages.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % loadedImages.length);
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(interval);
  }, [loadedImages.length]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isModalOpen) {
        if (e.key === 'ArrowRight') {
          setCurrentIndex((prev) => (prev + 1) % loadedImages.length);
        }
        if (e.key === 'ArrowLeft') {
          setCurrentIndex((prev) => (prev - 1 + loadedImages.length) % loadedImages.length);
        }
        if (e.key === 'Escape') setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isModalOpen, loadedImages.length]);

  if (loadedImages.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500 text-lg">{t.common.loading}</div>
      </div>
    );
  }

  return (
    <>
      {/* Main Slider */}
      <div className="relative w-full max-w-6xl mx-auto">
        <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={loadedImages[currentIndex].src}
                alt={`${t.common.photo} ${loadedImages[currentIndex].number}`}
                fill
                className="object-cover"
                priority
                onError={() => handleImageError(loadedImages[currentIndex].number)}
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {loadedImages.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-purple-600 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                aria-label={t.common.previous}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-purple-600 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                aria-label={t.common.next}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
            {currentIndex + 1} / {loadedImages.length}
          </div>
        </div>

        {/* Thumbnail Strip */}
        {loadedImages.length > 1 && (
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {loadedImages.map((image, index) => (
              <button
                key={image.number}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 relative w-24 h-24 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === currentIndex
                    ? 'border-purple-600 ring-2 ring-purple-300 scale-110'
                    : 'border-transparent hover:border-purple-300 opacity-70 hover:opacity-100'
                }`}
              >
                <Image
                  src={image.src}
                  alt={`${t.common.photo} ${image.number}`}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </button>
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {t.gallery.viewAllPhotos}
          </button>
        </div>
      </div>

      {/* Modal for All Photos */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 p-4 overflow-y-auto"
            onClick={() => setIsModalOpen(false)}
          >
            <div className="container mx-auto max-w-7xl">
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white text-4xl hover:text-pink-400 transition-colors z-50 bg-black/50 rounded-full w-12 h-12 flex items-center justify-center"
                aria-label={t.common.close}
              >
                ×
              </button>

              {/* Gallery Grid in Modal */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
                {loadedImages.map((image, index) => (
                  <motion.div
                    key={image.number}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.02 }}
                    className="relative aspect-square cursor-pointer group"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentIndex(index);
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={`${t.common.photo} ${image.number}`}
                      fill
                      className="object-cover rounded-lg"
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 rounded-lg flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 text-white font-medium transition-opacity">
                        {t.common.photo} {image.number}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

