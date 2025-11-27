/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true }, // Required for GitHub Pages
  trailingSlash: true,           // cleaner URLs
};

module.exports = nextConfig;
