import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // 최상위 틀이 여러 개라 없는 주소용 404는 app/global-not-found.tsx가 맡습니다.
  experimental: { globalNotFound: true },
};

export default nextConfig;
