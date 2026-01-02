"use client";

import { cn } from "@/lib/utils";
import { UploadedMedia } from "@/components/CloudinaryUpload";
import {
    MessageCircle,
    Repeat2,
    Heart,
    Share,
    BarChart2,
    MoreHorizontal,
    Verified,
    Bookmark,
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

interface TwitterPreviewProps {
    content: PostContent[];
    isThreadMode: boolean;
    profile?: AccountProfile | null;
    isMobile?: boolean;
}

export function TwitterPreview({
    content,
    isThreadMode,
    profile,
    isMobile = false,
}: TwitterPreviewProps) {
    const displayName = profile?.name || "Your Name";
    const username = profile?.username || "username";
    const avatar = profile?.image || "/default-avatar.png";

    // Parse text for hashtags and mentions
    const formatText = (text: string) => {
        if (!text) {
            return (
                <span className="text-gray-500 italic">
                    Start typing to see your tweet preview...
                </span>
            );
        }

        const parts = text.split(/(\s+)/);
        return parts.map((part, i) => {
            if (part.startsWith("#")) {
                return <span key={i} className="text-[#1DA1F2] hover:underline cursor-pointer">{part}</span>;
            }
            if (part.startsWith("@")) {
                return <span key={i} className="text-[#1DA1F2] hover:underline cursor-pointer">{part}</span>;
            }
            if (part.match(/https?:\/\/[^\s]+/)) {
                return <span key={i} className="text-[#1DA1F2] hover:underline cursor-pointer">{part}</span>;
            }
            return part;
        });
    };

    return (
        <div className={cn(
            "bg-black text-white overflow-hidden",
            !isMobile && "rounded-xl border border-gray-800"
        )}>
            {/* Twitter Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
                <div className="flex items-center gap-4">
                    <span className="font-bold text-lg">Post</span>
                </div>
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            </div>

            {content.map((tweet, index) => (
                <div
                    key={index}
                    className={cn(
                        "relative",
                        index > 0 && "border-t border-gray-800"
                    )}
                >
                    {/* Thread Connector Line */}
                    {isThreadMode && index < content.length - 1 && (
                        <div className="absolute left-[30px] top-[56px] bottom-0 w-0.5 bg-gray-700" />
                    )}

                    <div className="p-4">
                        <div className="flex gap-3">
                            {/* Avatar */}
                            <div className="flex-shrink-0 relative">
                                <div className={cn(
                                    "rounded-full overflow-hidden bg-gray-800 ring-1 ring-gray-700",
                                    isMobile ? "h-10 w-10" : "h-11 w-11"
                                )}>
                                    {avatar && avatar !== "/default-avatar.png" ? (
                                        <img src={avatar} alt="" className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-primary/50 to-primary text-white text-lg font-bold">
                                            {displayName.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                {/* Header */}
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-1 min-w-0 flex-wrap">
                                        <span className="font-bold text-white truncate hover:underline cursor-pointer">
                                            {displayName}
                                        </span>
                                        <Verified className="h-[18px] w-[18px] text-[#1DA1F2] flex-shrink-0" fill="#1DA1F2" />
                                        <span className="text-gray-500 truncate">@{username}</span>
                                        <span className="text-gray-500 flex-shrink-0">·</span>
                                        <span className="text-gray-500 hover:underline cursor-pointer flex-shrink-0">now</span>
                                    </div>
                                    <button className="text-gray-500 hover:text-[#1DA1F2] p-1.5 -m-1.5 rounded-full hover:bg-[#1DA1F2]/10 transition-colors flex-shrink-0">
                                        <MoreHorizontal className="h-5 w-5" />
                                    </button>
                                </div>

                                {/* Thread indicator */}
                                {isThreadMode && index > 0 && (
                                    <div className="flex items-center gap-1 mt-0.5 mb-1">
                                        <span className="text-xs text-gray-500">
                                            Replying to <span className="text-[#1DA1F2]">@{username}</span>
                                        </span>
                                    </div>
                                )}

                                {/* Tweet Text */}
                                <div className={cn(
                                    "mt-1 text-white whitespace-pre-wrap break-words leading-relaxed",
                                    isMobile ? "text-[14px]" : "text-[15px]"
                                )}>
                                    {formatText(tweet.text)}
                                </div>

                                {/* Media */}
                                {tweet.media.length > 0 && (
                                    <div className={cn(
                                        "mt-3 rounded-2xl overflow-hidden border border-gray-800",
                                        tweet.media.length === 1 && "aspect-[16/9]",
                                        tweet.media.length === 2 && "grid grid-cols-2 gap-0.5 aspect-[2/1]",
                                        tweet.media.length === 3 && "grid grid-cols-2 gap-0.5",
                                        tweet.media.length === 4 && "grid grid-cols-2 gap-0.5 aspect-square"
                                    )}>
                                        {tweet.media.map((item, mediaIndex) => (
                                            <div
                                                key={item.publicId}
                                                className={cn(
                                                    "bg-gray-900 overflow-hidden",
                                                    tweet.media.length === 1 && "w-full h-full",
                                                    tweet.media.length === 3 && mediaIndex === 0 && "row-span-2"
                                                )}
                                            >
                                                {item.type === "image" ? (
                                                    <img
                                                        src={item.url}
                                                        alt=""
                                                        className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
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

                                {/* Actions */}
                                <div className="flex items-center justify-between mt-3 -ml-2">
                                    <button className="flex items-center gap-1 text-gray-500 hover:text-[#1DA1F2] group transition-colors">
                                        <div className="p-2 rounded-full group-hover:bg-[#1DA1F2]/10 transition-colors">
                                            <MessageCircle className={cn(isMobile ? "h-4 w-4" : "h-[18px] w-[18px]")} />
                                        </div>
                                        <span className="text-xs group-hover:text-[#1DA1F2]">0</span>
                                    </button>
                                    <button className="flex items-center gap-1 text-gray-500 hover:text-green-500 group transition-colors">
                                        <div className="p-2 rounded-full group-hover:bg-green-500/10 transition-colors">
                                            <Repeat2 className={cn(isMobile ? "h-4 w-4" : "h-[18px] w-[18px]")} />
                                        </div>
                                        <span className="text-xs group-hover:text-green-500">0</span>
                                    </button>
                                    <button className="flex items-center gap-1 text-gray-500 hover:text-pink-500 group transition-colors">
                                        <div className="p-2 rounded-full group-hover:bg-pink-500/10 transition-colors">
                                            <Heart className={cn(isMobile ? "h-4 w-4" : "h-[18px] w-[18px]")} />
                                        </div>
                                        <span className="text-xs group-hover:text-pink-500">0</span>
                                    </button>
                                    <button className="flex items-center gap-1 text-gray-500 hover:text-[#1DA1F2] group transition-colors">
                                        <div className="p-2 rounded-full group-hover:bg-[#1DA1F2]/10 transition-colors">
                                            <BarChart2 className={cn(isMobile ? "h-4 w-4" : "h-[18px] w-[18px]")} />
                                        </div>
                                        <span className="text-xs group-hover:text-[#1DA1F2]">0</span>
                                    </button>
                                    <div className="flex items-center gap-0">
                                        <button className="text-gray-500 hover:text-[#1DA1F2] group transition-colors">
                                            <div className="p-2 rounded-full group-hover:bg-[#1DA1F2]/10 transition-colors">
                                                <Bookmark className={cn(isMobile ? "h-4 w-4" : "h-[18px] w-[18px]")} />
                                            </div>
                                        </button>
                                        <button className="text-gray-500 hover:text-[#1DA1F2] group transition-colors">
                                            <div className="p-2 rounded-full group-hover:bg-[#1DA1F2]/10 transition-colors">
                                                <Share className={cn(isMobile ? "h-4 w-4" : "h-[18px] w-[18px]")} />
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Thread Footer */}
            {isThreadMode && content.length > 1 && (
                <div className="px-4 py-3 border-t border-gray-800 bg-gray-900/50">
                    <div className="flex items-center justify-center gap-2">
                        <div className="flex -space-x-2">
                            <div className="h-5 w-5 rounded-full bg-[#1DA1F2]/20 border-2 border-black flex items-center justify-center">
                                <span className="text-[8px] text-[#1DA1F2] font-bold">1</span>
                            </div>
                            <div className="h-5 w-5 rounded-full bg-[#1DA1F2]/20 border-2 border-black flex items-center justify-center">
                                <span className="text-[8px] text-[#1DA1F2] font-bold">{content.length}</span>
                            </div>
                        </div>
                        <p className="text-xs text-[#1DA1F2] font-medium">
                            Show this thread
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
