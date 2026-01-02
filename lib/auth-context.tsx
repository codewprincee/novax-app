"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { api } from "./api";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  tier: string;
  timezone?: string;
  inviteVerified?: boolean;
  connectedAccounts?: {
    twitter?: boolean;
    linkedin?: boolean;
  };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => void;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const response = await api.getMe();
      if (response.success && response.data) {
        const data = response.data as { user?: User };
        setUser(data.user || null);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Failed to refresh user:", error);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        // First, try to sync tokens from server session if localStorage is empty
        const hasLocalTokens = typeof window !== 'undefined' && localStorage.getItem('accessToken');

        if (!hasLocalTokens) {
          // Try to get tokens from server session (cookies)
          try {
            const sessionResponse = await fetch('/api/auth/session/tokens');
            if (sessionResponse.ok) {
              const sessionData = await sessionResponse.json();
              if (sessionData.accessToken) {
                api.setTokens(sessionData.accessToken, sessionData.refreshToken || '');
              }
            }
          } catch (e) {
            // Session tokens not available, continue without them
          }
        }

        const response = await api.getMe();
        if (response.success && response.data) {
          const data = response.data as { user?: User };
          setUser(data.user || null);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signInWithGoogle = () => {
    // Redirect to backend Google OAuth
    window.location.href = api.getGoogleAuthUrl();
  };

  const signOut = async () => {
    try {
      // Call backend logout
      await api.logout();

      // Clear server-side session cookies
      await fetch('/api/auth/session', { method: 'DELETE' });

      setUser(null);

      // Redirect to login
      window.location.href = '/login';
    } catch (error) {
      console.error("Sign out error:", error);
      // Clear tokens anyway
      api.clearTokens();

      // Try to clear cookies even if backend failed
      try {
        await fetch('/api/auth/session', { method: 'DELETE' });
      } catch {}

      setUser(null);
      window.location.href = '/login';
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
