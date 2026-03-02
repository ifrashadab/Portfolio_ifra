/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // 👈 VERY IMPORTANT
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
