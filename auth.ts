import NextAuth from "next-auth";
import TwitterProvider from "next-auth/providers/twitter";
import LinkedInProvider from "next-auth/providers/linkedin";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

// Build providers array - Twitter/LinkedIn for connecting social accounts
const providers: any[] = [];

// Twitter - For connecting account (posting)
if (process.env.AUTH_TWITTER_ID && process.env.AUTH_TWITTER_SECRET) {
  providers.push(
    TwitterProvider({
      clientId: process.env.AUTH_TWITTER_ID,
      clientSecret: process.env.AUTH_TWITTER_SECRET,
      authorization: {
        url: "https://twitter.com/i/oauth2/authorize",
        params: {
          scope: "users.read tweet.read tweet.write offline.access",
        },
      },
    })
  );
}

// LinkedIn - For connecting account (posting)
if (process.env.AUTH_LINKEDIN_ID && process.env.AUTH_LINKEDIN_SECRET &&
  process.env.AUTH_LINKEDIN_ID !== "your_linkedin_client_id") {
  providers.push(
    LinkedInProvider({
      clientId: process.env.AUTH_LINKEDIN_ID,
      clientSecret: process.env.AUTH_LINKEDIN_SECRET,
      authorization: {
        params: {
          scope: "openid profile email w_member_social",
        },
      },
    })
  );
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers,
  trustHost: true,
  debug: process.env.NODE_ENV === "development",
  pages: {
    error: "/auth/error",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!account) return false;

      console.log("=== Sign In Callback ===");
      console.log("Provider:", account.provider);
      console.log("User Name:", user.name);
      console.log("Access Token:", account.access_token ? "Present" : "Missing");
      console.log("Refresh Token:", account.refresh_token ? "Present" : "Missing");

      // For Twitter/LinkedIn - send to backend API to save
      if (account.provider === "twitter" || account.provider === "linkedin") {
        try {
          // Get JWT token from cookie/localStorage - this will be sent via headers
          // The backend will handle linking this to the user
          const response = await fetch(`${API_BASE_URL}/accounts/connect/callback`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              provider: account.provider,
              providerAccountId: account.providerAccountId,
              accessToken: account.access_token,
              refreshToken: account.refresh_token || null,
              tokenType: account.token_type || "bearer",
              expiresAt: account.expires_at || null,
              scope: account.scope || null,
              userName: user.name,
              userImage: user.image,
            }),
          });

          if (!response.ok) {
            console.error(`Failed to save ${account.provider} account to backend`);
          } else {
            console.log(`✅ ${account.provider} account saved to backend`);
          }
        } catch (error) {
          console.error(`Error saving ${account.provider}:`, error);
        }
        return true;
      }

      return true;
    },
    async jwt({ token, account, user }) {
      if (account && user) {
        token.provider = account.provider;
        token.providerAccountId = account.providerAccountId;
        token.userId = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).userId = token.userId;
        (session.user as any).provider = token.provider;
      }
      return session;
    }
  },
  secret: process.env.AUTH_SECRET,
});
