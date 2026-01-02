"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Twitter, Linkedin, ArrowRight, Zap, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScheduledPost {
    id?: string;
    _id?: string;
    content: {
        twitter?: string;
        linkedin?: string;
    };
    platforms: string[];
    scheduledAt: string;
}

interface NextUpSectionProps {
    posts: ScheduledPost[];
    onPostNow?: (postId: string) => void;
}

function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffMins = Math.round(diffMs / 60000);
    const diffHours = Math.round(diffMs / 3600000);
    const diffDays = Math.round(diffMs / 86400000);

    if (diffMins < 60) return `in ${diffMins}m`;
    if (diffHours < 24) return `in ${diffHours}h`;
    if (diffDays === 1) return "tomorrow";
    if (diffDays < 7) {
        const day = date.toLocaleDateString("en-US", { weekday: "short" });
        const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
        return `${day} ${time}`;
    }
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function NextUpSection({ posts, onPostNow }: NextUpSectionProps) {
    const safePosts = posts || [];
    const displayPosts = safePosts.slice(0, 3);

    return (
        <Card className="border border-border/50 shadow-sm h-full bg-card overflow-hidden">
            <CardHeader className="pb-3 bg-gradient-to-r from-transparent to-primary/5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Clock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold">Up Next</CardTitle>
                            <p className="text-xs text-muted-foreground">{displayPosts.length} scheduled</p>
                        </div>
                    </div>
                    <Link href="/dashboard/calendar" className="text-xs font-medium text-muted-foreground hover:text-primary flex items-center gap-1 bg-muted/50 px-2.5 py-1.5 rounded-full transition-colors">
                        See all
                        <ArrowRight className="h-3 w-3" />
                    </Link>
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                {displayPosts.length === 0 ? (
                    <div className="text-center py-10">
                        <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                            <Calendar className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <p className="text-base font-semibold">No scheduled posts</p>
                        <p className="text-sm text-muted-foreground mt-1">Create a post to see it here</p>
                        <Button asChild size="sm" className="mt-5 shadow-sm">
                            <Link href="/dashboard/create">New Post</Link>
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {displayPosts.map((post, index) => {
                            const postId = post._id || post.id || '';
                            const content = post.content.twitter || post.content.linkedin || "No content";
                            const truncatedContent = content.length > 60 ? content.slice(0, 60) + "..." : content;

                            return (
                                <div
                                    key={postId}
                                    className={cn(
                                        "flex items-start gap-3 p-4 rounded-xl border border-transparent transition-all duration-200 hover:border-border/50 hover:shadow-sm",
                                        index === 0 ? "bg-primary/5 border-primary/20" : "bg-muted/30 hover:bg-muted/50"
                                    )}
                                >
                                    <div className="flex flex-col items-center gap-1.5 shrink-0">
                                        {post.platforms.includes("twitter") && (
                                            <div className="h-7 w-7 rounded-lg bg-[#1DA1F2]/10 flex items-center justify-center">
                                                <Twitter className="h-3.5 w-3.5 text-[#1DA1F2]" />
                                            </div>
                                        )}
                                        {post.platforms.includes("linkedin") && (
                                            <div className="h-7 w-7 rounded-lg bg-[#0A66C2]/10 flex items-center justify-center">
                                                <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium line-clamp-2 leading-relaxed">{truncatedContent}</p>
                                        <div className="flex items-center justify-between mt-3">
                                            <span className={cn(
                                                "text-xs font-medium px-2 py-1 rounded-md",
                                                index === 0
                                                    ? "text-primary bg-primary/10"
                                                    : "text-muted-foreground bg-muted/50"
                                            )}>
                                                {formatRelativeTime(post.scheduledAt)}
                                            </span>
                                            {onPostNow && postId && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 text-xs px-2.5 hover:bg-primary/10 hover:text-primary"
                                                    onClick={() => onPostNow(postId)}
                                                >
                                                    <Zap className="h-3 w-3 mr-1" />
                                                    Post now
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
