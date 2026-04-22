import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MediCare Pharmacy',
    short_name: 'MediCare',
    description: 'Order medicines online with quick delivery and trusted products.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f9fafb',
    theme_color: '#0284c7',
    orientation: 'portrait',
    icons: [
      {
        src: '/icons/icon-192.svg',
        sizes: '192x192',
        type: 'image/svg+xml',
      },
      {
        src: '/icons/icon-512.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
      },
    ],
  }
}
