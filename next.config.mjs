/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Thumbnails use quality 50, the lightbox uses the default 75.
    qualities: [50, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
    ],
  },
};

export default nextConfig;
