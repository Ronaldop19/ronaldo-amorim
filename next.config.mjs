/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  allowedDevOrigins: process.env.DEV_ORIGIN ? [process.env.DEV_ORIGIN.trim()] : [],
};

export default nextConfig;
