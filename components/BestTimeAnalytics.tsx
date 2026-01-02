"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, TrendingUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeatmapData {
    day: number;
    hour: number;
    count: number;
}

interface BestTime {
    day: string;
    hour: number;
    displayTime: string;
    count: number;
}

interface BestTimeAnalyticsProps {
    heatmapData: HeatmapData[];
    bestTimes: BestTime[];
    totalPosts: number;
}

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hourLabels = [
    "12a", "1a", "2a", "3a", "4a", "5a", "6a", "7a", "8a", "9a", "10a", "11a",
    "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p", "8p", "9p", "10p", "11p"
];

export function BestTimeAnalytics({ heatmapData, bestTimes, totalPosts = 0 }: BestTimeAnalyticsProps) {
    // Ensure arrays are always valid
    const safeHeatmapData = Array.isArray(heatmapData) ? heatmapData : [];
    const safeBestTimes = Array.isArray(bestTimes) ? bestTimes : [];

    // Create a map for quick lookup
    const dataMap = new Map<string, number>();
    let maxCount = 1;

    safeHeatmapData.forEach(item => {
        const key = `${item.day}-${item.hour}`;
        dataMap.set(key, item.count);
        maxCount = Math.max(maxCount, item.count);
    });

    // Get intensity class based on count
    const getIntensityClass = (count: number) => {
        if (count === 0) return "bg-slate-100 dark:bg-slate-800";
        const ratio = count / maxCount;
        if (ratio >= 0.8) return "bg-amber-500 dark:bg-amber-600";
        if (ratio >= 0.6) return "bg-amber-400 dark:bg-amber-500";
        if (ratio >= 0.4) return "bg-amber-300 dark:bg-amber-400";
        if (ratio >= 0.2) return "bg-amber-200 dark:bg-amber-300";
        return "bg-amber-100 dark:bg-amber-200";
    };

    // Format hour for display
    const formatHour = (hour: number) => {
        const period = hour >= 12 ? "PM" : "AM";
        const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        return `${displayHour}:00 ${period}`;
    };

    if (totalPosts === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-amber-500" />
                        Peak Hours
                    </CardTitle>
                    <CardDescription>
                        Your optimal posting times based on activity
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                            <TrendingUp className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <h3 className="font-medium mb-2">No posting data yet</h3>
                        <p className="text-sm text-muted-foreground max-w-sm">
                            Start publishing posts to see your optimal posting times. We&apos;ll analyze your activity patterns to recommend the best times.
                        </p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {/* Heatmap Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-amber-500" />
                        Activity Heatmap
                    </CardTitle>
                    <CardDescription>
                        When you typically publish content (based on {totalPosts} posts)
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto pb-2">
                        <div className="min-w-[600px]">
                            {/* Hour labels */}
                            <div className="flex mb-1 ml-10">
                                {[0, 3, 6, 9, 12, 15, 18, 21].map(hour => (
                                    <div
                                        key={hour}
                                        className="text-xs text-muted-foreground"
                                        style={{ width: `${100 / 8}%` }}
                                    >
                                        {hourLabels[hour]}
                                    </div>
                                ))}
                            </div>

                            {/* Heatmap grid */}
                            <div className="space-y-1">
                                {dayLabels.map((day, dayIndex) => (
                                    <div key={day} className="flex items-center gap-1">
                                        <div className="w-8 text-xs text-muted-foreground text-right pr-1">
                                            {day}
                                        </div>
                                        <div className="flex gap-0.5 flex-1">
                                            {Array.from({ length: 24 }, (_, hour) => {
                                                const count = dataMap.get(`${dayIndex}-${hour}`) || 0;
                                                return (
                                                    <div
                                                        key={hour}
                                                        className={cn(
                                                            "flex-1 h-5 rounded-sm transition-colors cursor-default",
                                                            getIntensityClass(count)
                                                        )}
                                                        title={`${day} ${formatHour(hour)}: ${count} post${count !== 1 ? 's' : ''}`}
                                                    />
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Legend */}
                            <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
                                <span>Less</span>
                                <div className="flex gap-0.5">
                                    <div className="w-4 h-4 rounded-sm bg-slate-100 dark:bg-slate-800" />
                                    <div className="w-4 h-4 rounded-sm bg-amber-100 dark:bg-amber-200" />
                                    <div className="w-4 h-4 rounded-sm bg-amber-200 dark:bg-amber-300" />
                                    <div className="w-4 h-4 rounded-sm bg-amber-300 dark:bg-amber-400" />
                                    <div className="w-4 h-4 rounded-sm bg-amber-400 dark:bg-amber-500" />
                                    <div className="w-4 h-4 rounded-sm bg-amber-500 dark:bg-amber-600" />
                                </div>
                                <span>More</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Best Times Card */}
            {safeBestTimes.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-amber-500" />
                            Best Times to Post
                        </CardTitle>
                        <CardDescription>
                            Optimal slots based on your posting history
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {safeBestTimes.map((time, index) => (
                                <div
                                    key={`${time.day}-${time.hour}`}
                                    className={cn(
                                        "flex items-center gap-3 p-3 rounded-lg border",
                                        index === 0 && "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800"
                                    )}
                                >
                                    <div className={cn(
                                        "flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold",
                                        index === 0
                                            ? "bg-amber-500 text-white"
                                            : "bg-slate-100 dark:bg-slate-800 text-muted-foreground"
                                    )}>
                                        {index + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-sm">{time.day}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatHour(time.hour)}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                                            {time.count}
                                        </p>
                                        <p className="text-xs text-muted-foreground">posts</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <p className="text-xs text-muted-foreground">
                                <strong className="text-foreground">Tip:</strong> Schedule your posts during these times for consistent posting patterns. As you publish more, we&apos;ll refine these recommendations based on engagement data.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
