import { Metadata } from 'next';
import AboutContent from './AboutContent';

export const metadata: Metadata = {
  title: 'Rreth Nesh - Festivali Fluturat | Kumanovë',
  description: 'Mësoni më shumë për historinë, qëllimin dhe rëndësinë kulturore të Festivalit Fluturat në Kumanovë',
  keywords: 'Fluturat, festival, historik, Kumanovë, Ilir Latifi, kulturë, muzikë',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      <AboutContent />
    </main>
  );
}

