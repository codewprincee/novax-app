"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Sparkles,
    Send,
    Twitter,
    Linkedin,
    Loader2,
    Calendar,
    ChevronDown,
    Zap,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface QuickCreateHeroProps {
    hasTwitter: boolean;
    hasLinkedIn: boolean;
}

export function QuickCreateHero({ hasTwitter, hasLinkedIn }: QuickCreateHeroProps) {
    const router = useRouter();
    const [prompt, setPrompt] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedPlatforms, setSelectedPlatforms] = useState<("twitter" | "linkedin")[]>(() => {
        const platforms: ("twitter" | "linkedin")[] = [];
        if (hasTwitter) platforms.push("twitter");
        if (hasLinkedIn) platforms.push("linkedin");
        return platforms;
    });
    const [scheduleOption, setScheduleOption] = useState<"now" | "schedule">("now");

    const togglePlatform = (platform: "twitter" | "linkedin") => {
        if (platform === "twitter" && !hasTwitter) return;
        if (platform === "linkedin" && !hasLinkedIn) return;

        setSelectedPlatforms((prev) => {
            if (prev.includes(platform)) {
                // Don't allow deselecting if it's the only one
                if (prev.length === 1) return prev;
                return prev.filter((p) => p !== platform);
            }
            return [...prev, platform];
        });
    };

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            toast.error("Enter what you want to post about");
            return;
        }

        if (selectedPlatforms.length === 0) {
            toast.error("Select at least one platform");
            return;
        }

        setIsLoading(true);
        try {
            const platform = selectedPlatforms.includes("twitter") ? "twitter" : "linkedin";
            const result = await api.generatePost({
                topic: prompt,
                platform: platform,
            });

            const data = result.data as { content?: string } | undefined;
            if (result.success && data?.content) {
                sessionStorage.setItem("quickPostContent", data.content);
                sessionStorage.setItem("quickPostPlatforms", JSON.stringify(selectedPlatforms));
                sessionStorage.setItem("quickPostSchedule", scheduleOption);
                router.push("/dashboard/create");
                toast.success("Content generated! Review and schedule your post.");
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
            handleGenerate();
        }
    };

    const quickPrompts = [
        "Share a win",
        "Teach something",
        "Ask a question",
        "Announce news",
    ];

    if (!hasTwitter && !hasLinkedIn) {
        return null;
    }

    return (
        <Card className="border-0 shadow-sm bg-card overflow-hidden">
            <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-orange-500 flex items-center justify-center">
                        <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-lg">What do you want to post about?</h2>
                        <p className="text-sm text-muted-foreground">AI will generate engaging content for you</p>
                    </div>
                </div>

                {/* Input Area */}
                <div className="space-y-4">
                    <Textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your idea... (e.g., 'Share 5 productivity tips I learned this week')"
                        className="min-h-[100px] resize-none text-base focus:border-primary/50"
                        disabled={isLoading}
                    />

                    {/* Quick Prompts */}
                    <div className="flex flex-wrap gap-2">
                        {quickPrompts.map((qp) => (
                            <button
                                key={qp}
                                onClick={() => setPrompt(qp)}
                                className="text-sm px-3 py-1.5 rounded-full bg-muted hover:bg-muted/80 text-muted-foreground transition-colors border border-transparent hover:border-border/40"
                            >
                                {qp}
                            </button>
                        ))}
                    </div>

                    {/* Bottom Actions */}
                    <div className="flex items-center justify-between pt-2">
                        {/* Platform Toggles */}
                        <div className="flex items-center gap-2">
                            {hasTwitter && (
                                <button
                                    onClick={() => togglePlatform("twitter")}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all border",
                                        selectedPlatforms.includes("twitter")
                                            ? "bg-orange-500 text-white border-orange-500"
                                            : "bg-muted/50 hover:bg-muted text-muted-foreground border-border/30"
                                    )}
                                >
                                    <Twitter className="h-4 w-4" />
                                    Twitter
                                </button>
                            )}
                            {hasLinkedIn && (
                                <button
                                    onClick={() => togglePlatform("linkedin")}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all border",
                                        selectedPlatforms.includes("linkedin")
                                            ? "bg-orange-500 text-white border-orange-500"
                                            : "bg-muted/50 hover:bg-muted text-muted-foreground border-border/30"
                                    )}
                                >
                                    <Linkedin className="h-4 w-4" />
                                    LinkedIn
                                </button>
                            )}
                        </div>

                        {/* Schedule & Send */}
                        <div className="flex items-center gap-2">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="gap-2">
                                        <Calendar className="h-4 w-4" />
                                        {scheduleOption === "now" ? "Post now" : "Schedule"}
                                        <ChevronDown className="h-3 w-3" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => setScheduleOption("now")}>
                                        <Zap className="h-4 w-4 mr-2" />
                                        Post immediately
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setScheduleOption("schedule")}>
                                        <Calendar className="h-4 w-4 mr-2" />
                                        Schedule for later
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            <Button
                                onClick={handleGenerate}
                                disabled={!prompt.trim() || isLoading || selectedPlatforms.length === 0}
                                className="gap-2 px-6"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-4 w-4" />
                                        Generate
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
