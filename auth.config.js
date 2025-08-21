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
      // Google দিয়ে সাইন ইন করলে ডেটাবেসে ইউজার চেক/তৈরি করার জন্য
      async profile(profile) {
        try {
          const client = await clientPromise;
          const db = client.db(process.env.DB_NAME);
          const usersCollection = db.collection("users");

          // ডেটাবেসে এই ইমেইলের ইউজার আছে কি না, তা খুঁজুন
          let user = await usersCollection.findOne({ email: profile.email });

          // যদি ইউজার না থাকে, তাহলে নতুন ইউজার তৈরি করুন
          if (!user) {
            const newUser = {
              name: profile.name,
              email: profile.email,
              createdAt: new Date(),
            };
            await usersCollection.insertOne(newUser);
            user = newUser;
          }

          // NextAuth session এর জন্য ইউজার অবজেক্ট রিটার্ন করুন
          return {
            id: user._id.toString(), // ID কে স্ট্রিং-এ রূপান্তর করা জরুরি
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

          // ডেটাবেস থেকে ইউজারকে ইমেইল দিয়ে খুঁজুন
          const user = await usersCollection.findOne({
            email: credentials.username,
          });

          // যদি ইউজার না পাওয়া যায় বা ইউজারের পাসওয়ার্ড সেভ করা না থাকে (যেমন গুগল লগইন)
          if (!user || !user.password) {
            return null;
          }

          // পাসওয়ার্ড মিলিয়ে দেখুন
          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (isPasswordCorrect) {
            // পাসওয়ার্ড সঠিক হলে ইউজার অবজেক্ট রিটার্ন করুন
            return {
              id: user._id.toString(),
              name: user.name,
              email: user.email,
            };
          }

          // পাসওয়ার্ড ভুল হলে null রিটার্ন করুন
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
  // Session এবং JWT এর জন্য callbacks যোগ করা জরুরি
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id; // টোকেনে ইউজার আইডি যোগ করুন
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id; // সেশনে ইউজার আইডি যোগ করুন
      }
      return session;
    },
  },
};
