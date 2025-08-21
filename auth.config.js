import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcrypt";
import clientPromise from "@/lib/connect";

export const authConfig = {
  providers: [
    // Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      async profile(profile) {
        try {
          const client = await clientPromise;
          const db = client.db(process.env.DB_NAME);
          const usersCollection = db.collection("users");

          let user = await usersCollection.findOne({ email: profile.email });

          if (!user) {
            const newUser = {
              name: profile.name,
              email: profile.email,
              createdAt: new Date(),
            };
            await usersCollection.insertOne(newUser);
            user = newUser;
          }

          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            image: profile.picture,
          };
        } catch (error) {
          console.error("Google Profile Error:", error);
          return null;
        }
      },
    }),

    // Credentials Provider
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials.password) {
          return null;
        }

        try {
          const client = await clientPromise;
          const db = client.db(process.env.DB_NAME);
          const usersCollection = db.collection("users");

          const user = await usersCollection.findOne({
            email: credentials.username,
          });

          if (!user || !user.password) {
            return null;
          }

          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (isPasswordCorrect) {
            return {
              id: user._id.toString(),
              name: user.name,
              email: user.email,
            };
          }

          return null;
        } catch (error) {
          console.error("Authorize Error:", error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
      }
      return session;
    },
  },
};
