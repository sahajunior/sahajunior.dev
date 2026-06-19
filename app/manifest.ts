import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Saha Junior Portfolio',
    short_name: "Junior's Portfolio",
    description:
      'Portfolio of Saha Junior, a MERN stack and React Native developer.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1a1714',
    theme_color: '#1a1714',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
    ],
  }
}
