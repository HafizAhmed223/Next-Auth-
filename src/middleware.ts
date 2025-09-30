import { auth } from "@/lib/auth";

// Wrap NextAuth’s `auth` so Next.js sees it as a default middleware export
export default auth;

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
