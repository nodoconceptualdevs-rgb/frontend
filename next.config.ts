/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimizar imágenes
  images: {
    formats: ["image/avif", "image/webp"],
    domains: [
      "localhost",
      "127.0.0.1",
      "res.cloudinary.com",
      "upcdn.io",
      "backend-190m.onrender.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upcdn.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.bytescale.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "backend-190m.onrender.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/**",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
