'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <Image
              src="/logos/logo-vertical.png"
              alt="Fluturat Festival Logo"
              width={120}
              height={150}
              className="h-32 w-auto object-contain"
            />
          </div>

          {/* Links */}
          <nav className="flex flex-col items-center md:items-center space-y-3">
            <Link
              href="/"
              className="hover:text-pink-200 transition-colors font-medium"
            >
              {t.nav.home}
            </Link>
            <Link
              href="/about"
              className="hover:text-pink-200 transition-colors font-medium"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/gallery"
              className="hover:text-pink-200 transition-colors font-medium"
            >
              {t.nav.gallery}
            </Link>
            <Link
              href="/contact"
              className="hover:text-pink-200 transition-colors font-medium"
            >
              {t.nav.contact}
            </Link>
          </nav>

          {/* Info */}
          <div className="text-center md:text-right text-sm space-y-2">
            <p className="font-semibold">{t.footer.festivalName}</p>
            <p className="font-bold text-lg">Fluturat</p>
            <p className="text-purple-200">{t.footer.location}</p>
            <p className="text-purple-200 text-xs mt-4">
              © {new Date().getFullYear()} Festivali Fluturat. {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

