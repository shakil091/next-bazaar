import NextAuth from "next-auth";
// এখানে পাথটি অনেকগুলো '../' দিয়ে হবে
import { authConfig } from "../../../../../auth.config";

const handler = NextAuth(authConfig);

export { handler as GET, handler as POST };
