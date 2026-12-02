/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All images are local files in /public/images. No remote patterns on purpose:
    // the site never hotlinks or calls Pixabay at runtime.
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
};

export default nextConfig;
