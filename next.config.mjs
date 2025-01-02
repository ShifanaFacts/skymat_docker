const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'skymat.cloud',
      },
      {
        protocol: 'https',
        hostname: 'img.freepik.com',
      },
    ],
  }
};

export default nextConfig;
