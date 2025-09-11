/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: [],
  },
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
  },
  async rewrites() {
    return [
      {
        source: '/api/speech/:path*',
        destination: process.env.SPEECH_API_URL 
          ? `${process.env.SPEECH_API_URL}/:path*`
          : '/api/not-found', // BFF fallback
      },
      {
        source: '/api/srs/:path*',
        destination: process.env.SRS_API_URL 
          ? `${process.env.SRS_API_URL}/:path*`
          : '/api/not-found', // BFF fallback
      },
    ];
  },
  webpack: (config, { isServer }) => {
    // Handle audio files
    config.module.rules.push({
      test: /\.(mp3|ogg|wav)$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/audio/',
          outputPath: 'static/audio/',
        },
      },
    });

    return config;
  },
};

module.exports = nextConfig;