"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Flame, LinkIcon, AlertCircle } from "lucide-react";
import { CreatePostSheet } from "@/components/CreatePostSheet";

interface DashboardHeaderProps {
    firstName: string;
    greeting: string;
    streak: number;
    hasTwitter: boolean;
    hasLinkedIn: boolean;
}

export function DashboardHeader({
    firstName,
    greeting,
    streak,
    hasTwitter,
    hasLinkedIn,
}: DashboardHeaderProps) {
    const [createSheetOpen, setCreateSheetOpen] = useState(false);
    const noAccountsConnected = !hasTwitter && !hasLinkedIn;

    return (
        <>
            <div className="relative rounded-2xl bg-gradient-to-br from-card via-card to-muted/30 border border-border/50 p-6 overflow-hidden">
                {/* Subtle decorative element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        {/* Avatar/Greeting Icon */}
                        <div className="hidden sm:flex h-14 w-14 rounded-2xl bg-primary/10 items-center justify-center flex-shrink-0">
                            <span className="text-2xl">👋</span>
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                                    {greeting}, {firstName}
                                </h1>
                                {streak > 0 && (
                                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-accent/20 to-orange-500/20 border border-accent/30">
                                        <Flame className="h-4 w-4 text-accent" />
                                        <span className="text-sm font-bold text-accent">{streak}</span>
                                    </div>
                                )}
                            </div>
                            <p className="text-muted-foreground text-sm mt-1">
                                {noAccountsConnected
                                    ? "Connect an account to start posting"
                                    : "Let's create something great today"}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        {noAccountsConnected && (
                            <Button
                                size="lg"
                                variant="outline"
                                className="gap-2 border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
                                asChild
                            >
                                <Link href="/dashboard/settings">
                                    <LinkIcon className="h-4 w-4" />
                                    Connect
                                </Link>
                            </Button>
                        )}
                        <Button
                            size="lg"
                            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                            onClick={() => setCreateSheetOpen(true)}
                        >
                            <Sparkles className="h-4 w-4" />
                            New Post
                        </Button>
                    </div>
                </div>
            </div>

            {/* Warning banner when no accounts connected */}
            {noAccountsConnected && (
                <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
                    <div className="flex-1">
                        <p className="font-medium text-amber-900 dark:text-amber-100">No accounts connected</p>
                        <p className="text-sm text-amber-700 dark:text-amber-300">
                            Connect Twitter or LinkedIn to start scheduling posts.
                        </p>
                    </div>
                    <Button size="sm" variant="outline" className="border-amber-500 text-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/30" asChild>
                        <Link href="/dashboard/settings">
                            Connect
                        </Link>
                    </Button>
                </div>
            )}

            <CreatePostSheet
                open={createSheetOpen}
                onOpenChange={setCreateSheetOpen}
                hasTwitter={hasTwitter}
                hasLinkedIn={hasLinkedIn}
            />
        </>
    );
}
