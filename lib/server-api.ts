import { cookies } from "next/headers";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

async function getAuthHeaders(): Promise<Record<string, string>> {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (accessToken?.value) {
        headers['Authorization'] = `Bearer ${accessToken.value}`;
    }

    return headers;
}

export async function serverFetch<T>(endpoint: string): Promise<T | null> {
    try {
        const headers = await getAuthHeaders();
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers,
            cache: 'no-store',
        });

        if (!response.ok) {
            console.error(`API error for ${endpoint}:`, response.status);
            return null;
        }

        const data = await response.json();
        return data.success ? data.data : null;
    } catch (error) {
        console.error(`Failed to fetch ${endpoint}:`, error);
        return null;
    }
}

// Post-related server fetches
export async function getServerPostCounts() {
    return serverFetch<{
        drafts: number;
        scheduled: number;
        published: number;
        failed: number;
    }>('/posts/counts') || { drafts: 0, scheduled: 0, published: 0, failed: 0 };
}

export async function getServerUpcomingPosts(limit: number = 3) {
    return serverFetch<any[]>(`/posts?status=scheduled&limit=${limit}`) || [];
}

export async function getServerFailedPosts(limit: number = 5) {
    return serverFetch<any[]>(`/posts?status=failed&limit=${limit}`) || [];
}

export async function getServerTodayPostsCount() {
    const today = new Date().toISOString().split('T')[0];
    const result = await serverFetch<{ count: number }>(`/posts/count?date=${today}`);
    return result?.count || 0;
}

export async function getServerWeekPostsCount() {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    const result = await serverFetch<{ count: number }>(`/posts/count?startDate=${startOfWeek.toISOString()}`);
    return result?.count || 0;
}

export async function getServerMonthlyPostCount() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const result = await serverFetch<{ count: number }>(`/posts/count?startDate=${startOfMonth.toISOString()}`);
    return result?.count || 0;
}

// Analytics
export async function getServerCurrentStreak() {
    const result = await serverFetch<{ streak: number }>('/analytics/streak');
    return result?.streak || 0;
}

export async function getServerCachedAnalytics() {
    return serverFetch<{
        lastSynced: string;
        followers: number;
        tweets: number;
    }>('/analytics/cached');
}

// Queue
export async function getServerQueueSettings() {
    return serverFetch<{
        enabled: boolean;
        timezone: string;
        slots: any[];
    }>('/queue/settings');
}

export async function getServerQueuedPosts() {
    return serverFetch<any[]>('/posts?status=scheduled') || [];
}

// Templates
export async function getServerTemplates() {
    return serverFetch<any[]>('/templates') || [];
}

// Twitter Analytics
export async function getServerTwitterAnalytics() {
    return serverFetch<any>('/analytics/twitter') || { connected: false };
}

export async function getServerPostAnalytics() {
    return serverFetch<{
        totalPosts: number;
        byStatus: Record<string, number>;
        byPlatform: Record<string, number>;
        weeklyData: any[];
    }>('/analytics/posts') || { totalPosts: 0, byStatus: {}, byPlatform: {}, weeklyData: [] };
}

export async function getServerPostingActivity() {
    return serverFetch<any[]>('/analytics/activity') || [];
}

export async function getServerBestPostingTimes() {
    return serverFetch<{
        heatmapData: any[];
        bestTimes: any[];
        totalPosts: number;
    }>('/analytics/best-times') || { heatmapData: [], bestTimes: [], totalPosts: 0 };
}

// Scheduled posts for calendar
export async function getServerScheduledPosts() {
    return serverFetch<any[]>('/posts?status=scheduled,published') || [];
}

// All posts (for schedule page)
export async function getServerAllPosts(limit: number = 50) {
    return serverFetch<any[]>(`/posts?limit=${limit}`) || [];
}

// Connected account profiles
export async function getServerAccountProfiles() {
    return serverFetch<{
        hasTwitter: boolean;
        hasLinkedIn: boolean;
        twitterProfile: { name?: string; username?: string; image?: string } | null;
        linkedinProfile: { name?: string; username?: string; image?: string } | null;
    }>('/accounts/profiles') || {
        hasTwitter: false,
        hasLinkedIn: false,
        twitterProfile: null,
        linkedinProfile: null
    };
}

// User/Auth
export async function getServerCurrentUser() {
    const response = await serverFetch<{
        user: {
            id: string;
            email: string;
            name: string;
            avatar?: string;
            tier: string;
            connectedAccounts?: {
                twitter?: boolean;
                linkedin?: boolean;
            };
        };
    }>('/auth/me');
    return response?.user || null;
}

export async function getServerConnectedAccounts() {
    try {
        // Try /accounts/profiles endpoint first - returns hasTwitter, hasLinkedIn directly
        const profiles = await serverFetch<{
            hasTwitter: boolean;
            hasLinkedIn: boolean;
        }>('/accounts/profiles');

        if (profiles) {
            return {
                twitter: profiles.hasTwitter || false,
                linkedin: profiles.hasLinkedIn || false,
            };
        }

        // Fallback: Try /accounts endpoint - returns array directly
        const accounts = await serverFetch<{ provider: string }[]>('/accounts');
        if (accounts && Array.isArray(accounts)) {
            const providers = accounts.map(a => a.provider);
            return {
                twitter: providers.includes('twitter'),
                linkedin: providers.includes('linkedin'),
            };
        }

        // Last fallback to user.connectedAccounts
        const user = await getServerCurrentUser();
        return {
            twitter: user?.connectedAccounts?.twitter || false,
            linkedin: user?.connectedAccounts?.linkedin || false,
        };
    } catch (error) {
        console.error("Failed to get connected accounts:", error);
        return { twitter: false, linkedin: false };
    }
}
