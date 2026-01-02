"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Link2,
    Plus,
    Check,
    AlertCircle,
    MoreHorizontal,
    RefreshCw,
    Trash2,
    ExternalLink,
    Users,
    FileText,
    TrendingUp,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ConnectionsSectionProps {
    connectedAccounts: {
        twitter: boolean;
        linkedin: boolean;
    };
}

const PLATFORMS = [
    {
        id: "twitter" as const,
        name: "X (Twitter)",
        icon: (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
        color: "bg-black dark:bg-white dark:text-black",
        description: "Share posts, threads, and engage with your audience",
    },
    {
        id: "linkedin" as const,
        name: "LinkedIn",
        icon: (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
        ),
        color: "bg-[#0A66C2]",
        description: "Professional content and business networking",
    },
    {
        id: "instagram" as const,
        name: "Instagram",
        icon: (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
        ),
        color: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
        description: "Visual content and stories",
        comingSoon: true,
    },
    {
        id: "tiktok" as const,
        name: "TikTok",
        icon: (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
            </svg>
        ),
        color: "bg-black",
        description: "Short-form video content",
        comingSoon: true,
    },
];

export function ConnectionsSection({ connectedAccounts }: ConnectionsSectionProps) {
    const [isRefreshing, setIsRefreshing] = useState<string | null>(null);

    const handleRefresh = async (platformId: string) => {
        setIsRefreshing(platformId);
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            toast.success("Account synced successfully");
        } catch (error) {
            toast.error("Failed to sync account");
        } finally {
            setIsRefreshing(null);
        }
    };

    const handleDisconnect = async (platformId: string) => {
        toast.success("Account disconnected");
    };

    const isConnected = (platformId: string): boolean => {
        if (platformId === "twitter") return connectedAccounts.twitter;
        if (platformId === "linkedin") return connectedAccounts.linkedin;
        return false;
    };

    const connectedCount = [connectedAccounts.twitter, connectedAccounts.linkedin].filter(Boolean).length;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Connections</h1>
                <p className="text-muted-foreground mt-1">
                    Manage your connected social media accounts
                </p>
            </div>

            {/* Connected Accounts Summary */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Link2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Connected Accounts</h3>
                            <p className="text-sm text-muted-foreground">
                                {connectedCount} of 1 accounts connected (Free Plan)
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                            <div className="h-9 w-9 rounded-lg bg-green-500/10 flex items-center justify-center">
                                <Check className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{connectedCount}</p>
                                <p className="text-xs text-muted-foreground">Connected</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                            <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Users className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">--</p>
                                <p className="text-xs text-muted-foreground">Total Followers</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                            <div className="h-9 w-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                <FileText className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">0</p>
                                <p className="text-xs text-muted-foreground">Posts Scheduled</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Platform Cards */}
            <div className="space-y-4">
                <h3 className="font-semibold">Social Platforms</h3>
                <div className="grid gap-4">
                    {PLATFORMS.map((platform) => {
                        const connected = isConnected(platform.id);

                        return (
                            <Card
                                key={platform.id}
                                className={cn(
                                    "border-border/50 transition-all",
                                    platform.comingSoon && "opacity-60"
                                )}
                            >
                                <CardContent className="pt-6">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className={cn(
                                                "h-12 w-12 rounded-xl flex items-center justify-center text-white",
                                                platform.color
                                            )}>
                                                {platform.icon}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h4 className="font-semibold">{platform.name}</h4>
                                                    {platform.comingSoon && (
                                                        <Badge variant="secondary" className="text-[10px]">
                                                            Coming Soon
                                                        </Badge>
                                                    )}
                                                    {connected && (
                                                        <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                                                            <Check className="h-3 w-3 mr-1" />
                                                            Connected
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    {platform.description}
                                                </p>
                                            </div>
                                        </div>

                                        {!platform.comingSoon && (
                                            <div className="flex items-center gap-2">
                                                {connected ? (
                                                    <>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => handleRefresh(platform.id)}
                                                            disabled={isRefreshing === platform.id}
                                                        >
                                                            <RefreshCw className={cn(
                                                                "h-4 w-4 mr-2",
                                                                isRefreshing === platform.id && "animate-spin"
                                                            )} />
                                                            Sync
                                                        </Button>
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                                    <MoreHorizontal className="h-4 w-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DropdownMenuItem>
                                                                    <ExternalLink className="h-4 w-4 mr-2" />
                                                                    View Profile
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem>
                                                                    <TrendingUp className="h-4 w-4 mr-2" />
                                                                    View Analytics
                                                                </DropdownMenuItem>
                                                                <DropdownMenuSeparator />
                                                                <DropdownMenuItem
                                                                    className="text-red-600"
                                                                    onClick={() => handleDisconnect(platform.id)}
                                                                >
                                                                    <Trash2 className="h-4 w-4 mr-2" />
                                                                    Disconnect
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </>
                                                ) : (
                                                    <Button className="gap-2">
                                                        <Plus className="h-4 w-4" />
                                                        Connect
                                                    </Button>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>

            {/* Permissions Info */}
            <Card className="border-border/50 bg-muted/20">
                <CardContent className="pt-6">
                    <div className="flex gap-3">
                        <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-medium">About Permissions</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                NovaX only requests the minimum permissions needed to schedule and publish posts.
                                We never post without your approval or access your DMs.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
