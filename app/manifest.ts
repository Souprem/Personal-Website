import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Joel Brook - Portfolio',
    short_name: 'Joel Brook',
    description: 'Computer Science student at Northeastern University. Software engineer specializing in full-stack development, cloud services, and building innovative applications.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d1b2a',
    theme_color: '#415a77',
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

