import withSvgr from "next-svgr";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
};

export default withSvgr(nextConfig);
