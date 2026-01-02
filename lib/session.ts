import { cookies } from "next/headers";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  tier: string;
  timezone?: string;
  inviteVerified?: boolean;
}

export interface Session {
  user: SessionUser | null;
  accessToken: string | null;
}

// Server-side function to get the current session
export async function getSession(): Promise<Session> {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");

    if (!accessToken?.value) {
      return { user: null, accessToken: null };
    }

    // Verify token with backend
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${accessToken.value}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return { user: null, accessToken: null };
    }

    const data = await response.json();

    if (data.success && data.data?.user) {
      return {
        user: {
          id: data.data.user._id || data.data.user.id,
          email: data.data.user.email,
          name: data.data.user.name,
          avatar: data.data.user.avatar,
          tier: data.data.user.tier,
          timezone: data.data.user.timezone,
          inviteVerified: data.data.user.inviteVerified,
        },
        accessToken: accessToken.value,
      };
    }

    return { user: null, accessToken: null };
  } catch (error) {
    console.error("Session verification error:", error);
    return { user: null, accessToken: null };
  }
}

// Function to clear session (can be called from API routes)
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");
}
