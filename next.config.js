/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Enable PWA support (will be configured with next-pwa)
  // PWA configuration will be added when implementing PWA
}

module.exports = nextConfig
