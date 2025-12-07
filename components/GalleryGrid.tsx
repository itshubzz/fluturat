'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageInfo } from '@/lib/getImages';
import { useLanguage } from '@/contexts/LanguageContext';

interface GalleryGridProps {
  images: ImageInfo[];
  preview?: boolean;
}

export default function GalleryGrid({ images, preview = false }: GalleryGridProps) {
  const { t } = useLanguage();
  const [loadedImages, setLoadedImages] = useState<ImageInfo[]>(images);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  // Initialize with all images, filter will happen as errors occur
  useEffect(() => {
    setLoadedImages(images);
  }, [images]);

  const handleImageError = (number: number) => {
    setImageErrors((prev) => {
      const newSet = new Set(prev);
      newSet.add(number);
      // Update loaded images when error occurs
      setLoadedImages((prevImages) => prevImages.filter((img) => img.number !== number));
      return newSet;
    });
  };

  const displayImages = preview ? loadedImages.slice(0, 6) : loadedImages;

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    const total = loadedImages.length;
    if (direction === 'next') {
      setSelectedImage((selectedImage + 1) % total);
    } else {
      setSelectedImage((selectedImage - 1 + total) % total);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (selectedImage !== null) {
        if (e.key === 'ArrowRight') navigateImage('next');
        if (e.key === 'ArrowLeft') navigateImage('prev');
        if (e.key === 'Escape') closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedImage]);

  if (loadedImages.length === 0 && images.length > 0) {
    // Still loading, show skeleton
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: preview ? 6 : 12 }).map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayImages.map((image, index) => (
          <motion.div
            key={image.number}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
            onClick={() => {
              const actualIndex = loadedImages.findIndex((img) => img.number === image.number);
              openLightbox(actualIndex);
            }}
          >
            <Image
              src={image.src}
              alt={`${t.common.photo} ${image.number}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() => handleImageError(image.number)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-sm font-medium">{t.common.photo} {image.number}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button for Preview */}
      {preview && loadedImages.length >= 6 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/gallery"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {t.common.viewAll}
          </Link>
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white text-4xl hover:text-pink-400 transition-colors z-50"
              aria-label={t.common.close}
            >
              ×
            </button>

            {/* Navigation Buttons */}
            {loadedImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('prev');
                  }}
                  className="absolute left-4 text-white text-4xl hover:text-pink-400 transition-colors z-50"
                  aria-label={t.common.previous}
                >
                  ‹
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('next');
                  }}
                  className="absolute right-4 text-white text-4xl hover:text-pink-400 transition-colors z-50"
                  aria-label={t.common.next}
                >
                  ›
                </button>
              </>
            )}

            {/* Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-7xl max-h-full w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={loadedImages[selectedImage].src}
                alt={`${t.common.photo} ${loadedImages[selectedImage].number}`}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
              {selectedImage + 1} / {loadedImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

