/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/',
          destination: '/index.html',
        },
        {
          source: '/works',
          destination: '/works/enisiyaru-zhi-zuo-shi-li.html',
        },
        {
          source: '/works/',
          destination: '/works/enisiyaru-zhi-zuo-shi-li.html',
        },
      ],
    }
  },
}

export default nextConfig
