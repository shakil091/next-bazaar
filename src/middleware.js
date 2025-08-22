// import NextAuth from "next-auth";
// import { authConfig } from "../auth.config";

// export default NextAuth(authConfig).auth;

export { default } from "next-auth/middleware"

export const config = {
  matcher: ["/dashboard/add-product"],
};
