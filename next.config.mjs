const staticExport = process.env.STATIC_EXPORT === "true";
const pagesBasePath = process.env.PAGES_BASE_PATH || undefined;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: staticExport ? "export" : undefined,
  basePath: staticExport ? pagesBasePath : undefined,
  trailingSlash: staticExport,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: staticExport,
  },
  ...(staticExport
    ? {}
    : {
        async redirects() {
          return [
            {
              source: "/projects/i2c-assessment",
              destination: "/projects/i2c-studio",
              permanent: true,
            },
          ];
        },
      }),
};

export default nextConfig;
