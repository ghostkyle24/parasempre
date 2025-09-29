/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['res.cloudinary.com', 'i.imgur.com', 'via.placeholder.com', 'img.youtube.com', 'i.ytimg.com'],
  },
  
  // Otimizações para produção
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // Configurações para Vercel
  async headers() {
    return [
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
    ];
  },
  
  // Redirects para SEO
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ];
  },
}

module.exports = nextConfig
