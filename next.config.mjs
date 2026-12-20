/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath: "/Awarabook",
  assetPrefix: "/Awarabook/",
};

export default nextConfig;