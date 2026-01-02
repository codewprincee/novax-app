"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { Zap, TrendingUp } from "lucide-react";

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

interface SidebarQuotaProps {
    onUpgrade?: () => void;
}

export function SidebarQuota({ onUpgrade }: SidebarQuotaProps) {
    const [quota, setQuota] = useState<QuotaInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [daysUntilReset, setDaysUntilReset] = useState<number>(0);

    useEffect(() => {
        async function fetchQuota() {
            try {
                const result = await api.getUserQuota();
                if (result.success && result.data) {
                    const data = result.data as QuotaInfo;
                    setQuota(data);

                    // Calculate days until reset (end of month)
                    const now = new Date();
                    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
                    const diffTime = endOfMonth.getTime() - now.getTime();
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    setDaysUntilReset(Math.max(0, diffDays));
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
            <div className="animate-pulse mb-3">
                <div className="h-20 bg-muted/50 rounded-xl" />
            </div>
        );
    }

    if (!quota) {
        return null;
    }

    // Calculate usage percentage based on posts used
    const limit = quota.limits.postsPerMonth;
    const used = quota.usage.postsThisMonth;
    const remaining = quota.remaining.posts;
    const totalPercentage = limit === -1 ? 0 : Math.round((used / limit) * 100);
    const isLow = totalPercentage >= 80;
    const isCritical = totalPercentage >= 95;

    const getProgressColor = () => {
        if (isCritical) return "from-red-500 to-red-600";
        if (isLow) return "from-amber-500 to-amber-600";
        return "from-primary to-primary/80";
    };

    const getBackgroundColor = () => {
        if (isCritical) return "bg-red-500/10";
        if (isLow) return "bg-amber-500/10";
        return "bg-primary/5";
    };

    return (
        <div className={cn(
            "mb-3 p-3 rounded-xl border transition-colors",
            isCritical
                ? "border-red-500/30 bg-red-500/5"
                : isLow
                    ? "border-amber-500/30 bg-amber-500/5"
                    : "border-border/30 bg-muted/20"
        )}>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className={cn(
                        "h-6 w-6 rounded-lg flex items-center justify-center",
                        getBackgroundColor()
                    )}>
                        <TrendingUp className={cn(
                            "h-3.5 w-3.5",
                            isCritical ? "text-red-500" : isLow ? "text-amber-500" : "text-primary"
                        )} />
                    </div>
                    <span className="text-xs font-semibold text-foreground">Usage</span>
                </div>
                <span className={cn(
                    "text-[10px] font-medium px-1.5 py-0.5 rounded-md",
                    "bg-muted text-muted-foreground"
                )}>
                    {daysUntilReset}d reset
                </span>
            </div>

            {/* Progress Bar */}
            <div className="relative mb-2">
                <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                    <div
                        className={cn(
                            "h-full rounded-full bg-gradient-to-r transition-all duration-500",
                            getProgressColor()
                        )}
                        style={{ width: `${Math.min(totalPercentage, 100)}%` }}
                    />
                </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between">
                <div>
                    <span className={cn(
                        "text-lg font-bold",
                        isCritical ? "text-red-500" : isLow ? "text-amber-500" : "text-foreground"
                    )}>
                        {remaining}
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">
                        / {limit === -1 ? "∞" : limit} left
                    </span>
                </div>
                {isLow && (
                    onUpgrade ? (
                        <button
                            onClick={onUpgrade}
                            className={cn(
                                "flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md transition-colors",
                                isCritical
                                    ? "bg-red-500 text-white hover:bg-red-600"
                                    : "bg-amber-500 text-white hover:bg-amber-600"
                            )}
                        >
                            <Zap className="h-3 w-3" />
                            Upgrade
                        </button>
                    ) : (
                        <Link
                            href="/dashboard/pricing"
                            className={cn(
                                "flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md transition-colors",
                                isCritical
                                    ? "bg-red-500 text-white hover:bg-red-600"
                                    : "bg-amber-500 text-white hover:bg-amber-600"
                            )}
                        >
                            <Zap className="h-3 w-3" />
                            Upgrade
                        </Link>
                    )
                )}
            </div>
        </div>
    );
}
