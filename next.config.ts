import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    // Lets modules import shared partials as `@use "styles/mixins"`.
    loadPaths: [path.join(process.cwd())],
  },
};

export default nextConfig;
