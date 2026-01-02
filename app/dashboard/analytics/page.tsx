import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
    Twitter, Linkedin, Users, UserPlus, MessageCircle,
    BarChart3, TrendingUp, TrendingDown, Calendar, AlertCircle, RefreshCw,
    Flame, Target, ArrowUpRight, ArrowDownRight, Eye, Heart, Repeat2,
    Clock, Zap, ChevronRight, ExternalLink, Share2
} from "lucide-react";
import {
    getServerTwitterAnalytics,
    getServerPostAnalytics,
    getServerPostingActivity,
    getServerCurrentStreak,
    getServerBestPostingTimes,
} from "@/lib/server-api";
import { BestTimeAnalytics } from "@/components/BestTimeAnalytics";
import { AnalyticsTabs } from "@/components/AnalyticsTabs";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

function formatNumber(num: number): string {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
}

// Stat Card Component
function StatCard({
    title,
    value,
    subtitle,
    icon: Icon,
    trend,
    trendValue,
    color = "primary",
}: {
    title: string;
    value: number | string;
    subtitle: string;
    icon: any;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
    color?: "primary" | "green" | "blue" | "red" | "amber";
}) {
    const colorStyles = {
        primary: {
            bg: "from-primary/10 to-primary/5",
            icon: "bg-primary/10 text-primary",
            border: "border-primary/20",
            trend: "text-primary",
        },
        green: {
            bg: "from-green-500/10 to-green-500/5",
            icon: "bg-green-500/10 text-green-500",
            border: "border-green-500/20",
            trend: "text-green-500",
        },
        blue: {
            bg: "from-blue-500/10 to-blue-500/5",
            icon: "bg-blue-500/10 text-blue-500",
            border: "border-blue-500/20",
            trend: "text-blue-500",
        },
        red: {
            bg: "from-red-500/10 to-red-500/5",
            icon: "bg-red-500/10 text-red-500",
            border: "border-red-500/20",
            trend: "text-red-500",
        },
        amber: {
            bg: "from-amber-500/10 to-amber-500/5",
            icon: "bg-amber-500/10 text-amber-500",
            border: "border-amber-500/20",
            trend: "text-amber-500",
        },
    };

    const styles = colorStyles[color];

    return (
        <Card className={cn("relative overflow-hidden border", styles.border)}>
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50", styles.bg)} />
            <CardContent className="relative pt-6">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">{title}</p>
                        <p className="text-3xl font-bold mt-1">{value}</p>
                        <div className="flex items-center gap-2 mt-1">
                            <p className="text-xs text-muted-foreground">{subtitle}</p>
                            {trend && trendValue && (
                                <span className={cn(
                                    "flex items-center text-xs font-medium",
                                    trend === "up" ? "text-green-500" : trend === "down" ? "text-red-500" : "text-muted-foreground"
                                )}>
                                    {trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : trend === "down" ? <ArrowDownRight className="h-3 w-3" /> : null}
                                    {trendValue}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center", styles.icon)}>
                        <Icon className="h-6 w-6" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

// Weekly Activity Bar
function WeeklyActivityBar({ day, count, maxCount, isToday }: { day: string; count: number; maxCount: number; isToday: boolean }) {
    const height = maxCount > 0 ? (count / maxCount) * 100 : 0;

    return (
        <div className="flex flex-col items-center flex-1 group">
            <span className={cn(
                "text-xs font-bold mb-2 transition-colors",
                isToday ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
            )}>
                {count}
            </span>
            <div className="w-full h-24 bg-muted/30 rounded-xl relative overflow-hidden">
                <div
                    className={cn(
                        "absolute bottom-0 w-full rounded-xl transition-all duration-500 ease-out",
                        isToday
                            ? "bg-gradient-to-t from-primary to-primary/70"
                            : "bg-gradient-to-t from-primary/60 to-primary/30 group-hover:from-primary group-hover:to-primary/70"
                    )}
                    style={{ height: `${height}%`, minHeight: count > 0 ? "8px" : "0" }}
                />
                {isToday && (
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary animate-pulse" />
                )}
            </div>
            <span className={cn(
                "text-[10px] font-medium mt-2 uppercase tracking-wider",
                isToday ? "text-primary font-bold" : "text-muted-foreground"
            )}>
                {day}
            </span>
        </div>
    );
}

export default async function AnalyticsPage() {
    const session = await getSession();
    if (!session.user) redirect("/login");

    const [twitterData, postAnalyticsData, bestTimeData, postingActivity, currentStreak] = await Promise.all([
        getServerTwitterAnalytics(),
        getServerPostAnalytics(),
        getServerBestPostingTimes(),
        getServerPostingActivity(),
        getServerCurrentStreak(),
    ]);

    const postAnalytics = postAnalyticsData || { totalPosts: 0, byStatus: {}, byPlatform: {}, weeklyData: [] };
    const bestTimes = bestTimeData || { heatmapData: [], bestTimes: [], totalPosts: 0 };
    const twitter = twitterData || { connected: false };
    // currentStreak returns a number, convert to object for UI
    const streak = { current: currentStreak || 0, longest: currentStreak || 0, lastPostDate: null };

    // Calculate percentages for platform distribution
    const twitterCount = postAnalytics.byPlatform?.twitter || 0;
    const linkedinCount = postAnalytics.byPlatform?.linkedin || 0;
    const totalPlatformPosts = twitterCount + linkedinCount;
    const twitterPercent = totalPlatformPosts > 0 ? Math.round((twitterCount / totalPlatformPosts) * 100) : 0;
    const linkedinPercent = totalPlatformPosts > 0 ? Math.round((linkedinCount / totalPlatformPosts) * 100) : 0;

    // Get today's day name
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-amber-500/5 border border-border/50 p-6">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
                            <BarChart3 className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Analytics</h1>
                            <p className="text-muted-foreground mt-1">
                                Track performance & optimize your content strategy
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Posting Streak */}
                        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 shadow-sm">
                            <div className={cn(
                                "h-10 w-10 rounded-xl flex items-center justify-center",
                                streak.current > 0 ? "bg-gradient-to-br from-amber-500 to-orange-500" : "bg-muted"
                            )}>
                                <Flame className={cn("h-5 w-5", streak.current > 0 ? "text-white" : "text-muted-foreground")} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{streak.current || 0}</p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Day Streak</p>
                            </div>
                        </div>

                        <Button variant="outline" size="sm" className="gap-2 h-auto py-3 px-4">
                            <RefreshCw className="h-4 w-4" />
                            Refresh
                        </Button>
                    </div>
                </div>
            </div>

            {/* Post Overview Stats */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        Post Overview
                    </h2>
                    <Badge variant="secondary" className="text-xs">All time</Badge>
                </div>
                <div className="grid gap-4 md:grid-cols-4">
                    <StatCard
                        title="Total Posts"
                        value={postAnalytics.totalPosts}
                        subtitle="All platforms"
                        icon={BarChart3}
                        color="primary"
                    />
                    <StatCard
                        title="Published"
                        value={postAnalytics.byStatus?.PUBLISHED || 0}
                        subtitle="Successfully posted"
                        icon={TrendingUp}
                        trend="up"
                        trendValue="+12%"
                        color="green"
                    />
                    <StatCard
                        title="Scheduled"
                        value={postAnalytics.byStatus?.SCHEDULED || 0}
                        subtitle="Pending posts"
                        icon={Calendar}
                        color="blue"
                    />
                    <StatCard
                        title="Failed"
                        value={postAnalytics.byStatus?.FAILED || 0}
                        subtitle="Need attention"
                        icon={AlertCircle}
                        color="red"
                    />
                </div>
            </div>

            {/* Platform & Activity Section */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Platform Distribution */}
                <Card className="border-border/50">
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Share2 className="h-5 w-5 text-primary" />
                                Platform Distribution
                            </CardTitle>
                            <Badge variant="outline" className="text-xs">{totalPlatformPosts} posts</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Twitter */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-xl bg-[#1DA1F2]/10 flex items-center justify-center">
                                        <Twitter className="h-5 w-5 text-[#1DA1F2]" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Twitter</p>
                                        <p className="text-xs text-muted-foreground">{twitterCount} posts</p>
                                    </div>
                                </div>
                                <span className="text-2xl font-bold text-[#1DA1F2]">{twitterPercent}%</span>
                            </div>
                            <div className="w-full h-3 bg-muted/50 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-[#1DA1F2] to-[#1DA1F2]/70 rounded-full transition-all duration-1000 ease-out"
                                    style={{ width: `${twitterPercent}%` }}
                                />
                            </div>
                        </div>

                        {/* LinkedIn */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-xl bg-[#0A66C2]/10 flex items-center justify-center">
                                        <Linkedin className="h-5 w-5 text-[#0A66C2]" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">LinkedIn</p>
                                        <p className="text-xs text-muted-foreground">{linkedinCount} posts</p>
                                    </div>
                                </div>
                                <span className="text-2xl font-bold text-[#0A66C2]">{linkedinPercent}%</span>
                            </div>
                            <div className="w-full h-3 bg-muted/50 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-[#0A66C2] to-[#0A66C2]/70 rounded-full transition-all duration-1000 ease-out"
                                    style={{ width: `${linkedinPercent}%` }}
                                />
                            </div>
                        </div>

                        {totalPlatformPosts === 0 && (
                            <div className="text-center py-6">
                                <p className="text-sm text-muted-foreground">No posts yet</p>
                                <Button variant="link" size="sm" asChild className="mt-2">
                                    <Link href="/dashboard/create">Create your first post</Link>
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Weekly Activity */}
                <Card className="border-border/50">
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Zap className="h-5 w-5 text-primary" />
                                Weekly Activity
                            </CardTitle>
                            <Badge variant="outline" className="text-xs">This week</Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {postAnalytics.weeklyData && postAnalytics.weeklyData.length > 0 ? (
                            <div className="flex items-end justify-between gap-2">
                                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => {
                                    const data = postAnalytics.weeklyData?.find((d: any) => d.day === day);
                                    const count = data?.count || 0;
                                    const maxCount = Math.max(...(postAnalytics.weeklyData?.map((d: any) => d.count) || [1]), 1);
                                    const isToday = day === today;

                                    return (
                                        <WeeklyActivityBar
                                            key={day}
                                            day={day}
                                            count={count}
                                            maxCount={maxCount}
                                            isToday={isToday}
                                        />
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-32 text-center">
                                <div className="h-12 w-12 rounded-xl bg-muted/50 flex items-center justify-center mb-3">
                                    <BarChart3 className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <p className="text-sm text-muted-foreground">No activity data yet</p>
                                <p className="text-xs text-muted-foreground mt-1">Start posting to see your activity</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Best Time to Post Analytics */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        Best Time to Post
                    </h2>
                    <Badge variant="secondary" className="text-xs">Based on your data</Badge>
                </div>
                <BestTimeAnalytics
                    heatmapData={bestTimes.heatmapData}
                    bestTimes={bestTimes.bestTimes}
                    totalPosts={bestTimes.totalPosts || 0}
                />
            </div>

            {/* Twitter Analytics Section */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Twitter className="h-5 w-5 text-[#1DA1F2]" />
                        Twitter Analytics
                    </h2>
                    {twitter.connected && (
                        <Button variant="ghost" size="sm" className="gap-1.5 text-xs" asChild>
                            <Link href={`https://twitter.com/${twitter.user?.username}`} target="_blank">
                                View Profile
                                <ExternalLink className="h-3 w-3" />
                            </Link>
                        </Button>
                    )}
                </div>

                {!twitter.connected ? (
                    <Card className="border-border/50 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1DA1F2]/5 to-transparent" />
                        <CardContent className="relative flex flex-col items-center justify-center py-16">
                            <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-[#1DA1F2] to-[#1DA1F2]/70 flex items-center justify-center mb-6 shadow-lg shadow-[#1DA1F2]/20">
                                <Twitter className="h-10 w-10 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Connect Your Twitter Account</h3>
                            <p className="text-sm text-muted-foreground text-center max-w-md mb-6">
                                {(twitter as any).error || "Unlock detailed analytics about your followers, engagement, and tweet performance."}
                            </p>
                            <Button asChild className="gap-2 bg-[#1DA1F2] hover:bg-[#1DA1F2]/90">
                                <Link href="/dashboard/settings">
                                    <Twitter className="h-4 w-4" />
                                    Connect Twitter
                                    <ChevronRight className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (twitter as any).error ? (
                    <Card className="border-amber-500/30 bg-amber-500/5">
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <div className="h-14 w-14 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-4">
                                <AlertCircle className="h-7 w-7 text-amber-500" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Unable to fetch analytics</h3>
                            <p className="text-sm text-muted-foreground text-center max-w-md">
                                {(twitter as any).error}
                            </p>
                            <Button variant="outline" size="sm" className="mt-4 gap-2">
                                <RefreshCw className="h-4 w-4" />
                                Retry
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-6">
                        {/* Twitter Profile Card */}
                        {twitter.user && (
                            <Card className="border-border/50 overflow-hidden">
                                <div className="h-24 bg-gradient-to-r from-[#1DA1F2] to-[#1DA1F2]/70" />
                                <CardContent className="relative pt-0">
                                    <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10">
                                        {twitter.user?.profileImage && (
                                            <img
                                                src={twitter.user.profileImage.replace("_normal", "_bigger")}
                                                alt={twitter.user.name}
                                                className="h-20 w-20 rounded-2xl border-4 border-background shadow-lg"
                                            />
                                        )}
                                        <div className="flex-1 min-w-0 pb-2">
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-bold text-xl truncate">{twitter.user.name}</h3>
                                                <Badge className="bg-[#1DA1F2] text-white text-xs">Connected</Badge>
                                            </div>
                                            <p className="text-muted-foreground text-sm">@{twitter.user.username}</p>
                                        </div>
                                        <Button variant="outline" size="sm" asChild className="flex-shrink-0">
                                            <Link href={`https://twitter.com/${twitter.user.username}`} target="_blank">
                                                <ExternalLink className="h-4 w-4 mr-1.5" />
                                                View on Twitter
                                            </Link>
                                        </Button>
                                    </div>
                                    {twitter.user.description && (
                                        <p className="text-sm text-muted-foreground mt-4 line-clamp-2">
                                            {twitter.user.description}
                                        </p>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {/* Twitter Metrics */}
                        {twitter.metrics && (
                            <div className="grid gap-4 md:grid-cols-4">
                                <Card className="border-border/50 bg-gradient-to-br from-[#1DA1F2]/5 to-transparent">
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Followers</p>
                                                <p className="text-3xl font-bold mt-1">{formatNumber(twitter.metrics.followers)}</p>
                                            </div>
                                            <div className="h-10 w-10 rounded-xl bg-[#1DA1F2]/10 flex items-center justify-center">
                                                <Users className="h-5 w-5 text-[#1DA1F2]" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="border-border/50 bg-gradient-to-br from-[#1DA1F2]/5 to-transparent">
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Following</p>
                                                <p className="text-3xl font-bold mt-1">{formatNumber(twitter.metrics.following)}</p>
                                            </div>
                                            <div className="h-10 w-10 rounded-xl bg-[#1DA1F2]/10 flex items-center justify-center">
                                                <UserPlus className="h-5 w-5 text-[#1DA1F2]" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="border-border/50 bg-gradient-to-br from-[#1DA1F2]/5 to-transparent">
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Total Tweets</p>
                                                <p className="text-3xl font-bold mt-1">{formatNumber(twitter.metrics.tweets)}</p>
                                            </div>
                                            <div className="h-10 w-10 rounded-xl bg-[#1DA1F2]/10 flex items-center justify-center">
                                                <MessageCircle className="h-5 w-5 text-[#1DA1F2]" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="border-border/50 bg-gradient-to-br from-[#1DA1F2]/5 to-transparent">
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Avg Engagement</p>
                                                <p className="text-3xl font-bold mt-1">{twitter.engagement?.avgEngagement || 0}</p>
                                                <p className="text-xs text-muted-foreground">per tweet</p>
                                            </div>
                                            <div className="h-10 w-10 rounded-xl bg-[#1DA1F2]/10 flex items-center justify-center">
                                                <TrendingUp className="h-5 w-5 text-[#1DA1F2]" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        )}

                        {/* Tweet Tabs with Filtering */}
                        {twitter.recentTweets && twitter.recentTweets.length > 0 && (
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold">Recent Tweets</h3>
                                    <Badge variant="secondary" className="text-xs">{twitter.recentTweets.length} tweets</Badge>
                                </div>
                                <AnalyticsTabs
                                    tweets={twitter.recentTweets.map((tweet: any) => ({
                                        id: tweet.id,
                                        text: tweet.text,
                                        createdAt: tweet.createdAt,
                                        metrics: {
                                            likes: tweet.metrics?.likes || 0,
                                            retweets: tweet.metrics?.retweets || 0,
                                            replies: tweet.metrics?.replies || 0,
                                            impressions: tweet.metrics?.impressions || 0,
                                        },
                                    }))}
                                    username={twitter.user?.username}
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
