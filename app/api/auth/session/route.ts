import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

// Store tokens from OAuth callback
export async function POST(request: NextRequest) {
  try {
    const { accessToken, refreshToken } = await request.json();

    if (!accessToken) {
      return NextResponse.json({ error: "No token provided" }, { status: 400 });
    }

    const expiresIn = 60 * 60 * 24 * 7; // 7 days

    const cookieStore = await cookies();
    cookieStore.set("accessToken", accessToken, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    });

    if (refreshToken) {
      cookieStore.set("refreshToken", refreshToken, {
        maxAge: 60 * 60 * 24 * 30, // 30 days
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        sameSite: "lax",
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Session creation error:", error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}

// Clear session on sign out
export async function DELETE() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Session deletion error:", error);
    return NextResponse.json(
      { error: "Failed to clear session" },
      { status: 500 }
    );
  }
}

// Get current session
export async function GET() {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");

    if (!accessToken?.value) {
      return NextResponse.json({ user: null });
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
      return NextResponse.json({ user: null });
    }

    const data = await response.json();

    if (data.success && data.data?.user) {
      return NextResponse.json({
        user: {
          id: data.data.user._id || data.data.user.id,
          email: data.data.user.email,
          name: data.data.user.name,
          avatar: data.data.user.avatar,
          tier: data.data.user.tier,
        },
      });
    }

    return NextResponse.json({ user: null });
  } catch (error) {
    console.error("Session verification error:", error);
    return NextResponse.json({ user: null });
  }
}
