import { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Kontakti - Festivali Fluturat | Kumanovë',
  description: 'Kontaktoni organizatorët e Festivalit Fluturat për informacion shtesë',
  keywords: 'Fluturat, kontakti, telefon, Kumanovë',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-20">
      <ContactContent />
    </main>
  );
}

