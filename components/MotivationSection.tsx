"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Flame, BarChart3, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface MotivationSectionProps {
    streak: number;
    monthlyPosts: number;
    monthlyGoal?: number;
}

export function MotivationSection({ streak, monthlyPosts, monthlyGoal = 30 }: MotivationSectionProps) {
    const progress = Math.min((monthlyPosts / monthlyGoal) * 100, 100);

    const getStreakMessage = (days: number) => {
        if (days === 0) return "Start your streak today!";
        if (days === 1) return "Great start! Keep it up!";
        if (days < 7) return "You're building momentum!";
        if (days < 14) return "Impressive consistency!";
        if (days < 30) return "You're on fire!";
        return "Legendary streak!";
    };

    const getStreakEmoji = (days: number) => {
        if (days === 0) return "🌱";
        if (days < 7) return "🔥";
        if (days < 14) return "⚡";
        if (days < 30) return "💪";
        return "🏆";
    };

    return (
        <Card className="border border-border/50 shadow-sm bg-gradient-to-r from-card via-card to-muted/20 overflow-hidden">
            <CardContent className="p-0">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border/50">
                    {/* Streak */}
                    <div className="p-5 flex items-center gap-4 group hover:bg-muted/30 transition-colors">
                        <div className={cn(
                            "relative h-14 w-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105",
                            streak > 0
                                ? "bg-gradient-to-br from-accent/20 to-orange-500/20"
                                : "bg-muted"
                        )}>
                            <Flame className={cn(
                                "h-7 w-7",
                                streak > 0 ? "text-accent" : "text-muted-foreground"
                            )} />
                            {streak > 0 && (
                                <span className="absolute -top-1 -right-1 text-sm">
                                    {getStreakEmoji(streak)}
                                </span>
                            )}
                        </div>
                        <div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold tracking-tight">{streak}</span>
                                <span className="text-sm font-medium text-muted-foreground">day streak</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{getStreakMessage(streak)}</p>
                        </div>
                    </div>

                    {/* Monthly Progress */}
                    <div className="p-5 flex items-center gap-4 group hover:bg-muted/30 transition-colors">
                        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center transition-transform group-hover:scale-105">
                            <BarChart3 className="h-7 w-7 text-primary" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold">Monthly Progress</span>
                                <span className="text-sm font-bold text-primary">
                                    {monthlyPosts}<span className="text-muted-foreground font-normal">/{monthlyGoal}</span>
                                </span>
                            </div>
                            <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-700 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Goal Badge */}
                    <div className="p-5 flex items-center gap-4 group hover:bg-muted/30 transition-colors">
                        <div className={cn(
                            "h-14 w-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105",
                            monthlyPosts >= monthlyGoal
                                ? "bg-gradient-to-br from-green-500/20 to-accent/20"
                                : "bg-muted"
                        )}>
                            <Target className={cn(
                                "h-7 w-7",
                                monthlyPosts >= monthlyGoal
                                    ? "text-green-500"
                                    : "text-muted-foreground"
                            )} />
                        </div>
                        <div>
                            <p className="text-lg font-bold">
                                {monthlyPosts >= monthlyGoal ? (
                                    <span className="text-green-500">Goal reached! 🎉</span>
                                ) : (
                                    <span>{monthlyGoal - monthlyPosts} <span className="text-muted-foreground font-normal text-sm">to go</span></span>
                                )}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                {monthlyPosts >= monthlyGoal
                                    ? "Amazing work this month!"
                                    : "Keep posting to hit your goal"
                                }
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
