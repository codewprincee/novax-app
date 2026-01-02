"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle2, RefreshCw, ArrowRight, Loader2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface FailedPost {
    id?: string;
    _id?: string;
    content: {
        twitter?: string;
        linkedin?: string;
    };
    error?: string;
    platforms: string[];
}

interface NeedsAttentionProps {
    failedPosts: FailedPost[];
    disconnectedAccounts?: string[];
}

export function NeedsAttention({ failedPosts, disconnectedAccounts = [] }: NeedsAttentionProps) {
    const [retrying, setRetrying] = useState<string | null>(null);
    const [retryingAll, setRetryingAll] = useState(false);

    const hasIssues = failedPosts.length > 0 || disconnectedAccounts.length > 0;

    const handleRetry = async (postId: string) => {
        setRetrying(postId);
        try {
            const result = await api.retryFailedPost(postId);
            if (result.success) {
                toast.success("Post retry scheduled");
            } else {
                toast.error(result.error || "Failed to retry post");
            }
        } catch (error) {
            toast.error("Failed to retry post");
        } finally {
            setRetrying(null);
        }
    };

    const handleRetryAll = async () => {
        setRetryingAll(true);
        try {
            for (const post of failedPosts) {
                const postId = post._id || post.id;
                if (postId) {
                    await api.retryFailedPost(postId);
                }
            }
            toast.success(`Retried ${failedPosts.length} posts`);
        } catch (error) {
            toast.error("Some posts failed to retry");
        } finally {
            setRetryingAll(false);
        }
    };

    return (
        <Card className={cn(
            "border shadow-sm h-full bg-card overflow-hidden transition-colors",
            hasIssues
                ? "border-amber-200/50 dark:border-amber-800/30"
                : "border-border/50"
        )}>
            <CardHeader className={cn(
                "pb-3",
                hasIssues
                    ? "bg-gradient-to-r from-transparent to-amber-500/5"
                    : "bg-gradient-to-r from-transparent to-green-500/5"
            )}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={cn(
                            "h-9 w-9 rounded-xl flex items-center justify-center",
                            hasIssues
                                ? "bg-amber-500/10"
                                : "bg-green-500/10"
                        )}>
                            {hasIssues ? (
                                <AlertTriangle className="h-5 w-5 text-amber-500" />
                            ) : (
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                            )}
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold">
                                {hasIssues ? "Action Required" : "All Clear"}
                            </CardTitle>
                            <p className="text-xs text-muted-foreground">
                                {hasIssues ? `${failedPosts.length} issue${failedPosts.length > 1 ? 's' : ''} found` : "No issues"}
                            </p>
                        </div>
                    </div>
                    {failedPosts.length > 1 && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="text-xs h-8 border-amber-300 text-amber-600 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-900/20"
                            onClick={handleRetryAll}
                            disabled={retryingAll}
                        >
                            {retryingAll ? (
                                <Loader2 className="h-3 w-3 animate-spin mr-1.5" />
                            ) : (
                                <RefreshCw className="h-3 w-3 mr-1.5" />
                            )}
                            Retry All
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                {!hasIssues ? (
                    <div className="text-center py-10">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-500/20 flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="h-8 w-8 text-green-500" />
                        </div>
                        <p className="text-base font-semibold text-green-600 dark:text-green-400">All posts on track!</p>
                        <p className="text-sm text-muted-foreground mt-1">No issues to address</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {/* Disconnected Accounts Warning */}
                        {disconnectedAccounts.length > 0 && (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200/50 dark:border-red-800/50">
                                <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-red-700 dark:text-red-400">
                                        Account disconnected
                                    </p>
                                    <p className="text-xs text-red-600 dark:text-red-500 mt-0.5">
                                        {disconnectedAccounts.join(", ")} needs to be reconnected
                                    </p>
                                    <Button asChild size="sm" variant="outline" className="mt-2 h-7 text-xs">
                                        <Link href="/dashboard/settings">
                                            Reconnect
                                            <ArrowRight className="h-3 w-3 ml-1" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Failed Posts */}
                        {failedPosts.length > 0 && (
                            <div className="space-y-2">
                                <div className="flex items-center justify-between px-1">
                                    <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                                        {failedPosts.length} failed {failedPosts.length === 1 ? "post" : "posts"}
                                    </span>
                                </div>
                                {failedPosts.slice(0, 3).map((post) => {
                                    const postId = post._id || post.id || '';
                                    const content = post.content.twitter || post.content.linkedin || "No content";
                                    const truncatedContent = content.length > 40 ? content.slice(0, 40) + "..." : content;

                                    return (
                                        <div
                                            key={postId}
                                            className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200/50 dark:border-amber-800/50"
                                        >
                                            <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium line-clamp-1">{truncatedContent}</p>
                                                <p className="text-xs text-amber-600 dark:text-amber-400 mt-0.5">
                                                    {post.error || "Failed to publish"}
                                                </p>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-7 text-xs shrink-0"
                                                onClick={() => handleRetry(postId)}
                                                disabled={retrying === postId}
                                            >
                                                {retrying === postId ? (
                                                    <Loader2 className="h-3 w-3 animate-spin" />
                                                ) : (
                                                    <RefreshCw className="h-3 w-3" />
                                                )}
                                            </Button>
                                        </div>
                                    );
                                })}
                                {failedPosts.length > 3 && (
                                    <Link
                                        href="/dashboard/schedule?status=failed"
                                        className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 px-1"
                                    >
                                        View all {failedPosts.length} failed posts
                                        <ArrowRight className="h-3 w-3" />
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
