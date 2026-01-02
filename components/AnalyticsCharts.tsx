"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { EngagementChart } from "@/components/charts/EngagementChart";
import { PostsBarChart } from "@/components/charts/PostsBarChart";
import { PlatformPieChart } from "@/components/charts/PlatformPieChart";
import { GrowthLineChart } from "@/components/charts/GrowthLineChart";
import {
    Twitter, Linkedin, TrendingUp, Eye, Heart, Share2, MessageCircle, Users,
    ArrowUpRight, ArrowDownRight, ExternalLink, Calendar, Target
} from "lucide-react";
import Link from "next/link";

// Demo data
const overviewStats = [
    { label: "Total Impressions", value: "148.2K", change: 12.5, trend: "up", icon: Eye, color: "blue" },
    { label: "Total Engagement", value: "8.4K", change: 8.2, trend: "up", icon: Heart, color: "pink" },
    { label: "Profile Visits", value: "2.1K", change: -3.1, trend: "down", icon: Users, color: "slate" },
    { label: "Link Clicks", value: "892", change: 15.8, trend: "up", icon: Target, color: "orange" },
];

const weeklyEngagement = [
    { day: "Mon", posts: 2, engagement: 145 },
    { day: "Tue", posts: 3, engagement: 262 },
    { day: "Wed", posts: 1, engagement: 128 },
    { day: "Thu", posts: 4, engagement: 389 },
    { day: "Fri", posts: 2, engagement: 254 },
    { day: "Sat", posts: 1, engagement: 131 },
    { day: "Sun", posts: 0, engagement: 82 },
];

const monthlyEngagement = [
    { day: "Week 1", posts: 8, engagement: 1245 },
    { day: "Week 2", posts: 12, engagement: 1812 },
    { day: "Week 3", posts: 6, engagement: 989 },
    { day: "Week 4", posts: 10, engagement: 1478 },
];

const growthData = [
    { date: "Jan", followers: 890, impressions: 12400 },
    { date: "Feb", followers: 1020, impressions: 15800 },
    { date: "Mar", followers: 1180, impressions: 18200 },
    { date: "Apr", followers: 1350, impressions: 22100 },
    { date: "May", followers: 1520, impressions: 28400 },
    { date: "Jun", followers: 1680, impressions: 31200 },
    { date: "Jul", followers: 1890, impressions: 38900 },
    { date: "Aug", followers: 2100, impressions: 42100 },
    { date: "Sep", followers: 2340, impressions: 48700 },
    { date: "Oct", followers: 2590, impressions: 52300 },
    { date: "Nov", followers: 2820, impressions: 58900 },
    { date: "Dec", followers: 3100, impressions: 64200 },
];

const platformData = [
    { name: "Twitter", value: 65, color: "#0ea5e9" },
    { name: "LinkedIn", value: 35, color: "#2563eb" },
];

const topPosts = [
    {
        id: "1",
        platform: "twitter",
        content: "Building in public is the ultimate cheat code. You get feedback, accountability, and distribution all at once. Plus, people root for you.",
        likes: 1240,
        shares: 342,
        comments: 89,
        impressions: 45200,
        url: "https://twitter.com",
        date: "Dec 15, 2024",
    },
    {
        id: "2",
        platform: "linkedin",
        content: "5 lessons from scaling my startup to 1M users: 1. Focus on retention, not just acquisition. 2. Hire slowly, fire quickly. 3. Culture is everything. 4. Listen to your customers. 5. Stay lean.",
        likes: 892,
        shares: 156,
        comments: 67,
        impressions: 32100,
        url: "https://linkedin.com",
        date: "Dec 12, 2024",
    },
    {
        id: "3",
        platform: "twitter",
        content: "The best time to start was yesterday. The next best time is now. Stop waiting for the perfect moment.",
        likes: 756,
        shares: 234,
        comments: 45,
        impressions: 28900,
        url: "https://twitter.com",
        date: "Dec 10, 2024",
    },
    {
        id: "4",
        platform: "twitter",
        content: "Your network is your net worth. But it's not about collecting contacts, it's about cultivating relationships.",
        likes: 634,
        shares: 189,
        comments: 34,
        impressions: 24500,
        url: "https://twitter.com",
        date: "Dec 8, 2024",
    },
    {
        id: "5",
        platform: "linkedin",
        content: "AI won't replace you. But someone using AI will. The question isn't whether to learn AI, it's how fast you can learn it.",
        likes: 589,
        shares: 145,
        comments: 56,
        impressions: 21800,
        url: "https://linkedin.com",
        date: "Dec 5, 2024",
    },
];

const platformStats = {
    twitter: {
        followers: 2456,
        following: 890,
        posts: 1247,
        avgEngagement: 3.8,
    },
    linkedin: {
        connections: 1892,
        followers: 3421,
        posts: 456,
        avgEngagement: 4.2,
    },
};

type TimeRange = "7d" | "30d" | "90d" | "12m";
type Platform = "all" | "twitter" | "linkedin";

