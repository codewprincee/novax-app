"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    User, Link2, Bot, TrendingUp, Brain, Zap, Twitter, Linkedin,
    Check, Trash2, AlertTriangle, Sparkles, Calendar, Users, Key, Loader2,
    RefreshCw, BarChart3, Palette, Bell, Shield, Globe, Monitor, Sun, Moon,
    ExternalLink, FileText
} from "lucide-react";
import { ConnectAccountButton } from "@/components/ConnectAccountButton";
import { AutoPostSettings } from "@/components/AutoPostSettings";
import { GrowthAutomationSettings } from "@/components/GrowthAutomationSettings";
import { VoiceLearningSettings } from "@/components/VoiceLearningSettings";
import { LinkedInSyncSettings } from "@/components/LinkedInSyncSettings";
// HookGenerator now integrated into Create Post flow
// import { HookGenerator } from "@/components/HookGenerator";
import { PostOptimizer } from "@/components/PostOptimizer";
// UTM Manager hidden - power user feature
// import { UTMManager } from "@/components/UTMManager";
import { ThemeSelector } from "@/components/ThemeToggle";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface SettingsTabsProps {
    user: any;
    connectedAccounts: {
        twitter: any;
        linkedin: any;
    };
    usageSummary: any;
    lastSynced?: string | null;
}

