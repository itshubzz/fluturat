'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        preload="auto"
        aria-label="Video prapavije e Festivalit Fluturat"
      >
        <source src="/video/fluturatvideo.mp4" type="video/mp4" />
        Shfletuesi juaj nuk mbështet tagun e videosë.
      </video>

      {/* Enhanced Gradient Overlay for Better Contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-800/75 to-pink-800/80"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content with Background Blur for Better Readability */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="backdrop-blur-sm bg-black/20 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-2xl"
              style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)' }}
            >
              {t.hero.festivalName}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl lg:text-3xl text-white mb-4 font-light"
              style={{ textShadow: '0 2px 12px rgba(0,0,0,0.8), 0 1px 4px rgba(0,0,0,0.6)' }}
            >
              {t.hero.subtitle}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-white font-medium"
              style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
            >
              {t.hero.location}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}

