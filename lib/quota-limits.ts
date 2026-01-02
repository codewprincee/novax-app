// Tier definitions
export type UserTier = "free" | "starter" | "pro" | "business";

// Monthly limits per tier
export const TIER_LIMITS: Record<UserTier, {
    twitter: number;
    linkedin: number;
    aiGenerations: number;
    aiEnabled: boolean;
}> = {
    free: {
        twitter: 10,
        linkedin: 15,
        aiGenerations: 0,
        aiEnabled: false,
    },
    starter: {
        twitter: 50,
        linkedin: 100,
        aiGenerations: 0,
        aiEnabled: false,
    },
    pro: {
        twitter: 150,
        linkedin: 300,
        aiGenerations: 50,
        aiEnabled: true,
    },
    business: {
        twitter: 500,
        linkedin: 9999, // Effectively unlimited
        aiGenerations: 500,
        aiEnabled: true,
    },
};

// Legacy: Default to free tier limits for backwards compatibility
export const MONTHLY_LIMITS = TIER_LIMITS.free;

// App-wide Twitter API limit
export const APP_TWITTER_LIMIT = 1500;
