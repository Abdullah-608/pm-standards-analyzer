import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PM Standards - Project Management Standards Comparison',
    short_name: 'PM Standards',
    description: 'Compare and analyze global project management standards including PMBOK 7, PRINCE2, and ISO standards.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f3f0',
    theme_color: '#6b5d52',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
