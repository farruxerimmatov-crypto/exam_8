import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "EduBot — Ta'lim Markazi Boshqaruvi",
  description: "Zamonaviy ta'lim markazi boshqaruv tizimi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
