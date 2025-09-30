// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // async redirects() {
//   //   return [
//   //     {
//   //       source: "/",
//   //       destination: "/",
//   //       permanent: true,
//   //     },
//   //   ];
//   // },
//   /* config options here */
// };

// export default nextConfig;
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   output: 'export',
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   images: { unoptimized: true },
// };

// module.exports = nextConfig;

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   images: {
//     unoptimized: true, // disable next/image optimization if you want
//   },
//   experimental: {
//     serverComponentsExternalPackages: ["mongoose", "mongodb"],
//   },
// };

// module.exports = nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  images: { unoptimized: true },
  experimental: {
    serverExternalPackages: ["mongoose", "mongodb"], // ✅ fixed experimental key
  },
};

module.exports = nextConfig;

