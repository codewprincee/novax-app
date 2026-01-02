"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Repeat2, TrendingUp, Eye, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

interface Tweet {
    id: string;
    text: string;
    createdAt: string;
    metrics: {
        likes: number;
        retweets: number;
        replies: number;
        impressions?: number;
        bookmarks?: number;
    };
}

interface AnalyticsTabsProps {
    tweets: Tweet[];
    username?: string;
}

type TabType = "tweets" | "replies" | "retweets" | "best" | "engaged";

export function AnalyticsTabs({ tweets, username }: AnalyticsTabsProps) {
    const [activeTab, setActiveTab] = useState<TabType>("tweets");

    const tabs: { id: TabType; label: string; count?: number }[] = [
        { id: "tweets", label: "Tweets", count: tweets.length },
        { id: "replies", label: "Replies" },
        { id: "retweets", label: "Retweets" },
        { id: "best", label: "Best tweets" },
        { id: "engaged", label: "Most engaged" },
    ];

    // Sort tweets by different metrics
    const sortedTweets = () => {
        const tweetsToSort = [...tweets];
        switch (activeTab) {
            case "best":
                return tweetsToSort.sort((a, b) =>
                    (b.metrics.likes + b.metrics.retweets) - (a.metrics.likes + a.metrics.retweets)
                );
            case "engaged":
                return tweetsToSort.sort((a, b) => {
                    const aEngagement = a.metrics.likes + a.metrics.retweets + a.metrics.replies;
                    const bEngagement = b.metrics.likes + b.metrics.retweets + b.metrics.replies;
                    return bEngagement - aEngagement;
                });
            case "retweets":
                return tweetsToSort.sort((a, b) => b.metrics.retweets - a.metrics.retweets);
            case "replies":
                return tweetsToSort.filter(t => t.text.startsWith("@") || t.metrics.replies > 0)
                    .sort((a, b) => b.metrics.replies - a.metrics.replies);
            default:
                return tweetsToSort;
        }
    };

    const formatDate = (dateString: string) => {
        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
        }).format(new Date(dateString));
    };

    const displayTweets = sortedTweets();

    return (
        <div className="space-y-4">
            {/* Tabs */}
            <div className="flex items-center gap-1 border-b">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px",
                            activeTab === tab.id
                                ? "border-primary text-primary"
                                : "border-transparent text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {tab.label}
                        {tab.count !== undefined && (
                            <span className="ml-2 text-xs text-muted-foreground">({tab.count})</span>
                        )}
                    </button>
                ))}
            </div>

            {/* Tweet List */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {displayTweets.length > 0 ? (
                    displayTweets.slice(0, 12).map((tweet) => (
                        <TweetCard key={tweet.id} tweet={tweet} username={username} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No {activeTab} found
                    </div>
                )}
            </div>
        </div>
    );
}

function TweetCard({ tweet, username }: { tweet: Tweet; username?: string }) {
    const totalEngagement = tweet.metrics.likes + tweet.metrics.retweets + tweet.metrics.replies;

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
                {/* Author */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                        {username?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">@{username || "user"}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                        {new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(tweet.createdAt))}
                    </span>
                </div>

                {/* Content */}
                <p className="text-sm text-foreground line-clamp-4 mb-4 min-h-[4rem]">
                    {tweet.text}
                </p>

                {/* Metrics */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{tweet.metrics.replies}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Repeat2 className="h-4 w-4" />
                        <span>{tweet.metrics.retweets}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span>{tweet.metrics.likes}</span>
                    </div>
                    {tweet.metrics.impressions && (
                        <div className="flex items-center gap-1 ml-auto">
                            <Eye className="h-4 w-4" />
                            <span>{tweet.metrics.impressions}</span>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
