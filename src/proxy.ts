import { NextResponse, type NextRequest } from "next/server";
import { products } from "@/lib/products";

const productSlugs = new Set(products.map((product) => product.slug));

function isKnownSlug(segment: string) {
  try {
    return productSlugs.has(decodeURIComponent(segment));
  } catch {
    return false;
  }
}

/**
 * With Cache Components enabled, `dynamicParams = false` is unsupported and
 * unknown `/products/[slug]` values stream the not-found UI with HTTP 200.
 * Rewriting unknown slugs to a missing route lets Next.js render the same
 * not-found page with a real 404 status while keeping the browser URL intact.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = /^\/products\/([^/]+)\/?$/.exec(pathname);

  if (match && !isKnownSlug(match[1])) {
    const url = request.nextUrl.clone();
    url.pathname = "/_not-found";
    url.search = "";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/products/:path*",
};
