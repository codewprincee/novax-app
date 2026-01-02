"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Sparkles,
    Send,
    Twitter,
    Linkedin,
    Loader2,
    ArrowRight,
    MessageSquare,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface QuickPostCardProps {
    hasTwitter: boolean;
    hasLinkedIn: boolean;
}

export function QuickPostCard({ hasTwitter, hasLinkedIn }: QuickPostCardProps) {
    const router = useRouter();
    const [prompt, setPrompt] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedPlatform, setSelectedPlatform] = useState<"twitter" | "linkedin">(
        hasTwitter ? "twitter" : "linkedin"
    );

    const handleQuickGenerate = async () => {
        if (!prompt.trim()) {
            toast.error("Enter what you want to post about");
            return;
        }

        setIsLoading(true);
        try {
            const result = await api.generatePost({
                topic: prompt,
                platform: selectedPlatform,
            });

            const data = result.data as { content?: string } | undefined;
            if (result.success && data?.content) {
                // Store in session storage and navigate
                sessionStorage.setItem("quickPostContent", data.content);
                sessionStorage.setItem("quickPostPlatform", selectedPlatform);
                router.push("/dashboard/create");
                toast.success("Content generated! Edit and schedule your post.");
            } else {
                toast.error(result.error || "Failed to generate content");
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to generate content");
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey && !isLoading) {
            e.preventDefault();
            handleQuickGenerate();
        }
    };

    if (!hasTwitter && !hasLinkedIn) {
        return (
            <Card className="border-0 shadow-sm bg-gradient-to-br from-primary/5 to-primary/10">
                <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Sparkles className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold">Connect Your Accounts</h3>
                            <p className="text-sm text-muted-foreground">
                                Link Twitter or LinkedIn to start creating posts
                            </p>
                        </div>
                        <Button asChild>
                            <Link href="/dashboard/settings">Connect</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-orange-500 flex items-center justify-center">
                            <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <CardTitle className="text-lg">Quick Create</CardTitle>
                    </div>
                    <Button variant="ghost" size="sm" asChild className="gap-1">
                        <Link href="/dashboard/create">
                            <MessageSquare className="h-4 w-4" />
                            Full Editor
                            <ArrowRight className="h-3 w-3 ml-1" />
                        </Link>
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Platform selector */}
                <div className="flex items-center gap-2">
                    {hasTwitter && (
                        <button
                            onClick={() => setSelectedPlatform("twitter")}
                            className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                                selectedPlatform === "twitter"
                                    ? "bg-slate-600 text-white"
                                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                            )}
                        >
                            <Twitter className="h-3.5 w-3.5" />
                            Twitter
                        </button>
                    )}
                    {hasLinkedIn && (
                        <button
                            onClick={() => setSelectedPlatform("linkedin")}
                            className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                                selectedPlatform === "linkedin"
                                    ? "bg-slate-700 text-white"
                                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                            )}
                        >
                            <Linkedin className="h-3.5 w-3.5" />
                            LinkedIn
                        </button>
                    )}
                </div>

                {/* Input area */}
                <div className="relative">
                    <Textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="What do you want to post about? (e.g., 'Share tips about productivity')"
                        className="min-h-[80px] pr-12 resize-none"
                        disabled={isLoading}
                    />
                    <Button
                        size="icon"
                        className="absolute bottom-2 right-2 h-8 w-8"
                        onClick={handleQuickGenerate}
                        disabled={!prompt.trim() || isLoading}
                    >
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                    </Button>
                </div>

                {/* Quick prompts */}
                <div className="flex flex-wrap gap-2">
                    {["Share a tip", "Announce something", "Ask a question", "Share a win"].map((q) => (
                        <button
                            key={q}
                            onClick={() => setPrompt(q)}
                            className="text-xs px-2.5 py-1 rounded-full bg-muted hover:bg-muted/80 text-muted-foreground transition-colors"
                        >
                            {q}
                        </button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
