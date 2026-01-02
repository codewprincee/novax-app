"use client";

import { cn } from "@/lib/utils";
import { Twitter, Linkedin, Sparkles, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

type Platform = "twitter" | "linkedin";

interface AccountProfile {
    name?: string;
    username?: string;
    image?: string;
}

interface ComposerHeaderProps {
    selectedPlatforms: Platform[];
    activePlatform: Platform;
    onTogglePlatform: (platform: Platform) => void;
    onSetActivePlatform: (platform: Platform) => void;
    hasTwitter: boolean;
    hasLinkedIn: boolean;
    twitterProfile?: AccountProfile | null;
    linkedinProfile?: AccountProfile | null;
    lastSaved: Date | null;
    onOpenAI: () => void;
}

export function ComposerHeader({
    selectedPlatforms,
    activePlatform,
    onTogglePlatform,
    onSetActivePlatform,
    hasTwitter,
    hasLinkedIn,
    twitterProfile,
    linkedinProfile,
    lastSaved,
    onOpenAI,
}: ComposerHeaderProps) {
    const formatLastSaved = (date: Date) => {
        const now = new Date();
        const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
        if (diff < 60) return "Just now";
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
            {/* Platform Selector */}
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground mr-2">
                    Post to:
                </span>
                <TooltipProvider>
                    <div className="flex items-center gap-2">
                        {/* Twitter Platform Pill */}
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button
                                    onClick={() => hasTwitter && onTogglePlatform("twitter")}
                                    disabled={!hasTwitter}
                                    className={cn(
                                        "relative flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200",
                                        selectedPlatforms.includes("twitter")
                                            ? "border-[#1DA1F2] bg-[#1DA1F2]/10"
                                            : "border-border/50 bg-muted/30 hover:border-border",
                                        !hasTwitter && "opacity-50 cursor-not-allowed",
                                        activePlatform === "twitter" && selectedPlatforms.includes("twitter") && "ring-2 ring-[#1DA1F2]/30 ring-offset-2 ring-offset-background"
                                    )}
                                >
                                    {/* Selection Checkbox */}
                                    <div className={cn(
                                        "h-4 w-4 rounded border-2 flex items-center justify-center transition-colors",
                                        selectedPlatforms.includes("twitter")
                                            ? "bg-[#1DA1F2] border-[#1DA1F2]"
                                            : "border-muted-foreground/30"
                                    )}>
                                        {selectedPlatforms.includes("twitter") && (
                                            <Check className="h-3 w-3 text-white" />
                                        )}
                                    </div>

                                    {/* Platform Icon & Name */}
                                    <Twitter className={cn(
                                        "h-4 w-4",
                                        selectedPlatforms.includes("twitter") ? "text-[#1DA1F2]" : "text-muted-foreground"
                                    )} />
                                    <span className={cn(
                                        "text-sm font-medium",
                                        selectedPlatforms.includes("twitter") ? "text-foreground" : "text-muted-foreground"
                                    )}>
                                        Twitter
                                    </span>

                                    {/* Profile Avatar */}
                                    {twitterProfile?.image && selectedPlatforms.includes("twitter") && (
                                        <img
                                            src={twitterProfile.image}
                                            alt={twitterProfile.name || "Twitter"}
                                            className="h-5 w-5 rounded-full border border-[#1DA1F2]/30 ml-1"
                                        />
                                    )}
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>
                                {hasTwitter
                                    ? twitterProfile?.username
                                        ? `@${twitterProfile.username}`
                                        : "Twitter connected"
                                    : "Connect Twitter in Settings"}
                            </TooltipContent>
                        </Tooltip>

                        {/* LinkedIn Platform Pill */}
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button
                                    onClick={() => hasLinkedIn && onTogglePlatform("linkedin")}
                                    disabled={!hasLinkedIn}
                                    className={cn(
                                        "relative flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200",
                                        selectedPlatforms.includes("linkedin")
                                            ? "border-[#0A66C2] bg-[#0A66C2]/10"
                                            : "border-border/50 bg-muted/30 hover:border-border",
                                        !hasLinkedIn && "opacity-50 cursor-not-allowed",
                                        activePlatform === "linkedin" && selectedPlatforms.includes("linkedin") && "ring-2 ring-[#0A66C2]/30 ring-offset-2 ring-offset-background"
                                    )}
                                >
                                    {/* Selection Checkbox */}
                                    <div className={cn(
                                        "h-4 w-4 rounded border-2 flex items-center justify-center transition-colors",
                                        selectedPlatforms.includes("linkedin")
                                            ? "bg-[#0A66C2] border-[#0A66C2]"
                                            : "border-muted-foreground/30"
                                    )}>
                                        {selectedPlatforms.includes("linkedin") && (
                                            <Check className="h-3 w-3 text-white" />
                                        )}
                                    </div>

                                    {/* Platform Icon & Name */}
                                    <Linkedin className={cn(
                                        "h-4 w-4",
                                        selectedPlatforms.includes("linkedin") ? "text-[#0A66C2]" : "text-muted-foreground"
                                    )} />
                                    <span className={cn(
                                        "text-sm font-medium",
                                        selectedPlatforms.includes("linkedin") ? "text-foreground" : "text-muted-foreground"
                                    )}>
                                        LinkedIn
                                    </span>

                                    {/* Profile Avatar */}
                                    {linkedinProfile?.image && selectedPlatforms.includes("linkedin") && (
                                        <img
                                            src={linkedinProfile.image}
                                            alt={linkedinProfile.name || "LinkedIn"}
                                            className="h-5 w-5 rounded-full border border-[#0A66C2]/30 ml-1"
                                        />
                                    )}
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>
                                {hasLinkedIn
                                    ? linkedinProfile?.name || "LinkedIn connected"
                                    : "Connect LinkedIn in Settings"}
                            </TooltipContent>
                        </Tooltip>
                    </div>
                </TooltipProvider>
            </div>

            {/* Right Side: AI Button & Save Status */}
            <div className="flex items-center gap-3">
                {/* Last Saved Indicator */}
                {lastSaved && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>Saved {formatLastSaved(lastSaved)}</span>
                    </div>
                )}

                {/* AI Assist Button */}
                <Button
                    variant="outline"
                    size="sm"
                    onClick={onOpenAI}
                    className="gap-2 bg-gradient-to-r from-primary/10 to-amber-500/10 border-primary/30 hover:border-primary/50 hover:bg-primary/15"
                >
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="hidden sm:inline">AI Assist</span>
                </Button>
            </div>
        </div>
    );
}
