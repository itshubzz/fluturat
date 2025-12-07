import { Metadata } from 'next';
import { getGalleryImages } from '@/lib/getImages';
import GalleryContent from './GalleryContent';

export const metadata: Metadata = {
  title: 'Galeria - Festivali Fluturat | Kumanovë',
  description: 'Shikoni fotot dhe momentet e bukura nga Festivali Fluturat në Kumanovë',
  keywords: 'Fluturat, galeria, fotot, festival, Kumanovë',
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <main className="min-h-screen pt-20">
      <GalleryContent images={images} />
    </main>
  );
}

