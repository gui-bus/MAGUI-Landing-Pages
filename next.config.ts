import type { NextConfig } from "next";
import { vittaAssetVersion } from "./src/components/vitta/asset-version";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: true,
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
