/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    '@borderless/ui',
    '@borderless/auth',
    '@borderless/stripe',
    '@borderless/config',
    '@borderless/db',
  ],
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  images: {
    remotePatterns: [
      { hostname: 'avatars.githubusercontent.com' },
      { hostname: 'lh3.googleusercontent.com' },
      { hostname: 'images.unsplash.com' },
      { hostname: '*.stripe.com' },
    ],
  },
};

export default nextConfig;
