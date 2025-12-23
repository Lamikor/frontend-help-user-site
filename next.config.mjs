/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'astral.ru',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'remoteofficetech.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ruweb.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.cisco.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ttrtechnology.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.truestarcomputers.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'contessasoft.co.zw',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'avispl.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.tecmint.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'makroit.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'avada.website',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'd1tlrxy0mfxnyo.cloudfront.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.kirilltigai.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'alexanderklebe.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
