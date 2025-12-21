'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import GalleryGrid from '@/components/GalleryGrid';
import Sponsors from '@/components/Sponsors';
import { ImageInfo } from '@/lib/getImages';
import { MusicIcon, TheaterIcon, ChildrenIcon, TrophyIcon, StarIcon, ChoirIcon } from '@/components/ModernIcons';
import { useLanguage } from '@/contexts/LanguageContext';

interface HomeContentProps {
  previewImages: ImageInfo[];
}

export default function HomeContent({ previewImages }: HomeContentProps) {
  const { t } = useLanguage();
  
  return (
    <>
      {/* Introduction Section */}
      <section className="py-20 bg-gradient-to-b from-white to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              {t.home.welcome}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
              {t.home.welcomeDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: t.home.longTradition,
                description: t.home.longTraditionDesc,
                icon: MusicIcon,
                gradient: 'from-purple-500 to-purple-700',
              },
              {
                title: t.home.directedBy,
                description: t.home.directedByDesc,
                icon: TheaterIcon,
                gradient: 'from-pink-500 to-pink-700',
              },
              {
                title: t.home.childrenAge,
                description: t.home.childrenAgeDesc,
                icon: ChildrenIcon,
                gradient: 'from-blue-500 to-blue-700',
              },
              {
                title: t.home.artistic,
                description: t.home.artisticDesc,
                icon: TrophyIcon,
                gradient: 'from-purple-500 to-pink-500',
              },
            ].map((highlight, index) => {
              const IconComponent = highlight.icon;
              return (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-purple-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${highlight.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{highlight.title}</h3>
                  <p className="text-gray-600">{highlight.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Festival Preview */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center">
              {t.home.aboutFestival}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 text-center">
              {t.home.aboutFestivalDesc}
            </p>
            <div className="text-center">
              <Link
                href="/about"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {t.common.readMore}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Festival Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                  {t.home.mission}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-4">
                  {t.home.missionDesc1}
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {t.home.missionDesc2}
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <MusicIcon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{t.home.annualPerformance}</h3>
                <p className="text-gray-600">{t.home.annualPerformanceDesc}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Competition & Awards Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              {t.home.competition}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {t.home.competitionDesc}
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { icon: TrophyIcon, title: t.home.professionalAwards, desc: t.home.professionalAwardsDesc, gradient: 'from-purple-500 to-pink-500' },
                { icon: TheaterIcon, title: t.home.soloPerformance, desc: t.home.soloPerformanceDesc, gradient: 'from-pink-500 to-purple-500' },
                { icon: ChildrenIcon, title: t.home.groupPerformance, desc: t.home.groupPerformanceDesc, gradient: 'from-blue-500 to-purple-500' },
              ].map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-lg"
                  >
                    <div className="flex justify-center mb-3">
                      <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center shadow-md`}>
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cultural Impact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                {t.home.culturalImpact}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {t.home.culturalImpactDesc}
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <StarIcon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{t.home.yearsTradition}</h3>
                <p className="text-white/90 leading-relaxed">
                  {t.home.yearsTraditionDesc}
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-8 text-white">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <ChoirIcon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{t.home.choir}</h3>
                <p className="text-white/90 leading-relaxed">
                  {t.home.choirDesc}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              {t.home.galleryTitle}
            </h2>
            <p className="text-lg text-gray-600">
              {t.home.galleryDesc}
            </p>
          </motion.div>
          <GalleryGrid images={previewImages} preview={true} />
        </div>
      </section>

      {/* Sponsors Section */}
      <Sponsors />
    </>
  );
}

