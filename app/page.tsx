import { Metadata } from 'next';
import { getPreviewImages } from '@/lib/getImages';
import Hero from '@/components/Hero';
import HomeContent from './HomeContent';

export const metadata: Metadata = {
  title: 'Fluturat - Festivali i Këngës për Fëmijë | Kumanovë',
  description: 'Festivali i Këngës për Fëmijë "Fluturat" - Një traditë e gjatë e muzikës dhe kulturës për fëmijë në Kumanovë',
  keywords: 'Fluturat, festival, fëmijë, këngë, Kumanovë, muzikë, kulturë',
  openGraph: {
    title: 'Fluturat - Festivali i Këngës për Fëmijë',
    description: 'Festivali vjetor i muzikës për fëmijë në Kumanovë',
    type: 'website',
  },
};

export default async function Home() {
  const previewImages = await getPreviewImages(6);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />
      <HomeContent previewImages={previewImages} />
    </main>
  );
}
