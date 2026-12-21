import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  devIndicators: false,

  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
  },
};

export default withBundleAnalyzer(nextConfig);
