import type { Metadata } from 'next';
import { AuthProvider } from '@/components/AuthProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rays Gallery - Modern Art Gallery Portal',
  description: 'Discover contemporary art galleries, artists, and exhibitions from around the world.',
  keywords: ['gallery', 'art', 'exhibition', 'artists', 'modern art'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="bg-white text-gray-900 antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
