import type { Metadata } from 'next';

const BASE_URL = 'https://mdrakibhossen.com';

export function createSectionMetadata(title: string, description: string, path: string): Metadata {
  const canonicalUrl = `${BASE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Md Rakib Hossen`,
      description,
      url: canonicalUrl,
      type: 'website',
      locale: 'en_US',
      siteName: 'Md Rakib Hossen Portfolio',
      images: [
        {
          url: '/images/profile/profile.jpg',
          width: 1200,
          height: 630,
          alt: 'Md Rakib Hossen - Full Stack Developer',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Md Rakib Hossen`,
      description,
      images: ['/images/profile/profile.jpg'],
    },
  };
}