export function AnalyticsCharts() {
    const [timeRange, setTimeRange] = useState<TimeRange>("7d");
    const [platform, setPlatform] = useState<Platform>("all");

    const getEngagementData = () => {
        switch (timeRange) {
            case "30d":
            case "90d":
                return monthlyEngagement;
            default:
                return weeklyEngagement;
        }
    };

    const filteredPosts = platform === "all"
        ? topPosts
        : topPosts.filter(p => p.platform === platform);

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
                <Select value={timeRange} onValueChange={(value: TimeRange) => setTimeRange(value)}>
                    <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Time range" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="7d">Last 7 days</SelectItem>
                        <SelectItem value="30d">Last 30 days</SelectItem>
                        <SelectItem value="90d">Last 90 days</SelectItem>
                        <SelectItem value="12m">Last 12 months</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={platform} onValueChange={(value: Platform) => setPlatform(value)}>
                    <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Platform" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Platforms</SelectItem>
                        <SelectItem value="twitter">Twitter</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                    </SelectContent>
                </Select>

                <Button variant="outline" size="sm" className="ml-auto">
                    <Calendar className="h-4 w-4 mr-2" />
                    Export Report
                </Button>
            </div>

            {/* Overview Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {overviewStats.map((stat) => (
                    <Card key={stat.label} className="border-0 shadow-sm">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className={`h-10 w-10 rounded-lg bg-${stat.color}-500/10 flex items-center justify-center`}>
                                    <stat.icon className={`h-5 w-5 text-${stat.color}-500`} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                                    <div className="flex items-center gap-2">
                                        <p className="text-xl font-semibold">{stat.value}</p>
                                        <span className={`text-xs flex items-center ${stat.trend === "up" ? "text-orange-500" : "text-red-500"}`}>
                                            {stat.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                            {Math.abs(stat.change)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Growth Chart */}
            <Card className="border-0 shadow-sm">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-primary" />
                                Growth Overview
                            </CardTitle>
                            <CardDescription>Followers and impressions over time</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <GrowthLineChart data={growthData} />
                    <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-primary" />
                            <span className="text-xs text-muted-foreground">Followers</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-primary" />
                            <span className="text-xs text-muted-foreground">Impressions</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Charts Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Engagement Chart */}
                <Card className="lg:col-span-2 border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Engagement Trends</CardTitle>
                        <CardDescription>Your engagement over the selected period</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <EngagementChart data={getEngagementData()} />
                    </CardContent>
                </Card>

                {/* Platform Distribution */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Platform Distribution</CardTitle>
                        <CardDescription>Posts by platform</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PlatformPieChart data={platformData} />
                        <div className="flex justify-center gap-6 mt-4">
                            {platformData.map((p) => (
                                <div key={p.name} className="flex items-center gap-2">
                                    <div
                                        className="h-3 w-3 rounded-full"
                                        style={{ backgroundColor: p.color }}
                                    />
                                    <span className="text-xs text-muted-foreground">{p.name} ({p.value}%)</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Posts Activity */}
            <Card className="border-0 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg">Posts Activity</CardTitle>
                    <CardDescription>Number of posts published</CardDescription>
                </CardHeader>
                <CardContent>
                    <PostsBarChart data={getEngagementData()} />
                </CardContent>
            </Card>

            {/* Platform Stats */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Twitter Stats */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Twitter className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                            Twitter Analytics
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Followers</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.twitter.followers.toLocaleString()}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Following</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.twitter.following.toLocaleString()}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Total Posts</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.twitter.posts.toLocaleString()}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Avg. Engagement</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.twitter.avgEngagement}%</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* LinkedIn Stats */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Linkedin className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                            LinkedIn Analytics
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Connections</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.linkedin.connections.toLocaleString()}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Followers</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.linkedin.followers.toLocaleString()}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Total Posts</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.linkedin.posts.toLocaleString()}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-xs text-muted-foreground">Avg. Engagement</p>
                                <p className="text-2xl font-bold mt-1">{platformStats.linkedin.avgEngagement}%</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Top Performing Posts */}
            <Card className="border-0 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg">Top Performing Posts</CardTitle>
                    <CardDescription>Your best content based on engagement</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {filteredPosts.map((post, index) => (
                            <div
                                key={post.id}
                                className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
                            >
                                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">
                                    {index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-2">
                                        {post.platform === "twitter" ? (
                                            <Twitter className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                                        ) : (
                                            <Linkedin className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                                        )}
                                        <span className="text-xs text-muted-foreground capitalize">{post.platform}</span>
                                        <span className="text-xs text-muted-foreground">·</span>
                                        <span className="text-xs text-muted-foreground">{post.date}</span>
                                    </div>
                                    <p className="text-sm font-medium line-clamp-2 mb-3">{post.content}</p>
                                    <div className="flex flex-wrap items-center gap-4">
                                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                            <Eye className="h-3.5 w-3.5" />
                                            {post.impressions.toLocaleString()}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                            <Heart className="h-3.5 w-3.5" />
                                            {post.likes.toLocaleString()}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                            <Share2 className="h-3.5 w-3.5" />
                                            {post.shares.toLocaleString()}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                            <MessageCircle className="h-3.5 w-3.5" />
                                            {post.comments}
                                        </span>
                                    </div>
                                </div>
                                <a
                                    href={post.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="shrink-0 p-2 rounded-lg hover:bg-background transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                </a>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
