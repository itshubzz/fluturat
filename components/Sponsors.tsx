'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

interface Sponsor {
  name: string;
  imagePath?: string; // Will be added later: `/sponsors/${name.toLowerCase().replace(/\s+/g, '-')}.png`
}

const sponsors: Sponsor[] = [
  { name: 'Top-Auto Fer' },
  { name: 'M-Transport' },
  { name: 'Debi Turs' },
  { name: 'Boros' },
  { name: 'Komuna e Cairit' },
  { name: 'SE-Kom Lighting' },
  { name: 'Redon Pictures' },
  { name: 'Komuna e Kumanoves' },
  { name: 'Ambrella' },
  { name: 'Jaffa' },
  { name: 'Leb Architects' },
  { name: 'City Beton' },
  { name: 'Abedini Transport' },
];

function SponsorImage({ sponsor }: { sponsor: Sponsor }) {
  const [hasError, setHasError] = useState(false);
  const imagePath = sponsor.imagePath || `/sponsors/${sponsor.name.toLowerCase().replace(/\s+/g, '-')}.png`;

  return (
    <div className="flex flex-col items-center justify-center gap-3 w-full">
      {!hasError && (
        <Image
          src={imagePath}
          alt={sponsor.name}
          width={150}
          height={100}
          className="object-contain max-h-20 w-auto transition-all duration-300 group-hover:scale-105"
          onError={() => setHasError(true)}
          unoptimized={true}
        />
      )}
      <span className="text-sm font-semibold text-gray-700 text-center group-hover:text-purple-600 transition-colors">
        {sponsor.name}
      </span>
    </div>
  );
}

export default function Sponsors() {
  const { t } = useLanguage();
  
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.sponsors.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.sponsors.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center justify-center min-h-[140px] group relative"
            >
              <SponsorImage sponsor={sponsor} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 text-sm">
            {t.sponsors.becomeSponsor}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
