import { NextResponse, type NextRequest } from "next/server";
import { getRequestContext } from "@cloudflare/next-on-pages";

/**
 * スタッフ用管理画面（/admin）と管理用API（/api/admin）をベーシック認証で守る。
 * ユーザー名とパスワードは Cloudflare の環境変数 ADMIN_USER / ADMIN_PASSWORD（シークレット）。
 * どちらかが未設定なら、管理画面は常に開けない。
 */
export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };

function readEnv() {
  try {
    const env = getRequestContext().env as { ADMIN_USER?: string; ADMIN_PASSWORD?: string };
    return { user: env.ADMIN_USER, password: env.ADMIN_PASSWORD };
  } catch {
    return { user: process.env.ADMIN_USER, password: process.env.ADMIN_PASSWORD };
  }
}

function safeEqual(a: string, b: string) {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diff = ea.length ^ eb.length;
  for (let i = 0; i < Math.max(ea.length, eb.length); i++) diff |= (ea[i] ?? 0) ^ (eb[i] ?? 0);
  return diff === 0;
}

function unauthorized() {
  return new NextResponse("認証が必要です", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="resi-cola admin", charset="UTF-8"' },
  });
}

export function middleware(req: NextRequest) {
  const { user, password } = readEnv();
  if (!user || !password) return unauthorized();

  const header = req.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return unauthorized();

  let decoded = "";
  try {
    decoded = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)));
  } catch {
    return unauthorized();
  }
  const i = decoded.indexOf(":");
  if (i < 0) return unauthorized();
  if (!safeEqual(decoded.slice(0, i), user) || !safeEqual(decoded.slice(i + 1), password)) return unauthorized();

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
