"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    Linkedin, RefreshCw, Check, AlertCircle, Clock, FileText,
    Loader2, CheckCircle2, XCircle, ChevronDown, ChevronUp
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface SyncStatus {
    lastSyncAt: string | null;
    lastSyncStatus: 'success' | 'partial' | 'failed' | null;
    totalPostsSynced: number;
    nextSyncAt: string | null;
    syncErrors?: { error: string; occurredAt: string }[];
}

interface SyncedPost {
    _id: string;
    content: string;
    publishedAt: string;
    isUsedForTraining: boolean;
    metrics?: {
        likes: number;
        comments: number;
        shares: number;
    };
}

export function LinkedInSyncSettings() {
    const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null);
    const [syncedPosts, setSyncedPosts] = useState<SyncedPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false);
    const [autoSync, setAutoSync] = useState(false);
    const [showPosts, setShowPosts] = useState(false);
    const [togglingPost, setTogglingPost] = useState<string | null>(null);

    useEffect(() => {
        loadSyncData();
    }, []);

    const loadSyncData = async () => {
        try {
            const [statusResult, postsResult] = await Promise.all([
                api.getLinkedInSyncStatus(),
                api.getSyncedPosts({ limit: 30, platform: 'linkedin' })
            ]);

            if (statusResult.success && statusResult.data) {
                const data = statusResult.data as SyncStatus;
                setSyncStatus(data);
            }

            if (postsResult.success && postsResult.data) {
                const data = postsResult.data as { posts: SyncedPost[] };
                setSyncedPosts(data.posts || []);
            }
        } catch (error) {
            console.error("Failed to load sync data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSync = async () => {
        setIsSyncing(true);
        try {
            const result = await api.triggerLinkedInSync();
            if (result.success) {
                const data = result.data as { postsSynced: number };
                toast.success(`Synced ${data.postsSynced} posts from LinkedIn!`);
                await loadSyncData();
            } else {
                toast.error(result.error || "Failed to sync posts");
            }
        } catch (error) {
            toast.error("Failed to sync LinkedIn posts");
        } finally {
            setIsSyncing(false);
        }
    };

    const handleToggleAutoSync = async (enabled: boolean) => {
        setAutoSync(enabled);
        try {
            const result = await api.updateLinkedInSyncSettings({ autoSync: enabled });
            if (result.success) {
                toast.success(enabled ? "Auto-sync enabled" : "Auto-sync disabled");
            } else {
                setAutoSync(!enabled);
                toast.error("Failed to update settings");
            }
        } catch (error) {
            setAutoSync(!enabled);
            toast.error("Failed to update settings");
        }
    };

    const handleTogglePostTraining = async (postId: string, currentValue: boolean) => {
        setTogglingPost(postId);
        try {
            const result = await api.togglePostTraining(postId, !currentValue);
            if (result.success) {
                setSyncedPosts(posts =>
                    posts.map(p =>
                        p._id === postId ? { ...p, isUsedForTraining: !currentValue } : p
                    )
                );
                toast.success(!currentValue ? "Post included in training" : "Post excluded from training");
            } else {
                toast.error("Failed to update post");
            }
        } catch (error) {
            toast.error("Failed to update post");
        } finally {
            setTogglingPost(null);
        }
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Never";
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return "Just now";
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString();
    };

    const truncateContent = (content: string, maxLength: number = 100) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + "...";
    };

    const trainingPostsCount = syncedPosts.filter(p => p.isUsedForTraining).length;

    if (isLoading) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-blue-500/10 p-2">
                            <Linkedin className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                            <CardTitle>LinkedIn Post Sync</CardTitle>
                            <CardDescription>
                                Import your LinkedIn posts to train AI on your voice
                            </CardDescription>
                        </div>
                    </div>
                    {syncStatus?.lastSyncStatus && (
                        <Badge variant={syncStatus.lastSyncStatus === 'success' ? 'default' : 'destructive'}>
                            {syncStatus.lastSyncStatus === 'success' && <CheckCircle2 className="h-3 w-3 mr-1" />}
                            {syncStatus.lastSyncStatus === 'failed' && <XCircle className="h-3 w-3 mr-1" />}
                            {syncStatus.lastSyncStatus}
                        </Badge>
                    )}
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Sync Status */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-3 border rounded-lg text-center">
                        <p className="text-2xl font-bold text-primary">{syncStatus?.totalPostsSynced || 0}</p>
                        <p className="text-xs text-muted-foreground">Posts Synced</p>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                        <p className="text-2xl font-bold text-orange-500">{trainingPostsCount}</p>
                        <p className="text-xs text-muted-foreground">For Training</p>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                        <Clock className="h-5 w-5 mx-auto text-muted-foreground mb-1" />
                        <p className="text-xs text-muted-foreground">Last Sync</p>
                        <p className="text-xs font-medium">{formatDate(syncStatus?.lastSyncAt || null)}</p>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                        <Clock className="h-5 w-5 mx-auto text-muted-foreground mb-1" />
                        <p className="text-xs text-muted-foreground">Next Sync</p>
                        <p className="text-xs font-medium">{syncStatus?.nextSyncAt ? formatDate(syncStatus.nextSyncAt) : "Manual"}</p>
                    </div>
                </div>

                {/* Sync Button */}
                <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                        <p className="font-medium text-sm">Sync LinkedIn Posts</p>
                        <p className="text-xs text-muted-foreground">
                            Fetch your latest posts from LinkedIn
                        </p>
                    </div>
                    <Button onClick={handleSync} disabled={isSyncing} size="sm">
                        {isSyncing ? (
                            <>
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                Syncing...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Sync Now
                            </>
                        )}
                    </Button>
                </div>

                {/* Auto Sync Toggle */}
                <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                        <Label className="font-medium">Auto-Sync</Label>
                        <p className="text-xs text-muted-foreground">
                            Automatically sync new posts every 24 hours
                        </p>
                    </div>
                    <Switch
                        checked={autoSync}
                        onCheckedChange={handleToggleAutoSync}
                    />
                </div>

                {/* Synced Posts List */}
                {syncedPosts.length > 0 && (
                    <div className="space-y-3">
                        <Button
                            variant="ghost"
                            className="w-full justify-between"
                            onClick={() => setShowPosts(!showPosts)}
                        >
                            <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                <span>Synced Posts ({syncedPosts.length})</span>
                            </div>
                            {showPosts ? (
                                <ChevronUp className="h-4 w-4" />
                            ) : (
                                <ChevronDown className="h-4 w-4" />
                            )}
                        </Button>

                        {showPosts && (
                            <div className="space-y-2 max-h-[400px] overflow-y-auto">
                                {syncedPosts.map((post) => (
                                    <div
                                        key={post._id}
                                        className={cn(
                                            "p-3 border rounded-lg transition-colors",
                                            post.isUsedForTraining
                                                ? "border-orange-200 dark:border-orange-800 bg-orange-50/50 dark:bg-orange-950/20"
                                                : ""
                                        )}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm text-muted-foreground line-clamp-2">
                                                    {truncateContent(post.content, 150)}
                                                </p>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <span className="text-xs text-muted-foreground">
                                                        {formatDate(post.publishedAt)}
                                                    </span>
                                                    {post.metrics && (
                                                        <span className="text-xs text-muted-foreground">
                                                            {post.metrics.likes} likes • {post.metrics.comments} comments
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <Button
                                                variant={post.isUsedForTraining ? "default" : "outline"}
                                                size="sm"
                                                className="shrink-0"
                                                onClick={() => handleTogglePostTraining(post._id, post.isUsedForTraining)}
                                                disabled={togglingPost === post._id}
                                            >
                                                {togglingPost === post._id ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : post.isUsedForTraining ? (
                                                    <>
                                                        <Check className="h-4 w-4 mr-1" />
                                                        Training
                                                    </>
                                                ) : (
                                                    "Include"
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Error Display */}
                {syncStatus?.syncErrors && syncStatus.syncErrors.length > 0 && (
                    <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg">
                        <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                            <AlertCircle className="h-4 w-4" />
                            <span className="text-sm font-medium">Recent Sync Errors</span>
                        </div>
                        <ul className="mt-2 text-xs text-red-600 dark:text-red-400 space-y-1">
                            {syncStatus.syncErrors.slice(0, 3).map((err, i) => (
                                <li key={i}>{err.error}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Info Note */}
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div className="text-xs text-muted-foreground">
                        <p>Posts marked for training will be used to analyze your writing voice and generate content that matches your style.</p>
                        <p className="mt-1">We recommend including at least 5-10 of your best-performing posts.</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
