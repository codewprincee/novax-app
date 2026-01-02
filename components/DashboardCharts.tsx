"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, PieChart, Zap, TrendingUp, Link2, Heart, Repeat2, MessageCircle, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface TweetData {
    id: string;
    text: string;
    createdAt: string;
    metrics: {
        likes: number;
        retweets: number;
        replies: number;
        quotes: number;
        impressions: number;
    };
}

interface DashboardChartsProps {
    hasConnectedAccounts?: boolean;
    postAnalytics?: {
        totalPosts: number;
        byPlatform: Record<string, number>;
        byStatus: Record<string, number>;
        weeklyData: any[];
    };
    topTweets?: TweetData[];
    twitterUsername?: string;
}

export function DashboardCharts({ hasConnectedAccounts = false, postAnalytics, topTweets, twitterUsername }: DashboardChartsProps) {
    const hasData = postAnalytics && postAnalytics.totalPosts > 0;

    // Sort tweets by total engagement (likes + retweets + replies + quotes)
    const sortedTweets = topTweets
        ?.map(tweet => ({
            ...tweet,
            totalEngagement: tweet.metrics.likes + tweet.metrics.retweets + tweet.metrics.replies + tweet.metrics.quotes
        }))
        .sort((a, b) => b.totalEngagement - a.totalEngagement)
        .slice(0, 5) || [];

    const hasTopTweets = sortedTweets.length > 0;

    // Empty state component
    const EmptyState = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-medium text-foreground">{title}</p>
            <p className="text-sm text-muted-foreground mt-1 max-w-[200px]">{description}</p>
        </div>
    );

    // Connect accounts prompt
    const ConnectPrompt = () => (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Link2 className="h-6 w-6 text-primary" />
            </div>
            <p className="font-medium text-foreground">Connect your accounts</p>
            <p className="text-sm text-muted-foreground mt-1 mb-4 max-w-[200px]">
                Connect Twitter or LinkedIn to see your analytics
            </p>
            <Button asChild size="sm">
                <Link href="/dashboard/settings">
                    Connect Accounts
                </Link>
            </Button>
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Charts Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Engagement Chart */}
                <Card className="lg:col-span-2 border-0 shadow-sm">
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-lg">Engagement Overview</CardTitle>
                                <CardDescription>Your engagement trends over time</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {!hasConnectedAccounts ? (
                            <ConnectPrompt />
                        ) : !hasData ? (
                            <EmptyState
                                icon={TrendingUp}
                                title="No engagement data yet"
                                description="Create and publish posts to see engagement trends"
                            />
                        ) : (
                            <div className="h-[250px] flex items-center justify-center text-muted-foreground">
                                {/* Real chart would go here when data exists */}
                                <EmptyState
                                    icon={TrendingUp}
                                    title="Coming soon"
                                    description="Detailed engagement charts will appear here"
                                />
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Platform Distribution */}
                <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Platform Distribution</CardTitle>
                        <CardDescription>Posts by platform</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!hasConnectedAccounts ? (
                            <div className="py-8">
                                <EmptyState
                                    icon={PieChart}
                                    title="No platforms connected"
                                    description="Connect accounts to see distribution"
                                />
                            </div>
                        ) : !hasData ? (
                            <div className="py-8">
                                <EmptyState
                                    icon={PieChart}
                                    title="No posts yet"
                                    description="Create posts to see platform distribution"
                                />
                            </div>
                        ) : (
                            <div className="py-8">
                                {/* Show actual distribution when data exists */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">Twitter</span>
                                        <span className="text-sm font-medium">{postAnalytics?.byPlatform?.twitter || 0} posts</span>
                                    </div>
                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-slate-600 rounded-full"
                                            style={{
                                                width: `${postAnalytics?.totalPosts ? ((postAnalytics?.byPlatform?.twitter || 0) / postAnalytics.totalPosts) * 100 : 0}%`
                                            }}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <span className="text-sm text-muted-foreground">LinkedIn</span>
                                        <span className="text-sm font-medium">{postAnalytics?.byPlatform?.linkedin || 0} posts</span>
                                    </div>
                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-slate-700 rounded-full"
                                            style={{
                                                width: `${postAnalytics?.totalPosts ? ((postAnalytics?.byPlatform?.linkedin || 0) / postAnalytics.totalPosts) * 100 : 0}%`
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Second Row */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Posts Chart */}
                <Card className="lg:col-span-2 border-0 shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Posts Activity</CardTitle>
                        <CardDescription>Number of posts published</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!hasData ? (
                            <EmptyState
                                icon={BarChart3}
                                title="No posts yet"
                                description="Create and schedule posts to see activity"
                            />
                        ) : (
                            <div className="space-y-4">
                                <div className="grid grid-cols-3 gap-4 text-center">
                                    <div className="p-4 rounded-lg bg-muted/50">
                                        <p className="text-2xl font-bold text-primary">{postAnalytics?.byStatus?.SCHEDULED || 0}</p>
                                        <p className="text-xs text-muted-foreground">Scheduled</p>
                                    </div>
                                    <div className="p-4 rounded-lg bg-muted/50">
                                        <p className="text-2xl font-bold text-orange-500">{postAnalytics?.byStatus?.PUBLISHED || 0}</p>
                                        <p className="text-xs text-muted-foreground">Published</p>
                                    </div>
                                    <div className="p-4 rounded-lg bg-muted/50">
                                        <p className="text-2xl font-bold text-red-500">{postAnalytics?.byStatus?.FAILED || 0}</p>
                                        <p className="text-xs text-muted-foreground">Failed</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Top Performing */}
                <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                        <div className="flex items-center gap-2">
                            <Zap className="h-5 w-5 text-amber-500" />
                            <CardTitle className="text-lg">Top Performing</CardTitle>
                        </div>
                        <CardDescription>Your best posts by engagement</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!hasConnectedAccounts ? (
                            <EmptyState
                                icon={Zap}
                                title="No accounts connected"
                                description="Connect accounts to track performance"
                            />
                        ) : !hasTopTweets ? (
                            <EmptyState
                                icon={Zap}
                                title="No data yet"
                                description="Sync analytics to see your top posts"
                            />
                        ) : (
                            <div className="space-y-3 max-h-[320px] overflow-y-auto">
                                {sortedTweets.map((tweet, index) => (
                                    <div
                                        key={tweet.id}
                                        className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                                    >
                                        <div className="flex items-start gap-2 mb-2">
                                            <span className="text-xs font-bold text-amber-500 bg-amber-500/10 rounded-full h-5 w-5 flex items-center justify-center shrink-0">
                                                {index + 1}
                                            </span>
                                            <p className="text-sm line-clamp-2 flex-1">{tweet.text}</p>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Heart className="h-3 w-3 text-red-500" />
                                                    {tweet.metrics.likes}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Repeat2 className="h-3 w-3 text-orange-500" />
                                                    {tweet.metrics.retweets}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MessageCircle className="h-3 w-3 text-slate-600 dark:text-slate-400" />
                                                    {tweet.metrics.replies}
                                                </span>
                                            </div>
                                            {twitterUsername && (
                                                <a
                                                    href={`https://twitter.com/${twitterUsername}/status/${tweet.id}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                                                >
                                                    <ExternalLink className="h-3 w-3" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
