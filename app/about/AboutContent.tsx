'use client';

import { motion } from 'framer-motion';
import { BookIcon, TargetIcon, FestivalIcon, ChoirIcon, BuildingIcon, UserIcon, ClipboardIcon, DocumentIcon, CelebrationIcon } from '@/components/ModernIcons';
import { useLanguage } from '@/contexts/LanguageContext';

export default function AboutContent() {
  const { t } = useLanguage();
  
  const sections = [
    {
      title: t.about.history,
      content: t.about.historyContent,
      icon: BookIcon,
      gradient: 'from-purple-500 to-purple-700',
    },
    {
      title: t.about.purpose,
      content: t.about.purposeContent,
      icon: TargetIcon,
      gradient: 'from-pink-500 to-pink-700',
    },
    {
      title: t.about.structure,
      content: t.about.structureContent,
      icon: FestivalIcon,
      gradient: 'from-blue-500 to-blue-700',
    },
    {
      title: t.about.choir,
      content: t.about.choirContent,
      icon: ChoirIcon,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: t.about.venue,
      content: t.about.venueContent,
      icon: BuildingIcon,
      gradient: 'from-gray-600 to-gray-800',
    },
    {
      title: t.about.director,
      content: t.about.directorContent,
      icon: UserIcon,
      gradient: 'from-indigo-500 to-indigo-700',
    },
    {
      title: t.about.criteria,
      content: t.about.criteriaContent,
      icon: ClipboardIcon,
      gradient: 'from-green-500 to-green-700',
    },
    {
      title: t.about.application,
      content: t.about.applicationContent,
      icon: DocumentIcon,
      gradient: 'from-orange-500 to-orange-700',
    },
    {
      title: t.about.edition2025,
      content: t.about.edition2025Content,
      icon: CelebrationIcon,
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{t.about.title}</h1>
            <p className="text-xl md:text-2xl text-white/90">
              {t.about.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-16">
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-purple-100"
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 bg-gradient-to-br ${section.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        {section.title}
                      </h2>
                      <p className="text-lg text-gray-700 leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Importance Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {t.about.importance}
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              {t.about.importanceContent}
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
