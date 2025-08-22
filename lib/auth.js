import { getServerSession } from "next-auth"

export const authOptions = {
  providers: [
    // This will be populated by the NextAuth configuration
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}/products`
      else if (new URL(url).origin === baseUrl) return url
      return `${baseUrl}/products`
    },
  },
  session: {
    strategy: "jwt",
  },
}

export async function getAuthSession() {
  return await getServerSession(authOptions)
}

export function requireAuth(session) {
  if (!session) {
    throw new Error("Authentication required")
  }
  return session
}
