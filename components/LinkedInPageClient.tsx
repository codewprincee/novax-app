"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Linkedin, Loader2, CheckCircle2, PenLine, Settings,
    ExternalLink, Trash2, AlertTriangle
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import Link from "next/link";

interface LinkedInPageClientProps {
    linkedinAccount: any;
    syncStatus?: any;
    voiceProfile?: any;
}

export function LinkedInPageClient({
    linkedinAccount: initialAccount,
}: LinkedInPageClientProps) {
    const [linkedinAccount, setLinkedinAccount] = useState(initialAccount);
    const [isConnecting, setIsConnecting] = useState(false);
    const [isDisconnecting, setIsDisconnecting] = useState(false);
    const [isCheckingAccount, setIsCheckingAccount] = useState(!initialAccount);

    // Refresh account status on mount (in case server data was stale)
    useEffect(() => {
        const refreshAccountStatus = async () => {
            setIsCheckingAccount(true);
            try {
                const result = await api.getAccounts();
                if (result.success && result.data) {
                    const accountsData = result.data;
                    let accountsList: any[] = [];

                    if (Array.isArray(accountsData)) {
                        accountsList = accountsData;
                    } else if (accountsData && typeof accountsData === 'object') {
                        accountsList = (accountsData as any).accounts || [];
                    }

                    const linkedin = accountsList.find((a: any) =>
                        a.provider === 'linkedin' || a.platform === 'linkedin'
                    );
                    if (linkedin) {
                        setLinkedinAccount(linkedin);
                    }
                }
            } catch (error) {
                console.error("Failed to refresh account status:", error);
            } finally {
                setIsCheckingAccount(false);
            }
        };

        if (!linkedinAccount) {
            refreshAccountStatus();
        } else {
            setIsCheckingAccount(false);
        }
    }, []);

    const handleConnect = async () => {
        setIsConnecting(true);
        try {
            await api.connectLinkedIn();
        } catch (error: any) {
            const errorMessage = error.message?.toLowerCase() || "";

            if (errorMessage.includes("unauthorized") || errorMessage.includes("token")) {
                toast.error("Session expired. Please log in again.", {
                    description: "Your session has expired. Refresh the page and try again."
                });
            } else if (errorMessage.includes("rate limit")) {
                toast.error("Too many requests", {
                    description: "LinkedIn is limiting requests. Please wait a few minutes and try again."
                });
            } else if (errorMessage.includes("network") || errorMessage.includes("fetch")) {
                toast.error("Connection failed", {
                    description: "Check your internet connection and try again."
                });
            } else {
                toast.error("Failed to connect LinkedIn", {
                    description: error.message || "Please try again or contact support if the issue persists."
                });
            }
            setIsConnecting(false);
        }
    };

    const handleDisconnect = async () => {
        if (!linkedinAccount?._id) return;

        setIsDisconnecting(true);
        try {
            const result = await api.disconnectAccount(linkedinAccount._id);
            if (result.success) {
                setLinkedinAccount(null);
                toast.success("LinkedIn account disconnected");
            } else {
                toast.error("Failed to disconnect account");
            }
        } catch (error) {
            toast.error("Failed to disconnect account");
        } finally {
            setIsDisconnecting(false);
        }
    };

    // Loading state while checking account
    if (isCheckingAccount) {
        return (
            <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                    <Loader2 className="h-10 w-10 animate-spin text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Checking LinkedIn connection...</p>
                </CardContent>
            </Card>
        );
    }

    // Not connected state
    if (!linkedinAccount) {
        return (
            <Card className="border-2 border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="rounded-full bg-[#0A66C2]/10 p-6 mb-6">
                        <Linkedin className="h-12 w-12 text-[#0A66C2]" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Connect Your LinkedIn</h2>
                    <p className="text-muted-foreground text-center max-w-md mb-6">
                        Connect your LinkedIn account to schedule and publish posts directly from NovaX.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 w-full max-w-lg">
                        <div className="flex items-start gap-3 p-4 border rounded-lg">
                            <PenLine className="h-5 w-5 text-[#0A66C2] mt-0.5" />
                            <div>
                                <p className="font-medium text-sm">Publish Posts</p>
                                <p className="text-xs text-muted-foreground">Post directly to LinkedIn</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 border rounded-lg">
                            <Settings className="h-5 w-5 text-[#0A66C2] mt-0.5" />
                            <div>
                                <p className="font-medium text-sm">Schedule Content</p>
                                <p className="text-xs text-muted-foreground">Plan posts in advance</p>
                            </div>
                        </div>
                    </div>

                    <Button onClick={handleConnect} disabled={isConnecting} size="lg" className="gap-2 bg-[#0A66C2] hover:bg-[#0A66C2]/90">
                        {isConnecting ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <Linkedin className="h-5 w-5" />
                        )}
                        {isConnecting ? "Connecting..." : "Connect LinkedIn"}
                    </Button>
                </CardContent>
            </Card>
        );
    }

    // Connected state
    return (
        <div className="space-y-6">
            {/* Connection Status Card */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-[#0A66C2]/10 p-2">
                                <Linkedin className="h-6 w-6 text-[#0A66C2]" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">LinkedIn Connected</CardTitle>
                                <CardDescription>
                                    {linkedinAccount.displayName || linkedinAccount.userName || linkedinAccount.username || "Account connected"}
                                </CardDescription>
                            </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Connected
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    {/* Account Info */}
                    <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg mb-6">
                        {linkedinAccount.avatarUrl ? (
                            <img
                                src={linkedinAccount.avatarUrl}
                                alt={linkedinAccount.displayName || "Profile"}
                                className="h-14 w-14 rounded-full"
                            />
                        ) : (
                            <div className="h-14 w-14 rounded-full bg-[#0A66C2]/20 flex items-center justify-center">
                                <Linkedin className="h-7 w-7 text-[#0A66C2]" />
                            </div>
                        )}
                        <div className="flex-1">
                            <p className="font-semibold">
                                {linkedinAccount.displayName || linkedinAccount.userName || "LinkedIn User"}
                            </p>
                            {linkedinAccount.username && (
                                <p className="text-sm text-muted-foreground">@{linkedinAccount.username}</p>
                            )}
                        </div>
                        <a
                            href={`https://www.linkedin.com/in/${linkedinAccount.username || linkedinAccount.platformUserId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-[#0A66C2] hover:underline flex items-center gap-1"
                        >
                            View Profile
                            <ExternalLink className="h-3 w-3" />
                        </a>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link href="/dashboard/create">
                            <Card className="border-2 border-dashed hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer h-full">
                                <CardContent className="flex items-center gap-4 p-4">
                                    <div className="rounded-lg bg-primary/10 p-3">
                                        <PenLine className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Create Post</p>
                                        <p className="text-sm text-muted-foreground">Write and publish to LinkedIn</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href="/dashboard/queue">
                            <Card className="border-2 border-dashed hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer h-full">
                                <CardContent className="flex items-center gap-4 p-4">
                                    <div className="rounded-lg bg-primary/10 p-3">
                                        <Settings className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">View Queue</p>
                                        <p className="text-sm text-muted-foreground">See scheduled LinkedIn posts</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    </div>
                </CardContent>
            </Card>

            {/* Disconnect Section */}
            <Card className="border-destructive/20">
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                        Danger Zone
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-sm">Disconnect LinkedIn Account</p>
                            <p className="text-sm text-muted-foreground">
                                Remove this LinkedIn account from NovaX. You can reconnect anytime.
                            </p>
                        </div>
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={handleDisconnect}
                            disabled={isDisconnecting}
                            className="gap-2"
                        >
                            {isDisconnecting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Trash2 className="h-4 w-4" />
                            )}
                            Disconnect
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