export function SettingsTabs({ user, connectedAccounts, usageSummary, lastSynced }: SettingsTabsProps) {
    const router = useRouter();
    const [disconnecting, setDisconnecting] = useState<string | null>(null);
    const [syncing, setSyncing] = useState(false);

    const handleDisconnect = async (provider: "twitter" | "linkedin") => {
        setDisconnecting(provider);
        try {
            const result = await api.disconnectAccount(provider);
            if (result.success) {
                toast.success(`${provider.charAt(0).toUpperCase() + provider.slice(1)} disconnected successfully`);
                router.refresh();
            } else {
                toast.error(result.error || `Failed to disconnect ${provider}`);
            }
        } catch (error) {
            toast.error(`Failed to disconnect ${provider}`);
        } finally {
            setDisconnecting(null);
        }
    };

    const handleSync = async () => {
        if (!connectedAccounts.twitter && !connectedAccounts.linkedin) {
            toast.error("Connect an account first to sync analytics");
            return;
        }

        setSyncing(true);
        try {
            const result = await api.triggerAnalyticsSync();
            if (result.success) {
                const data = result.data as { twitterConnected?: boolean; tweetsCount?: number; followers?: number } | undefined;
                if (data?.twitterConnected && data.tweetsCount && data.tweetsCount > 0) {
                    toast.success(`Synced ${data.tweetsCount} tweets & ${(data.followers || 0).toLocaleString()} followers`);
                } else if (data?.twitterConnected) {
                    toast.success(`Synced analytics - ${(data.followers || 0).toLocaleString()} followers`);
                } else {
                    toast.success("Analytics synced successfully");
                }
                router.refresh();
            } else {
                toast.error(result.error || "Failed to sync analytics");
            }
        } catch (error) {
            toast.error("Failed to sync analytics");
        } finally {
            setSyncing(false);
        }
    };

    const formatLastSynced = (dateString: string | null | undefined) => {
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
        return `${diffDays}d ago`;
    };

    return (
        <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-6 mb-6 h-auto p-1">
                <TabsTrigger value="account" className="gap-2 text-xs sm:text-sm py-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">Account</span>
                </TabsTrigger>
                <TabsTrigger value="appearance" className="gap-2 text-xs sm:text-sm py-2">
                    <Palette className="h-4 w-4" />
                    <span className="hidden sm:inline">Appearance</span>
                </TabsTrigger>
                <TabsTrigger value="connections" className="gap-2 text-xs sm:text-sm py-2">
                    <Link2 className="h-4 w-4" />
                    <span className="hidden sm:inline">Connections</span>
                </TabsTrigger>
                <TabsTrigger value="automation" className="gap-2 text-xs sm:text-sm py-2">
                    <Bot className="h-4 w-4" />
                    <span className="hidden sm:inline">Automation</span>
                </TabsTrigger>
                <TabsTrigger value="growth" className="gap-2 text-xs sm:text-sm py-2">
                    <TrendingUp className="h-4 w-4" />
                    <span className="hidden sm:inline">Growth</span>
                </TabsTrigger>
                <TabsTrigger value="ai" className="gap-2 text-xs sm:text-sm py-2">
                    <Brain className="h-4 w-4" />
                    <span className="hidden sm:inline">AI</span>
                </TabsTrigger>
            </TabsList>

            {/* Account Tab */}
            <TabsContent value="account" className="space-y-6">
                {/* Profile Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Profile</CardTitle>
                        <CardDescription>Your account information</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4">
                            {user?.image ? (
                                <img
                                    src={user.image}
                                    alt={user.name || "User"}
                                    className="h-16 w-16 rounded-full"
                                />
                            ) : (
                                <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-medium">
                                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>
                            )}
                            <div>
                                <p className="font-semibold text-lg">{user?.name || "User"}</p>
                                <p className="text-sm text-muted-foreground">{user?.email || "No email"}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Usage & Quotas Card */}
                {usageSummary && (
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="rounded-lg bg-primary/10 p-2">
                                        <Zap className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <CardTitle>Usage & Quotas</CardTitle>
                                        <CardDescription>
                                            Daily limits reset at midnight UTC
                                        </CardDescription>
                                    </div>
                                </div>
                                <span className="text-xs px-3 py-1.5 rounded-full font-medium bg-primary/10 text-primary">
                                    Free Plan
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            {/* AI Generations */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="h-4 w-4 text-amber-500" />
                                        <span className="font-medium">AI Generations</span>
                                    </div>
                                    <span className="text-muted-foreground">
                                        {usageSummary.aiGenerations.used} / {usageSummary.aiGenerations.limit}
                                    </span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-amber-500 rounded-full transition-all"
                                        style={{ width: `${Math.min(usageSummary.aiGenerations.percentage, 100)}%` }}
                                    />
                                </div>
                            </div>

                            {/* Scheduled Posts */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-primary" />
                                        <span className="font-medium">Scheduled Posts</span>
                                    </div>
                                    <span className="text-muted-foreground">
                                        {usageSummary.scheduledPosts.used} / {usageSummary.scheduledPosts.limit}
                                    </span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full transition-all"
                                        style={{ width: `${Math.min(usageSummary.scheduledPosts.percentage, 100)}%` }}
                                    />
                                </div>
                            </div>

                            {/* Connected Accounts */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <Users className="h-4 w-4 text-orange-500" />
                                        <span className="font-medium">Connected Accounts</span>
                                    </div>
                                    <span className="text-muted-foreground">
                                        {usageSummary.connectedAccounts.used} / {usageSummary.connectedAccounts.limit}
                                    </span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-orange-500 rounded-full transition-all"
                                        style={{ width: `${Math.min(usageSummary.connectedAccounts.percentage, 100)}%` }}
                                    />
                                </div>
                            </div>

                            {/* Analytics Sync */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <BarChart3 className="h-4 w-4 text-orange-500" />
                                        <span className="font-medium">Analytics Syncs</span>
                                    </div>
                                    <span className="text-muted-foreground">
                                        {usageSummary.analyticsSyncs?.used || 0} / {usageSummary.analyticsSyncs?.limit || 10}
                                    </span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-orange-500 rounded-full transition-all"
                                        style={{ width: `${Math.min(usageSummary.analyticsSyncs?.percentage || 0, 100)}%` }}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Data Sync Card */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="rounded-lg bg-primary/10 p-2">
                                    <RefreshCw className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle>Data Sync</CardTitle>
                                    <CardDescription>
                                        Sync your analytics from connected platforms
                                    </CardDescription>
                                </div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-medium text-sm">Analytics Data</p>
                                <p className="text-xs text-muted-foreground">
                                    Last synced: {formatLastSynced(lastSynced)}
                                </p>
                            </div>
                            <Button
                                onClick={handleSync}
                                disabled={syncing || (!connectedAccounts.twitter && !connectedAccounts.linkedin)}
                                size="sm"
                            >
                                {syncing ? (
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
                        {!connectedAccounts.twitter && !connectedAccounts.linkedin && (
                            <p className="text-xs text-muted-foreground mt-3 text-center">
                                Connect Twitter or LinkedIn to sync analytics
                            </p>
                        )}
                    </CardContent>
                </Card>
            </TabsContent>

            {/* Appearance Tab */}
            <TabsContent value="appearance" className="space-y-6">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-primary/10 p-2">
                                <Palette className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Theme</CardTitle>
                                <CardDescription>
                                    Choose how NovaX looks to you
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <ThemeSelector />
                    </CardContent>
                </Card>

                {/* Notification Preferences */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-primary/10 p-2">
                                <Bell className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Notifications</CardTitle>
                                <CardDescription>
                                    Manage your notification preferences
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>Post Published</Label>
                                <p className="text-xs text-muted-foreground">
                                    Notify when a scheduled post is published
                                </p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>Post Failed</Label>
                                <p className="text-xs text-muted-foreground">
                                    Notify when a post fails to publish
                                </p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>Weekly Summary</Label>
                                <p className="text-xs text-muted-foreground">
                                    Receive a weekly analytics summary
                                </p>
                            </div>
                            <Switch />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>New Mentions</Label>
                                <p className="text-xs text-muted-foreground">
                                    Notify when you receive new mentions
                                </p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Links */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-primary/10 p-2">
                                <Globe className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Quick Access</CardTitle>
                                <CardDescription>
                                    Jump to other settings
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Link
                            href="/dashboard/ai-settings"
                            className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <Sparkles className="h-5 w-5 text-amber-500" />
                                <div>
                                    <p className="font-medium text-sm">AI Settings</p>
                                    <p className="text-xs text-muted-foreground">Train AI with your brand voice</p>
                                </div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </Link>
                        <Link
                            href="/dashboard/analytics"
                            className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <BarChart3 className="h-5 w-5 text-orange-500" />
                                <div>
                                    <p className="font-medium text-sm">Analytics</p>
                                    <p className="text-xs text-muted-foreground">View your performance metrics</p>
                                </div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </Link>
                        <Link
                            href="/dashboard/templates"
                            className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-blue-500" />
                                <div>
                                    <p className="font-medium text-sm">Post Templates</p>
                                    <p className="text-xs text-muted-foreground">Save and reuse post templates</p>
                                </div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </Link>
                    </CardContent>
                </Card>
            </TabsContent>

            {/* Connections Tab */}
            <TabsContent value="connections" className="space-y-6">
                {/* LinkedIn Sync Settings - NEW */}
                {connectedAccounts.linkedin && (
                    <LinkedInSyncSettings />
                )}

                <Card>
                    <CardHeader>
                        <CardTitle>Connected Accounts</CardTitle>
                        <CardDescription>
                            Connect your social media accounts to enable posting
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Twitter */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border rounded-lg">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-slate-600/10 rounded-lg">
                                    <Twitter className="h-6 w-6 text-slate-600 dark:text-slate-400" />
                                </div>
                                <div>
                                    <p className="font-medium">Twitter (X)</p>
                                    <p className="text-sm text-muted-foreground">
                                        {connectedAccounts.twitter ? "Connected" : "Not connected"}
                                    </p>
                                </div>
                            </div>
                            {connectedAccounts.twitter ? (
                                <div className="flex items-center gap-2">
                                    <span className="flex items-center gap-1.5 text-xs font-medium text-orange-600 bg-orange-50 dark:bg-orange-950/50 px-3 py-1.5 rounded-full">
                                        <Check className="h-3.5 w-3.5" />
                                        Connected
                                    </span>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleDisconnect("twitter")}
                                        disabled={disconnecting === "twitter"}
                                        className="text-destructive hover:text-destructive"
                                    >
                                        {disconnecting === "twitter" ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Trash2 className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                            ) : (
                                <ConnectAccountButton provider="twitter" />
                            )}
                        </div>

                        {/* LinkedIn */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border rounded-lg">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-slate-700/10 rounded-lg">
                                    <Linkedin className="h-6 w-6 text-slate-700 dark:text-slate-300" />
                                </div>
                                <div>
                                    <p className="font-medium">LinkedIn</p>
                                    <p className="text-sm text-muted-foreground">
                                        {connectedAccounts.linkedin ? "Connected" : "Not connected"}
                                    </p>
                                </div>
                            </div>
                            {connectedAccounts.linkedin ? (
                                <div className="flex items-center gap-2">
                                    <span className="flex items-center gap-1.5 text-xs font-medium text-orange-600 bg-orange-50 dark:bg-orange-950/50 px-3 py-1.5 rounded-full">
                                        <Check className="h-3.5 w-3.5" />
                                        Connected
                                    </span>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleDisconnect("linkedin")}
                                        disabled={disconnecting === "linkedin"}
                                        className="text-destructive hover:text-destructive"
                                    >
                                        {disconnecting === "linkedin" ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Trash2 className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                            ) : (
                                <ConnectAccountButton provider="linkedin" />
                            )}
                        </div>

                        {/* Permission Note */}
                        <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg">
                            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                            <div className="text-sm">
                                <p className="font-medium text-amber-800 dark:text-amber-200">Posting Permissions</p>
                                <p className="text-amber-700 dark:text-amber-400 mt-1">
                                    If you're getting permission errors when posting, disconnect and reconnect your account.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* API Keys Info */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-primary/10 p-2">
                                <Key className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle>API Configuration</CardTitle>
                                <CardDescription>
                                    API keys configured via environment
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <span className="font-medium text-sm">Anthropic (Claude)</span>
                                    <p className="text-xs text-muted-foreground">ANTHROPIC_API_KEY</p>
                                </div>
                                <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-orange-500/10 text-orange-600">
                                    Configured
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <span className="font-medium text-sm">Google (Gemini)</span>
                                    <p className="text-xs text-muted-foreground">GOOGLE_AI_API_KEY</p>
                                </div>
                                <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-orange-500/10 text-orange-600">
                                    Configured
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>

            {/* Automation Tab */}
            <TabsContent value="automation" className="space-y-6">
                <AutoPostSettings />
            </TabsContent>

            {/* Growth Tab */}
            <TabsContent value="growth" className="space-y-6">
                <GrowthAutomationSettings />
            </TabsContent>

            {/* AI Tab */}
            <TabsContent value="ai" className="space-y-6">
                <VoiceLearningSettings />

                {/* Hook Generator - Now integrated into main Create flow */}
                {/* <HookGenerator /> */}

                {/* Post Optimizer / Engagement Prediction */}
                <PostOptimizer />

                {/* UTM Manager - Hidden for now (power user feature) */}
                {/* <UTMManager /> */}

                {/* AI Model Info */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-primary/10 p-2">
                                <Bot className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle>AI Models</CardTitle>
                                <CardDescription>
                                    Available models for content generation
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="p-4 border rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="h-2 w-2 rounded-full bg-orange-500" />
                                    <span className="font-medium">Claude</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Great for nuanced, engaging content with natural conversation flow
                                </p>
                            </div>
                            <div className="p-4 border rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="h-2 w-2 rounded-full bg-amber-500" />
                                    <span className="font-medium">Gemini</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Fast and versatile, good for quick content generation
                                </p>
                            </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4">
                            Select your preferred model when creating posts
                        </p>
                    </CardContent>
                </Card>

                {/* Link to Advanced AI Settings */}
                <Card>
                    <CardContent className="pt-6">
                        <Link
                            href="/dashboard/ai-settings"
                            className="flex items-center justify-between p-4 rounded-lg border-2 border-dashed hover:border-primary/50 hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                    <Sparkles className="h-5 w-5 text-amber-500" />
                                </div>
                                <div>
                                    <p className="font-medium">Advanced AI Settings</p>
                                    <p className="text-sm text-muted-foreground">
                                        Train AI with your brand voice and custom instructions
                                    </p>
                                </div>
                            </div>
                            <ExternalLink className="h-5 w-5 text-muted-foreground" />
                        </Link>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    );
}
