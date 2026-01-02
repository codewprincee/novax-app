"use client";

import { useState, useEffect } from "react";
import { TrendingUp, Calendar, AlertTriangle, Zap, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";

interface QuotaInfo {
    tier: string;
    limits: {
        postsPerMonth: number;
        aiGenerationsPerMonth: number;
        socialAccounts: number;
        templates: number;
    };
    usage: {
        postsThisMonth: number;
        aiGenerationsUsed: number;
        socialAccounts: number;
    };
    remaining: {
        posts: number;
        aiGenerations: number;
        socialAccounts: number;
    };
}

interface QuotaDisplayProps {
    variant?: "compact" | "full" | "inline";
    showResetDate?: boolean;
    className?: string;
}

export function QuotaDisplay({
    variant = "compact",
    showResetDate = true,
    className,
}: QuotaDisplayProps) {
    const [quota, setQuota] = useState<QuotaInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [resetDate, setResetDate] = useState<string>("");

    useEffect(() => {
        async function fetchQuota() {
            try {
                const result = await api.getUserQuota();
                if (result.success && result.data) {
                    setQuota(result.data as QuotaInfo);

                    // Calculate reset date (end of month)
                    const now = new Date();
                    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
                    setResetDate(endOfMonth.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
                }
            } catch (error) {
                console.error("Error fetching quota:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchQuota();
    }, []);

    if (loading) {
        return (
            <div className={cn("animate-pulse", className)}>
                <div className="h-20 bg-muted rounded-xl" />
            </div>
        );
    }

    if (!quota) {
        return null;
    }

    const getProgressColor = (percentage: number) => {
        if (percentage >= 90) return "bg-red-500";
        if (percentage >= 70) return "bg-amber-500";
        return "bg-orange-500";
    };

    const getTextColor = (percentage: number) => {
        if (percentage >= 90) return "text-red-500";
        if (percentage >= 70) return "text-amber-500";
        return "text-orange-500";
    };

    const postsLimit = quota.limits.postsPerMonth;
    const postsUsed = quota.usage.postsThisMonth;
    const postsPercentage = postsLimit === -1 ? 0 : Math.round((postsUsed / postsLimit) * 100);

    const aiLimit = quota.limits.aiGenerationsPerMonth;
    const aiUsed = quota.usage.aiGenerationsUsed;
    const aiPercentage = aiLimit === -1 ? 0 : Math.round((aiUsed / aiLimit) * 100);

    // Inline variant - just shows remaining counts
    if (variant === "inline") {
        return (
            <div className={cn("flex items-center gap-4 text-sm", className)}>
                <div className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                    <span className={cn("font-medium", getTextColor(postsPercentage))}>
                        {quota.remaining.posts === -1 ? "Unlimited" : quota.remaining.posts}
                    </span>
                    <span className="text-muted-foreground">posts left</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    <span className={cn("font-medium", getTextColor(aiPercentage))}>
                        {quota.remaining.aiGenerations === -1 ? "Unlimited" : quota.remaining.aiGenerations}
                    </span>
                    <span className="text-muted-foreground">AI left</span>
                </div>
            </div>
        );
    }

    // Compact variant
    if (variant === "compact") {
        return (
            <div className={cn("bg-card border rounded-xl p-4", className)}>
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span className="font-medium text-sm">Monthly Quota</span>
                    </div>
                    {showResetDate && (
                        <span className="text-xs text-muted-foreground">
                            Resets {resetDate}
                        </span>
                    )}
                </div>

                <div className="space-y-3">
                    {/* Posts */}
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <FileText className="w-3.5 h-3.5 text-primary" />
                                <span>Posts</span>
                            </div>
                            <span className={cn("font-medium", getTextColor(postsPercentage))}>
                                {postsLimit === -1
                                    ? "Unlimited"
                                    : `${quota.remaining.posts}/${postsLimit}`}
                            </span>
                        </div>
                        {postsLimit !== -1 && (
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all",
                                        getProgressColor(postsPercentage)
                                    )}
                                    style={{ width: `${100 - postsPercentage}%` }}
                                />
                            </div>
                        )}
                    </div>

                    {/* AI Generations */}
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <Zap className="w-3.5 h-3.5 text-amber-500" />
                                <span>AI Generations</span>
                            </div>
                            <span className={cn("font-medium", getTextColor(aiPercentage))}>
                                {aiLimit === -1
                                    ? "Unlimited"
                                    : `${quota.remaining.aiGenerations}/${aiLimit}`}
                            </span>
                        </div>
                        {aiLimit !== -1 && (
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all",
                                        getProgressColor(aiPercentage)
                                    )}
                                    style={{ width: `${100 - aiPercentage}%` }}
                                />
                            </div>
                        )}
                    </div>
                </div>

                {/* Warning if quota is low */}
                {(postsPercentage >= 80 || aiPercentage >= 80) && (
                    <div className="mt-3 pt-3 border-t flex items-start gap-2 text-xs text-amber-600 dark:text-amber-400">
                        <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                        <span>
                            {postsPercentage >= 80 && aiPercentage >= 80
                                ? "Both quotas are running low!"
                                : postsPercentage >= 80
                                    ? "Post quota is running low!"
                                    : "AI generation quota is running low!"}
                        </span>
                    </div>
                )}
            </div>
        );
    }

    // Full variant
    return (
        <div className={cn("bg-card border rounded-xl p-5", className)}>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Monthly Usage</h3>
                        <p className="text-xs text-muted-foreground">
                            {quota.tier.charAt(0).toUpperCase() + quota.tier.slice(1)} Plan
                        </p>
                    </div>
                </div>
                {showResetDate && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        Resets {resetDate}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Posts Card */}
                <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <FileText className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium text-sm">Posts</span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-baseline justify-between">
                            <span className={cn(
                                "text-2xl font-bold",
                                getTextColor(postsPercentage)
                            )}>
                                {postsLimit === -1 ? "∞" : quota.remaining.posts}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {postsLimit === -1 ? "unlimited" : `of ${postsLimit} remaining`}
                            </span>
                        </div>
                        {postsLimit !== -1 && (
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all",
                                        getProgressColor(postsPercentage)
                                    )}
                                    style={{ width: `${100 - postsPercentage}%` }}
                                />
                            </div>
                        )}
                        <p className="text-xs text-muted-foreground">
                            {postsUsed} posts created this month
                        </p>
                    </div>
                </div>

                {/* AI Generations Card */}
                <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                            <Zap className="w-4 h-4 text-amber-500" />
                        </div>
                        <span className="font-medium text-sm">AI Generations</span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-baseline justify-between">
                            <span className={cn(
                                "text-2xl font-bold",
                                getTextColor(aiPercentage)
                            )}>
                                {aiLimit === -1 ? "∞" : quota.remaining.aiGenerations}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {aiLimit === -1 ? "unlimited" : `of ${aiLimit} remaining`}
                            </span>
                        </div>
                        {aiLimit !== -1 && (
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all",
                                        getProgressColor(aiPercentage)
                                    )}
                                    style={{ width: `${100 - aiPercentage}%` }}
                                />
                            </div>
                        )}
                        <p className="text-xs text-muted-foreground">
                            {aiUsed} AI generations used
                        </p>
                    </div>
                </div>
            </div>

            {/* Warning Banner */}
            {(postsPercentage >= 80 || aiPercentage >= 80) && (
                <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    <div className="text-sm">
                        <p className="font-medium text-amber-600 dark:text-amber-400">Quota Running Low</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            Consider upgrading your plan for unlimited usage or wait until {resetDate} for reset.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

// Small badge component for showing in headers/navbars
export function QuotaBadge({ type }: { type: "posts" | "ai" }) {
    const [remaining, setRemaining] = useState<number | null>(null);
    const [percentage, setPercentage] = useState<number>(0);

    useEffect(() => {
        async function fetchQuota() {
            try {
                const result = await api.getUserQuota();
                if (result.success && result.data) {
                    const data = result.data as QuotaInfo;
                    if (type === "posts") {
                        setRemaining(data.remaining.posts);
                        const limit = data.limits.postsPerMonth;
                        setPercentage(limit === -1 ? 0 : Math.round((data.usage.postsThisMonth / limit) * 100));
                    } else {
                        setRemaining(data.remaining.aiGenerations);
                        const limit = data.limits.aiGenerationsPerMonth;
                        setPercentage(limit === -1 ? 0 : Math.round((data.usage.aiGenerationsUsed / limit) * 100));
                    }
                }
            } catch (error) {
                console.error("Error fetching quota:", error);
            }
        }
        fetchQuota();
    }, [type]);

    if (remaining === null) return null;

    const getBadgeColor = () => {
        if (percentage >= 90) return "bg-red-500/10 text-red-500 border-red-500/20";
        if (percentage >= 70) return "bg-amber-500/10 text-amber-500 border-amber-500/20";
        return "bg-orange-500/10 text-orange-500 border-emerald-500/20";
    };

    return (
        <span className={cn(
            "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border",
            getBadgeColor()
        )}>
            {type === "posts" ? (
                <FileText className="w-3 h-3" />
            ) : (
                <Zap className="w-3 h-3" />
            )}
            {remaining === -1 ? "∞" : remaining}
        </span>
    );
}
