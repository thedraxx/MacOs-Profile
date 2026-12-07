/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Sirve AVIF cuando el navegador lo soporta (más liviano que WebP), con WebP como alternativa.
    formats: ['image/avif', 'image/webp'],
  },
}

module.exports = nextConfig
