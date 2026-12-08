import { site } from '@/config/site';

export default function manifest() {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: site.themeColor,
    theme_color: site.themeColor,
    icons: [
      { src: '/brand/zorba-icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/zorba-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
