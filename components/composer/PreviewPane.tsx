"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Monitor, Smartphone, RefreshCw, Maximize2 } from "lucide-react";
import { useState } from "react";
import { TwitterPreview } from "./TwitterPreview";
import { LinkedInPreview } from "./LinkedInPreview";
import { UploadedMedia } from "@/components/CloudinaryUpload";

type Platform = "twitter" | "linkedin";
type ViewMode = "desktop" | "mobile";

interface PostContent {
    text: string;
    media: UploadedMedia[];
}

interface AccountProfile {
    name?: string;
    username?: string;
    image?: string;
}

interface PreviewPaneProps {
    activePlatform: Platform;
    twitterContent: PostContent[];
    linkedinContent: PostContent;
    isThreadMode: boolean;
    twitterProfile?: AccountProfile | null;
    linkedinProfile?: AccountProfile | null;
    onChangePlatform: (platform: Platform) => void;
    selectedPlatforms: Platform[];
}

export function PreviewPane({
    activePlatform,
    twitterContent,
    linkedinContent,
    isThreadMode,
    twitterProfile,
    linkedinProfile,
    onChangePlatform,
    selectedPlatforms,
}: PreviewPaneProps) {
    const [viewMode, setViewMode] = useState<ViewMode>("desktop");
    const [refreshKey, setRefreshKey] = useState(0);

    const hasTwitter = selectedPlatforms.includes("twitter");
    const hasLinkedIn = selectedPlatforms.includes("linkedin");

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <Card className="flex flex-col border-border/50 shadow-sm overflow-hidden">
            <CardContent className="flex flex-col p-0">
                {/* Preview Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-gradient-to-r from-muted/30 to-muted/10">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                {activePlatform === "twitter" ? (
                                    <Twitter className="h-4 w-4 text-[#1DA1F2]" />
                                ) : (
                                    <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                                )}
                            </div>
                            <div>
                                <span className="text-sm font-semibold">Live Preview</span>
                                <div className="flex items-center gap-1.5">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                    </span>
                                    <span className="text-[10px] text-muted-foreground">Real-time sync</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-2">
                        {/* Refresh Button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={handleRefresh}
                        >
                            <RefreshCw className="h-4 w-4" />
                        </Button>

                        {/* View Mode Toggle */}
                        <div className="flex items-center gap-0.5 bg-muted/50 rounded-lg p-0.5">
                            <Button
                                variant="ghost"
                                size="sm"
                                className={cn(
                                    "h-7 w-7 p-0 rounded-md",
                                    viewMode === "desktop" && "bg-background shadow-sm"
                                )}
                                onClick={() => setViewMode("desktop")}
                            >
                                <Monitor className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className={cn(
                                    "h-7 w-7 p-0 rounded-md",
                                    viewMode === "mobile" && "bg-background shadow-sm"
                                )}
                                onClick={() => setViewMode("mobile")}
                            >
                                <Smartphone className="h-3.5 w-3.5" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Platform Tabs */}
                {hasTwitter && hasLinkedIn && (
                    <div className="flex border-b border-border/50">
                        <button
                            onClick={() => onChangePlatform("twitter")}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-all duration-200 relative",
                                activePlatform === "twitter"
                                    ? "text-[#1DA1F2]"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                            )}
                        >
                            <Twitter className="h-4 w-4" />
                            Twitter
                            {activePlatform === "twitter" && (
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-[#1DA1F2] rounded-full" />
                            )}
                        </button>
                        <button
                            onClick={() => onChangePlatform("linkedin")}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-all duration-200 relative",
                                activePlatform === "linkedin"
                                    ? "text-[#0A66C2]"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                            )}
                        >
                            <Linkedin className="h-4 w-4" />
                            LinkedIn
                            {activePlatform === "linkedin" && (
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-[#0A66C2] rounded-full" />
                            )}
                        </button>
                    </div>
                )}

                {/* Preview Content */}
                <div className={cn(
                    "p-4 transition-all duration-300",
                    viewMode === "mobile" ? "bg-gradient-to-b from-muted/20 to-muted/5" : "bg-muted/5"
                )}>
                    <div
                        key={refreshKey}
                        className={cn(
                            "mx-auto transition-all duration-500 ease-out",
                            viewMode === "mobile" ? "max-w-[320px]" : "max-w-full"
                        )}
                    >
                        {/* Phone Frame for Mobile View */}
                        {viewMode === "mobile" && (
                            <div className="relative">
                                {/* Phone Bezel */}
                                <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-b from-gray-700 to-gray-900 shadow-xl" />
                                <div className="absolute -inset-2.5 rounded-[2.25rem] bg-gradient-to-b from-gray-800 to-gray-950" />

                                {/* Screen Bezel */}
                                <div className="absolute -inset-1.5 rounded-[2rem] bg-black" />

                                {/* Dynamic Island / Notch */}
                                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-full z-20 flex items-center justify-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-gray-800" />
                                    <div className="w-3 h-3 rounded-full bg-gray-800 ring-1 ring-gray-700" />
                                </div>

                                {/* Home Indicator */}
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-gray-600 rounded-full z-20" />
                            </div>
                        )}

                        {/* Platform Preview */}
                        <div className={cn(
                            "relative z-10 overflow-hidden",
                            viewMode === "mobile" && "rounded-[1.5rem] overflow-hidden"
                        )}>
                            {activePlatform === "twitter" ? (
                                <TwitterPreview
                                    content={twitterContent}
                                    isThreadMode={isThreadMode}
                                    profile={twitterProfile}
                                    isMobile={viewMode === "mobile"}
                                />
                            ) : (
                                <LinkedInPreview
                                    content={linkedinContent}
                                    profile={linkedinProfile}
                                    isMobile={viewMode === "mobile"}
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* Preview Footer */}
                <div className="px-4 py-2.5 border-t border-border/50 bg-muted/10">
                    <div className="flex items-center justify-between">
                        <p className="text-[10px] text-muted-foreground">
                            Preview is a simulation · Actual appearance may vary
                        </p>
                        {isThreadMode && twitterContent.length > 1 && activePlatform === "twitter" && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2] font-medium">
                                {twitterContent.length} tweets in thread
                            </span>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
