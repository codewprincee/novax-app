"use client";

import { cn } from "@/lib/utils";
import { UploadedMedia } from "@/components/CloudinaryUpload";
import {
    ThumbsUp,
    MessageSquare,
    Repeat,
    Send,
    Globe,
    MoreHorizontal,
} from "lucide-react";

interface PostContent {
    text: string;
    media: UploadedMedia[];
}

interface AccountProfile {
    name?: string;
    username?: string;
    image?: string;
}

interface LinkedInPreviewProps {
    content: PostContent;
    profile?: AccountProfile | null;
    isMobile?: boolean;
}

export function LinkedInPreview({
    content,
    profile,
    isMobile = false,
}: LinkedInPreviewProps) {
    const displayName = profile?.name || "Your Name";
    const headline = "Your headline will appear here";
    const avatar = profile?.image || "/default-avatar.png";

    // Parse text for hashtags and mentions
    const formatText = (text: string) => {
        if (!text) return <span className="text-muted-foreground">Your LinkedIn post will appear here...</span>;

        const parts = text.split(/(\s+)/);
        return parts.map((part, i) => {
            if (part.startsWith("#")) {
                return <span key={i} className="text-[#0A66C2] font-medium">{part}</span>;
            }
            if (part.startsWith("@")) {
                return <span key={i} className="text-[#0A66C2] font-medium">{part}</span>;
            }
            if (part.match(/https?:\/\/[^\s]+/)) {
                return <span key={i} className="text-[#0A66C2]">{part}</span>;
            }
            return part;
        });
    };

    // Truncate long text with "...see more"
    const shouldTruncate = content.text.length > 300;
    const displayText = shouldTruncate ? content.text.slice(0, 300) : content.text;

    return (
        <div className={cn(
            "bg-white dark:bg-[#1B1F23] rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm",
            isMobile && "text-sm"
        )}>
            {/* Post Header */}
            <div className="p-4 pb-2">
                <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div className={cn(
                        "rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0",
                        isMobile ? "h-10 w-10" : "h-12 w-12"
                    )}>
                        {avatar && avatar !== "/default-avatar.png" ? (
                            <img src={avatar} alt="" className="h-full w-full object-cover" />
                        ) : (
                            <div className="h-full w-full flex items-center justify-center text-gray-400 text-lg font-semibold">
                                {displayName.charAt(0).toUpperCase()}
                            </div>
                        )}
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white leading-tight">
                                    {displayName}
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {headline}
                                </p>
                                <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                    <span>now</span>
                                    <span>•</span>
                                    <Globe className="h-3 w-3" />
                                </div>
                            </div>
                            <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 p-1 -m-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                                <MoreHorizontal className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
                <div className={cn(
                    "text-gray-900 dark:text-white whitespace-pre-wrap break-words",
                    isMobile ? "text-sm" : "text-[14px]"
                )}>
                    {formatText(displayText)}
                    {shouldTruncate && (
                        <button className="text-gray-500 hover:text-[#0A66C2] ml-1">
                            ...see more
                        </button>
                    )}
                </div>
            </div>

            {/* Media */}
            {content.media.length > 0 && (
                <div className={cn(
                    "border-y border-gray-200 dark:border-gray-700",
                    content.media.length === 1 && "aspect-video",
                    content.media.length === 2 && "grid grid-cols-2",
                    content.media.length === 3 && "grid grid-cols-2",
                    content.media.length === 4 && "grid grid-cols-2"
                )}>
                    {content.media.map((item, index) => (
                        <div
                            key={item.publicId}
                            className={cn(
                                "bg-gray-100 dark:bg-gray-800",
                                content.media.length === 1 && "w-full h-full",
                                content.media.length === 3 && index === 0 && "row-span-2",
                                content.media.length > 1 && "aspect-square"
                            )}
                        >
                            {item.type === "image" ? (
                                <img
                                    src={item.url}
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <video
                                    src={item.url}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Engagement Stats */}
            <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                        <div className="h-4 w-4 rounded-full bg-[#0A66C2] flex items-center justify-center">
                            <ThumbsUp className="h-2.5 w-2.5 text-white" />
                        </div>
                        <div className="h-4 w-4 rounded-full bg-red-500 flex items-center justify-center">
                            <span className="text-[8px]">❤️</span>
                        </div>
                    </div>
                    <span>0</span>
                </div>
                <div className="flex items-center gap-3">
                    <span>0 comments</span>
                    <span>0 reposts</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="px-2 py-1 flex items-center justify-between">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <ThumbsUp className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
                    <span className={cn("font-medium", isMobile ? "text-xs" : "text-sm")}>Like</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <MessageSquare className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
                    <span className={cn("font-medium", isMobile ? "text-xs" : "text-sm")}>Comment</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <Repeat className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
                    <span className={cn("font-medium", isMobile ? "text-xs" : "text-sm")}>Repost</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <Send className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
                    <span className={cn("font-medium", isMobile ? "text-xs" : "text-sm")}>Send</span>
                </button>
            </div>
        </div>
    );
}
