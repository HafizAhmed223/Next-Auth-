import NextAuth, { CredentialsSignin } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import AppleProvider from "next-auth/providers/apple";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import User from "@/models/userModel";
import connectDB  from "@/lib/mongodb";

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    // ✅ Google
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // ✅ Apple
    AppleProvider({
      clientId: process.env.APPLE_ID!,
      clientSecret: process.env.APPLE_SECRET!,
    }),

    // ✅ Credentials
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;

        if (!email || !password) {
          throw new CredentialsSignin("Email and password are required");
        }

        await connectDB();
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
          throw new CredentialsSignin("User not found");
        }
        if (!user.password) {
          throw new CredentialsSignin("No password set for this account");
        }

        const isMatch = await compare(password, user.password);
        if (!isMatch) {
          throw new CredentialsSignin("Invalid password");
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name || `${user.firstname} ${user.lastname}`,
          image: user.image,
          firstname: user.firstname,
          lastname: user.lastname,
          username: user.username,
          phone: user.phone,
          role: user.role,
        };
      },
    }),
  ],

  pages: {
    signIn: "/auth/signin",
  },

  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google" || account?.provider === "apple") {
        try {
          await connectDB();
          const existingUser = await User.findOne({ email: user.email });

          if (!existingUser && profile) {
            await User.create({
              firstname: profile.given_name || user.name?.split(" ")[0] || "New",
              lastname: profile.family_name || user.name?.split(" ").slice(1).join(" ") || "User",
              username: user.email?.split("@")[0] || `user_${Date.now()}`,
              email: user.email,
              phone: "N/A", // default identifier
              day: "01",
              month: "01",
              year: "1970",
              provider: account.provider,
              providerId: account.providerAccountId,
              image: user.image,
              emailVerified: new Date(),
            });
          }

        } catch (error) {
          console.error("Social SignIn error:", error);
          return false;
        }
      }
      return true;
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub as string;
        session.user.firstname = token.firstname;
        session.user.lastname = token.lastname;
        session.user.username = token.username;
        session.user.phone = token.phone;
        session.user.role = token.role;
      }
      return session;
    },

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id ?? "";
        token.firstname = user.firstname;
        token.lastname = user.lastname;
        token.username = user.username;
        token.phone = user.phone;
        token.role = user.role;
      }
      return token;
    },
  },
});
