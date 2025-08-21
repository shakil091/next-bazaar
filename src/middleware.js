import NextAuth from "next-auth";
// পাথটি '../' দিয়ে শুরু হবে কারণ middleware.js src ফোল্ডারের ভেতরে
import { authConfig } from "../auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/dashboard/:path*"],
};
