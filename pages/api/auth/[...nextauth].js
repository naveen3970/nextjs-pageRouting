import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
export const authOptions = {
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (credentials.email === "user@example.com" && credentials.password === "password") {
          return { id: "1", name: "User", email: "user@example.com" };
        }
        return null;
      }
    })
  ],
  pages: { signIn: "/login" }, 
};

export default NextAuth(authOptions);
