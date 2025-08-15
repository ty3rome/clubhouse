import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: ["/", "/auth(.*)", "/api/webhooks/stripe"],
});

export const config = {
  matcher: [
    "/((?!_next|.*\\.\\w+).*)",
  ],
};






