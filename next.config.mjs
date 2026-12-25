/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/projects/i2c-assessment",
        destination: "/projects/i2c-studio",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
