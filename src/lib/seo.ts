import { Metadata } from 'next';

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  image?: string;
  url: string;
  type?: 'website' | 'article' | 'profile';
}

export function generateMetadata(seo: SEOMetadata): Metadata {
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.url,
      type: seo.type || 'website',
      images: seo.image ? [{ url: seo.image, width: 1200, height: 630 }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: seo.image ? [seo.image] : [],
    },
    canonical: seo.url,
  };
}

export function generateGallerySEO(
  gallery: { name: string; description?: string; id: string },
  baseUrl: string
): SEOMetadata {
  return {
    title: `${gallery.name} | Rays Gallery`,
    description: gallery.description || `Visit ${gallery.name} gallery`,
    keywords: ['gallery', 'art', 'exhibition', gallery.name.toLowerCase()],
    url: `${baseUrl}/gallery/${gallery.id}`,
    type: 'website',
  };
}

export function generateArtworkSEO(
  artwork: { title: string; description?: string; id: string; image_url?: string },
  baseUrl: string
): SEOMetadata {
  return {
    title: `${artwork.title} | Rays Gallery`,
    description: artwork.description || `View ${artwork.title} artwork`,
    keywords: ['art', 'artwork', artwork.title.toLowerCase()],
    image: artwork.image_url,
    url: `${baseUrl}/artwork/${artwork.id}`,
    type: 'article',
  };
}

export function generateArtistSEO(
  artist: { full_name: string; bio?: string; id: string },
  baseUrl: string
): SEOMetadata {
  return {
    title: `${artist.full_name} | Rays Gallery`,
    description: artist.bio || `Meet ${artist.full_name}, artist`,
    keywords: ['artist', 'profile', artist.full_name.toLowerCase()],
    url: `${baseUrl}/artist/${artist.id}`,
    type: 'profile',
  };
}

// Sitemap generation
export async function generateSitemap(
  galleries: Array<{ id: string; updated_at: string }>,
  artworks: Array<{ id: string; updated_at: string }>,
  artists: Array<{ id: string; updated_at: string }>
): Promise<string> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://rays-gallery.com';
  const pages = [
    { url: baseUrl, lastmod: new Date().toISOString(), changefreq: 'weekly', priority: 1.0 },
    ...galleries.map(g => ({
      url: `${baseUrl}/gallery/${g.id}`,
      lastmod: g.updated_at,
      changefreq: 'weekly' as const,
      priority: 0.8,
    })),
    ...artworks.map(a => ({
      url: `${baseUrl}/artwork/${a.id}`,
      lastmod: a.updated_at,
      changefreq: 'monthly' as const,
      priority: 0.6,
    })),
    ...artists.map(a => ({
      url: `${baseUrl}/artist/${a.id}`,
      lastmod: a.updated_at,
      changefreq: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `
  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('')}
</urlset>`;

  return sitemap;
}
