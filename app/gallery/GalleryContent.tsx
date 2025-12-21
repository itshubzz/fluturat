'use client';

import { motion } from 'framer-motion';
import GallerySlider from '@/components/GallerySlider';
import { ImageInfo } from '@/lib/getImages';
import { useLanguage } from '@/contexts/LanguageContext';

interface GalleryContentProps {
  images: ImageInfo[];
}

export default function GalleryContent({ images }: GalleryContentProps) {
  const { t } = useLanguage();
  
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{t.gallery.title}</h1>
            <p className="text-xl md:text-2xl text-white/90">
              {t.gallery.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Slider */}
      <section className="py-20 bg-gradient-to-b from-white to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <GallerySlider images={images} />
        </div>
      </section>
    </>
  );
}

