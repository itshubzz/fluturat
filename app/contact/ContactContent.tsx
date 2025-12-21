'use client';

import { motion } from 'framer-motion';
import { PhoneIcon } from '@/components/ModernIcons';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ContactContent() {
  const { t } = useLanguage();
  const phoneNumber = '+389 70 643 245';
  const phoneLink = 'tel:+38970643245';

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
                <h1 className="text-5xl md:text-6xl font-bold mb-6">{t.contact.title}</h1>
                <p className="text-xl md:text-2xl text-white/90">
                  {t.contact.subtitle}
                </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-12 md:p-16 shadow-xl text-center"
            >
              <div className="mb-12">
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <PhoneIcon className="w-10 h-10 text-white" />
                  </div>
                </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                      {t.contact.phoneNumber}
                    </h2>
                    <a
                      href={phoneLink}
                      className="inline-block text-3xl md:text-4xl font-bold text-purple-500 hover:text-pink-500 transition-colors duration-300 mb-4 hover:scale-105 transform transition-transform"
                    >
                      {phoneNumber}
                    </a>
                    <p className="text-lg text-gray-600 mt-6">
                      {t.contact.clickToCall}
                    </p>
              </div>

              <div className="border-t border-purple-200 pt-12 mt-12">
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {t.contact.additionalInfo}
                    </p>
              </div>
            </motion.div>

            {/* Map Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 rounded-2xl overflow-hidden shadow-xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.123456789!2d21.7136!3d42.1322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDA3JzU2LjAiTiAyMcKwNDInNDkuMCJF!5e0!3m2!1sen!2smk!4v1234567890123!5m2!1sen!2smk"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title={t.contact.location}
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

