import { NextResponse } from "next/server";
import { cookies } from "next/headers";

// Return tokens from cookies so client can sync to localStorage
// This is needed when localStorage is cleared but cookies still have valid tokens
export async function GET() {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    const refreshToken = cookieStore.get("refreshToken");

    if (!accessToken?.value) {
      return NextResponse.json({ accessToken: null, refreshToken: null });
    }

    return NextResponse.json({
      accessToken: accessToken.value,
      refreshToken: refreshToken?.value || null,
    });
  } catch (error) {
    console.error("Token sync error:", error);
    return NextResponse.json({ accessToken: null, refreshToken: null });
  }
}
