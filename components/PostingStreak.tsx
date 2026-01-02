"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface PostingActivity {
    date: string; // YYYY-MM-DD
    count: number;
}

interface PostingStreakProps {
    activities: PostingActivity[];
    currentStreak?: number;
}

export function PostingStreak({ activities = [], currentStreak = 0 }: PostingStreakProps) {
    // Ensure activities is always an array
    const safeActivities = Array.isArray(activities) ? activities : [];

    // Generate last 6 months of data
    const heatmapData = useMemo(() => {
        const today = new Date();
        const sixMonthsAgo = new Date(today);
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        // Create a map of activities
        const activityMap = new Map(safeActivities.map(a => [a.date, a.count]));

        // Generate all dates
        const dates: { date: Date; count: number; dayOfWeek: number }[] = [];
        const current = new Date(sixMonthsAgo);

        while (current <= today) {
            const dateStr = current.toISOString().split('T')[0];
            dates.push({
                date: new Date(current),
                count: activityMap.get(dateStr) || 0,
                dayOfWeek: current.getDay(),
            });
            current.setDate(current.getDate() + 1);
        }

        return dates;
    }, [safeActivities]);

    // Group by weeks
    const weeks = useMemo(() => {
        const result: typeof heatmapData[] = [];
        let currentWeek: typeof heatmapData = [];

        // Pad the first week
        const firstDayOfWeek = heatmapData[0]?.dayOfWeek || 0;
        for (let i = 0; i < firstDayOfWeek; i++) {
            currentWeek.push({ date: new Date(), count: -1, dayOfWeek: i });
        }

        heatmapData.forEach((day) => {
            currentWeek.push(day);
            if (day.dayOfWeek === 6) {
                result.push(currentWeek);
                currentWeek = [];
            }
        });

        // Push remaining days
        if (currentWeek.length > 0) {
            result.push(currentWeek);
        }

        return result;
    }, [heatmapData]);

    // Get month labels
    const monthLabels = useMemo(() => {
        const labels: { month: string; weekIndex: number }[] = [];
        let lastMonth = -1;

        weeks.forEach((week, weekIndex) => {
            const validDays = week.filter(d => d.count >= 0);
            if (validDays.length > 0) {
                const month = validDays[0].date.getMonth();
                if (month !== lastMonth) {
                    labels.push({
                        month: validDays[0].date.toLocaleDateString('en-US', { month: 'short' }),
                        weekIndex,
                    });
                    lastMonth = month;
                }
            }
        });

        return labels;
    }, [weeks]);

    const getIntensity = (count: number) => {
        if (count < 0) return "bg-transparent";
        if (count === 0) return "bg-muted";
        if (count === 1) return "bg-orange-200 dark:bg-orange-900/50";
        if (count === 2) return "bg-orange-300 dark:bg-orange-800/60";
        if (count <= 4) return "bg-orange-400 dark:bg-orange-700/70";
        return "bg-orange-500 dark:bg-orange-600";
    };

    const streakMessage = currentStreak === 0
        ? "Start your streak today"
        : currentStreak === 1
            ? "1 day streak - just getting started!"
            : `${currentStreak} day streak 🔥`;

    return (
        <Card>
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                        <Flame className={cn(
                            "h-5 w-5",
                            currentStreak > 0 ? "text-orange-500" : "text-muted-foreground"
                        )} />
                        {streakMessage}
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                {/* Month labels */}
                <div className="flex text-xs text-muted-foreground mb-1 ml-8">
                    {monthLabels.map((label, i) => (
                        <span
                            key={i}
                            className="flex-none"
                            style={{ marginLeft: i === 0 ? 0 : `${(label.weekIndex - (monthLabels[i - 1]?.weekIndex || 0)) * 14 - 24}px` }}
                        >
                            {label.month}
                        </span>
                    ))}
                </div>

                {/* Heatmap grid */}
                <div className="flex gap-0.5">
                    {/* Day labels */}
                    <div className="flex flex-col gap-0.5 text-xs text-muted-foreground mr-1">
                        <span className="h-3"></span>
                        <span className="h-3">Mon</span>
                        <span className="h-3"></span>
                        <span className="h-3">Wed</span>
                        <span className="h-3"></span>
                        <span className="h-3">Fri</span>
                        <span className="h-3"></span>
                    </div>

                    {/* Weeks */}
                    <div className="flex gap-0.5 overflow-x-auto">
                        {weeks.map((week, weekIndex) => (
                            <div key={weekIndex} className="flex flex-col gap-0.5">
                                {week.map((day, dayIndex) => (
                                    <div
                                        key={dayIndex}
                                        className={cn(
                                            "w-3 h-3 rounded-sm transition-colors",
                                            getIntensity(day.count)
                                        )}
                                        title={day.count >= 0 ? `${day.date.toLocaleDateString()}: ${day.count} posts` : ""}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-end gap-1.5 mt-3 text-xs text-muted-foreground">
                    <span>Less</span>
                    <div className="flex gap-0.5">
                        <div className="w-3 h-3 rounded-sm bg-muted" />
                        <div className="w-3 h-3 rounded-sm bg-orange-200 dark:bg-orange-900/50" />
                        <div className="w-3 h-3 rounded-sm bg-orange-300 dark:bg-orange-800/60" />
                        <div className="w-3 h-3 rounded-sm bg-orange-400 dark:bg-orange-700/70" />
                        <div className="w-3 h-3 rounded-sm bg-orange-500 dark:bg-orange-600" />
                    </div>
                    <span>More</span>
                </div>
            </CardContent>
        </Card>
    );
}
