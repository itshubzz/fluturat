# Fluturat - Children's Song Festival Website

A modern, elegant, and premium website for the "Fluturat" Children's Song Festival in Kumanovo, North Macedonia. Built with Next.js, TypeScript, and TailwindCSS, featuring full trilingual support (Albanian, Macedonian, English).

## 🎯 Project Overview

The Fluturat Festival is an annual cultural event for children aged 5-14, established in 2008 with the first festival in 2009. This website serves as an informational platform showcasing the festival's history, mission, gallery, and contact information.

## ✨ Features

### 🌍 Trilingual Support
- **Albanian (sq)** - Default language
- **Macedonian (mk)** - Full translation
- **English (en)** - Complete localization
- Language preference saved in localStorage
- Language switcher with dropdown (desktop) or in-menu (mobile)

### 📱 Responsive Design
- Fully responsive across all devices
- Mobile-first approach
- Elegant desktop layout
- Touch-friendly mobile navigation

### 🎨 Premium UI/UX
- Luxury, elegant design aesthetic
- Smooth animations with Framer Motion
- Modern gradient effects (purple, pink, blue)
- Glassmorphism effects
- Soft shadows and rounded corners
- Hero video background with overlay

### 🖼️ Gallery Features
- Dynamic image loading from `/public/gallery/`
- Modern slider/carousel on gallery page
- Lightbox modal for full-screen viewing
- Gallery preview on homepage (first 6 images)
- Automatic image detection (numbered files: 1.jpg, 2.jpg, etc.)

### 📄 Pages
1. **Home Page** - Hero video, festival highlights, about section, gallery preview
2. **About Page** - Festival history, mission, structure, director info, and more
3. **Gallery Page** - Photo slider with modal view of all images
4. **Contact Page** - Phone number with click-to-call, location map

### 🎭 Additional Features
- Sticky header with scroll-based styling
- Modern toggle menu (hamburger) on all screen sizes
- Sponsors section with placeholder for sponsor logos
- SEO optimized with metadata per page
- Image optimization with Next.js Image component
- Video autoplay background (muted, looped)

## 🛠️ Technologies Used

- **Framework:** Next.js 16.0.7 (App Router)
- **Language:** TypeScript 5
- **Styling:** TailwindCSS 4
- **Animations:** Framer Motion 12.23.25
- **React:** 19.2.0

## 📁 Project Structure

```
fluturat/
├── app/
│   ├── about/
│   │   ├── AboutContent.tsx    # About page content
│   │   └── page.tsx            # About page route
│   ├── contact/
│   │   ├── ContactContent.tsx  # Contact page content
│   │   └── page.tsx            # Contact page route
│   ├── gallery/
│   │   ├── GalleryContent.tsx  # Gallery page content
│   │   └── page.tsx            # Gallery page route
│   ├── api/
│   │   └── gallery/
│   │       └── route.ts        # API route for gallery images
│   ├── HomeContent.tsx         # Home page content sections
│   ├── layout.tsx              # Root layout with Header/Footer
│   ├── page.tsx                # Home page route
│   └── globals.css             # Global styles
├── components/
│   ├── Footer.tsx              # Site footer
│   ├── GalleryGrid.tsx         # Gallery grid component
│   ├── GallerySlider.tsx       # Gallery slider/carousel
│   ├── Header.tsx              # Navigation header
│   ├── Hero.tsx                # Hero section with video
│   ├── LanguageSwitcher.tsx    # Language selector dropdown
│   ├── ModernIcons.tsx         # SVG icon components
│   └── Sponsors.tsx            # Sponsors section
├── contexts/
│   └── LanguageContext.tsx     # Language context provider
├── lib/
│   ├── getImages.ts            # Utility to fetch gallery images
│   └── i18n.ts                 # Translation definitions
├── public/
│   ├── gallery/                # Gallery images (1.jpg, 2.jpg, ...)
│   ├── logos/                  # Festival logos
│   │   ├── logo-horizontal.png
│   │   └── logo-vertical.png
│   └── video/
│       └── fluturatvideo.mp4   # Hero background video
└── next.config.ts              # Next.js configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fluturat
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Add media assets** (if not already present)
   - Place gallery images in `public/gallery/` as numbered files (1.jpg, 2.jpg, etc.)
   - Add hero video: `public/video/fluturatvideo.mp4`
   - Add logos: `public/logos/logo-horizontal.png` and `logo-vertical.png`

4. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Adding Gallery Images
Simply add numbered image files to `public/gallery/`:
- Supported formats: `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`
- Naming convention: `1.jpg`, `2.jpg`, `3.jpg`, etc.
- Images are automatically detected and displayed in order

### Adding Sponsor Logos
1. Add sponsor logo images to `public/sponsors/`
2. Name files based on sponsor name (kebab-case): `top-auto-fer.png`
3. The component will automatically attempt to load logos
4. If logo not found, sponsor name is displayed as text

### Modifying Translations
Edit `lib/i18n.ts` to update translations for any language. The translation object includes:
- Navigation items
- Common UI text
- Hero section
- Home page content
- About page sections
- Gallery text
- Contact information
- Footer content
- Sponsors section

### Styling
- Global styles: `app/globals.css`
- TailwindCSS configuration: Configured via `tailwind.config.js` or inline
- Color scheme: Purple (#9333ea), Pink (#ec4899), Blue (#3b82f6)

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Push your code to GitHub/GitLab/Bitbucket
2. Import project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and configure settings
4. Deploy!

### Environment Variables
Currently, no environment variables are required. All configuration is in code.

## 📝 Important Notes

- **Video Format:** Hero video should be in MP4 format for best browser compatibility
- **Image Optimization:** Next.js automatically optimizes images. Ensure images are appropriately sized before adding to `/public/gallery/`
- **Language Detection:** Default language is Albanian (sq). Users can switch languages via the language switcher
- **Responsive Breakpoints:** Uses TailwindCSS default breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

## 🎯 Key Features Explained

### Language Switcher
- **Desktop:** Displayed next to hamburger menu button, shows current language code (sq/mk/en) with dropdown
- **Mobile:** Included inside the toggle menu
- Language preference persists across sessions via localStorage

### Header Behavior
- **Home Page:** Transparent header, shows background on scroll
- **Other Pages:** Transparent at top, white background when scrolled
- Hamburger icon color adapts based on page and scroll position

### Gallery System
- Dynamically loads images from `/public/gallery/` directory
- Supports numbered images (1.jpg, 2.jpg, etc.)
- Automatically sorts numerically
- Gallery slider with auto-advance (5 seconds)
- Modal view with keyboard navigation (arrow keys, escape)

## 📞 Contact Information

Festival Contact: +389 70 643 245  
Location: Shtëpia e Kulturës – Kumanovë, North Macedonia  
Director: Ilir Latifi

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

- Festival organizers and participants
- All sponsors supporting the festival
- The children who make this festival possible

---

**Built with ❤️ for the Fluturat Children's Song Festival**
