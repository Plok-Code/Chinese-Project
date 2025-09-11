/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
  },
  webpack: (config) => {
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