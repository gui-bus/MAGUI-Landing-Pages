import type { NextConfig } from "next";
import { vittaAssetVersion } from "./src/components/vitta/asset-version";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    formats:
      process.env.NODE_ENV === "production"
        ? ["image/avif", "image/webp"]
        : ["image/webp"],
    minimumCacheTTL: 31536000,
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/images/vitta/**", search: `?v=${vittaAssetVersion}` },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value:
              "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/utils/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/projetos/lucas-martins",
        destination: "/projetos/caio-nunes",
        permanent: true,
      },
      {
        source: "/sections/:slug",
        destination: "/projetos/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
