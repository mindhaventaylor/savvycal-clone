/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'static.vecteezy.com',
      'thumbs.dreamstime.com',
      'cbx-prod.b-cdn.net',
      'images.stockcake.com',
      'cdn-dynmedia-1.microsoft.com',
      'cdn.prod.website-files.com',
      'blog.virtosoftware.com',
      'demo.mobiscroll.com',
      'i.pinimg.com',
      'manual-qlpro.navori.com',
      'www.displaynote.com',
      'www.thesq.com'
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ['@supabase/supabase-js']
  }
};

module.exports = nextConfig;
