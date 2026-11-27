import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links keep working: /october-27 and /from-heartbreak-to-the-one -> /free-live-event
  async redirects() {
    return [
      { source: "/october-27", destination: "/free-live-event", permanent: true },
      { source: "/from-heartbreak-to-the-one", destination: "/free-live-event", permanent: true },
    ];
  },
};

export default nextConfig;
