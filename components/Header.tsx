'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Check initial scroll position
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-purple-400/10'
            : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center z-50" onClick={() => setIsOpen(false)}>
              <Image
                src="/logos/logo-horizontal.png"
                alt="Fluturat Festival Logo"
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop: Language Switcher + Toggle Button */}
            <div className="flex items-center gap-3">
              {/* Language Switcher - Desktop Only */}
              <div className="hidden md:block">
                <LanguageSwitcher isMobile={false} />
              </div>

              {/* Modern Toggle Button - Works on ALL screen sizes */}
              <button
              className={`relative w-12 h-12 flex items-center justify-center focus:outline-none rounded-xl transition-all duration-300 z-50 ${
                isScrolled 
                  ? 'bg-white/90 hover:bg-white shadow-md' 
                  : 'bg-white/10 backdrop-blur-md hover:bg-white/20'
              }`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Hap menu"
              aria-expanded={isOpen}
            >
              <div className="relative w-6 h-5">
                {/* Hamburger icon color: purple-600 on non-home pages, conditional on home page */}
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 8, width: '100%' } : { rotate: 0, y: 0, width: '100%' }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={`absolute top-0 left-0 block h-0.5 rounded-full transition-all ${
                    isHomePage ? (isScrolled ? 'bg-purple-500' : 'bg-white') : 'bg-purple-500'
                  }`}
                />
                <motion.span
                  animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={`absolute top-1/2 left-0 block w-full h-0.5 -translate-y-1/2 rounded-full transition-all ${
                    isHomePage ? (isScrolled ? 'bg-purple-500' : 'bg-white') : 'bg-purple-500'
                  }`}
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -8, width: '100%' } : { rotate: 0, y: 0, width: '100%' }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={`absolute bottom-0 left-0 block h-0.5 rounded-full transition-all ${
                    isHomePage ? (isScrolled ? 'bg-purple-500' : 'bg-white') : 'bg-purple-500'
                  }`}
                />
              </div>
            </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Full-Screen Navigation Menu - Works on ALL screen sizes */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white/98 backdrop-blur-xl shadow-2xl z-50 overflow-y-auto"
            >
              <div className="h-20 flex items-center justify-between px-6 border-b border-gray-200">
                <Image
                  src="/logos/logo-horizontal.png"
                  alt="Fluturat Festival Logo"
                  width={160}
                  height={50}
                  className="h-10 w-auto object-contain"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Mbylle menu"
                >
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="px-6 py-8">
                <ul className="space-y-2">
                  {navLinks.map((link, index) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.3 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`group relative block px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                            isActive
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                              : 'text-gray-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-500'
                          }`}
                        >
                          <span className="relative z-10">{link.label}</span>
                          {isActive && (
                            <motion.div
                              layoutId="activeNav"
                              className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl"
                              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
                
                {/* Language Switcher - Mobile Only */}
                <div className="mt-6 pt-6 border-t border-gray-200 md:hidden">
                  <LanguageSwitcher isMobile={true} onLanguageChange={() => setIsOpen(false)} />
                </div>
              </nav>

              {/* Footer in Menu */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gray-50/50">
                <p className="text-sm text-gray-600 text-center">
                  {t.footer.festivalName}
                </p>
                <p className="text-xs text-gray-500 text-center mt-1">
                  © {new Date().getFullYear()} Fluturat Festival
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
