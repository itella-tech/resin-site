import type { NextConfig } from "next";
import { setupDevPlatform } from "@cloudflare/next-on-pages/next-dev";

// next dev でも wrangler.toml の D1（ローカル）を使えるようにする
if (process.env.NODE_ENV === "development") {
  setupDevPlatform();
}

const nextConfig: NextConfig = {
  images: {
    domains: ['resi-cola.netlify.app', 'resi-cola.pages.dev', 'resi-cola.workers.dev'],
    unoptimized: true, // 画像最適化を無効化して、静的なHTMLを生成
  },
  // Cloudflare Workersでの実行に対応
  experimental: {
    optimizePackageImports: ['@radix-ui/react-icons', 'lucide-react'],
  },
  // Cloudflare Workersでの実行に必要な設定
  webpack: (config) => {
    config.externals = [...(config.externals || []), 'bufferutil', 'utf-8-validate'];
    return config;
  },
  async redirects() {
    return [{ source: '/lp/normal', destination: '/', permanent: true }];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' https://ojiiresin.com https://*.ojiiresin.com https://resi-cola.pages.dev https://localhost:* http://localhost:*"
          }
        ]
      }
    ];
  }
};

export default nextConfig;
