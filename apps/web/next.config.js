/** @type {import('next').NextConfig} */

// Site entièrement statique : `next build` écrit le site dans out/, prêt pour GitHub Pages
// (ou n'importe quel hébergeur de fichiers). Sur GitHub Pages, le site vit sous /Chinese-Project :
// la mise en ligne passe ce préfixe dans NEXT_PUBLIC_BASE_PATH. Avec un nom de domaine à soi, il reste vide.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
};

module.exports = nextConfig;
