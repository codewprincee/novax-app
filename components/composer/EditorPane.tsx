"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CloudinaryUpload, UploadedMedia } from "@/components/CloudinaryUpload";
import {
    Plus,
    X,
    Sparkles,
    Wand2,
    Scissors,
    Expand,
    Hash,
    AtSign,
    Twitter,
    Linkedin,
    GripVertical,
} from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

type Platform = "twitter" | "linkedin";

interface PostContent {
    text: string;
    media: UploadedMedia[];
}

interface EditorPaneProps {
    activePlatform: Platform;
    twitterContent: PostContent[];
    linkedinContent: PostContent;
    isThreadMode: boolean;
    onUpdateTwitter: (index: number, text: string) => void;
    onUpdateLinkedin: (text: string) => void;
    onAddTwitterMedia: (index: number, media: UploadedMedia) => void;
    onRemoveTwitterMedia: (index: number, mediaId: string) => void;
    onAddLinkedinMedia: (media: UploadedMedia) => void;
    onRemoveLinkedinMedia: (mediaId: string) => void;
    onAddTweet: () => void;
    onRemoveTweet: (index: number) => void;
    onToggleThreadMode: (enabled: boolean) => void;
    onOpenAI: () => void;
}

const TWITTER_CHAR_LIMIT = 280;
const LINKEDIN_CHAR_LIMIT = 3000;

export function EditorPane({
    activePlatform,
    twitterContent,
    linkedinContent,
    isThreadMode,
    onUpdateTwitter,
    onUpdateLinkedin,
    onAddTwitterMedia,
    onRemoveTwitterMedia,
    onAddLinkedinMedia,
    onRemoveLinkedinMedia,
    onAddTweet,
    onRemoveTweet,
    onToggleThreadMode,
    onOpenAI,
}: EditorPaneProps) {
    const [focusedTweetIndex, setFocusedTweetIndex] = useState(0);

    const getCharLimit = () => activePlatform === "twitter" ? TWITTER_CHAR_LIMIT : LINKEDIN_CHAR_LIMIT;

    const getCharCount = (text: string) => {
        const limit = getCharLimit();
        const count = text.length;
        const percentage = (count / limit) * 100;
        return { count, limit, percentage, isOver: count > limit };
    };

    return (
        <Card className="flex flex-col border-border/50 shadow-sm">
            <CardContent className="flex flex-col p-0">
                {/* Editor Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-muted/20">
                    <div className="flex items-center gap-2">
                        {activePlatform === "twitter" ? (
                            <Twitter className="h-4 w-4 text-[#1DA1F2]" />
                        ) : (
                            <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                        )}
                        <span className="text-sm font-medium">
                            {activePlatform === "twitter" ? "Twitter" : "LinkedIn"} Editor
                        </span>
                    </div>

                    {/* Thread Toggle for Twitter */}
                    {activePlatform === "twitter" && (
                        <div className="flex items-center gap-2">
                            <Label htmlFor="thread-mode" className="text-xs text-muted-foreground cursor-pointer">
                                Thread Mode
                            </Label>
                            <Switch
                                id="thread-mode"
                                checked={isThreadMode}
                                onCheckedChange={onToggleThreadMode}
                                className="data-[state=checked]:bg-[#1DA1F2]"
                            />
                        </div>
                    )}
                </div>

                {/* Content Area */}
                <div className="p-4 space-y-4">
                    {activePlatform === "twitter" ? (
                        // Twitter Editor (with thread support)
                        <div className="space-y-4">
                            {twitterContent.map((tweet, index) => (
                                <TweetEditor
                                    key={index}
                                    index={index}
                                    content={tweet}
                                    isThreadMode={isThreadMode}
                                    isFocused={focusedTweetIndex === index}
                                    onFocus={() => setFocusedTweetIndex(index)}
                                    onUpdateText={(text) => onUpdateTwitter(index, text)}
                                    onAddMedia={(media) => onAddTwitterMedia(index, media)}
                                    onRemoveMedia={(mediaId) => onRemoveTwitterMedia(index, mediaId)}
                                    onRemove={() => onRemoveTweet(index)}
                                    canRemove={twitterContent.length > 1}
                                    onOpenAI={onOpenAI}
                                />
                            ))}

                            {/* Add Tweet Button */}
                            {isThreadMode && (
                                <button
                                    onClick={onAddTweet}
                                    className="w-full py-3 border-2 border-dashed border-border/50 rounded-xl text-muted-foreground hover:border-[#1DA1F2]/50 hover:text-[#1DA1F2] transition-colors flex items-center justify-center gap-2"
                                >
                                    <Plus className="h-4 w-4" />
                                    <span className="text-sm font-medium">Add Tweet</span>
                                </button>
                            )}
                        </div>
                    ) : (
                        // LinkedIn Editor
                        <LinkedInEditor
                            content={linkedinContent}
                            onUpdateText={onUpdateLinkedin}
                            onAddMedia={onAddLinkedinMedia}
                            onRemoveMedia={onRemoveLinkedinMedia}
                            onOpenAI={onOpenAI}
                        />
                    )}
                </div>

                {/* Inline AI Tools Bar */}
                <div className="border-t border-border/50 bg-muted/10 px-4 py-2">
                    <div className="flex items-center justify-between">
                        <TooltipProvider>
                            <div className="flex items-center gap-1">
                                <span className="text-xs text-muted-foreground mr-2">AI Tools:</span>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="sm" className="h-7 px-2 gap-1 text-xs" onClick={onOpenAI}>
                                            <Wand2 className="h-3 w-3" />
                                            Improve
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Enhance writing quality</TooltipContent>
                                </Tooltip>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="sm" className="h-7 px-2 gap-1 text-xs" onClick={onOpenAI}>
                                            <Scissors className="h-3 w-3" />
                                            Shorten
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Make more concise</TooltipContent>
                                </Tooltip>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="sm" className="h-7 px-2 gap-1 text-xs" onClick={onOpenAI}>
                                            <Expand className="h-3 w-3" />
                                            Expand
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Add more detail</TooltipContent>
                                </Tooltip>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="sm" className="h-7 px-2 gap-1 text-xs" onClick={onOpenAI}>
                                            <Hash className="h-3 w-3" />
                                            Hashtags
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Add relevant hashtags</TooltipContent>
                                </Tooltip>
                            </div>
                        </TooltipProvider>

                        <Button
                            variant="outline"
                            size="sm"
                            className="h-7 px-2 gap-1 text-xs border-primary/30 text-primary hover:bg-primary/10"
                            onClick={onOpenAI}
                        >
                            <Sparkles className="h-3 w-3" />
                            More AI
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

// Tweet Editor Component
interface TweetEditorProps {
    index: number;
    content: PostContent;
    isThreadMode: boolean;
    isFocused: boolean;
    onFocus: () => void;
    onUpdateText: (text: string) => void;
    onAddMedia: (media: UploadedMedia) => void;
    onRemoveMedia: (mediaId: string) => void;
    onRemove: () => void;
    canRemove: boolean;
    onOpenAI: () => void;
}

function TweetEditor({
    index,
    content,
    isThreadMode,
    isFocused,
    onFocus,
    onUpdateText,
    onAddMedia,
    onRemoveMedia,
    onRemove,
    canRemove,
    onOpenAI,
}: TweetEditorProps) {
    const charInfo = getTwitterCharInfo(content.text);

    return (
        <div
            className={cn(
                "relative rounded-xl border-2 transition-all duration-200",
                isFocused
                    ? "border-[#1DA1F2]/50 bg-[#1DA1F2]/5"
                    : "border-border/50 bg-background",
                isThreadMode && "pl-8"
            )}
        >
            {/* Thread Connector */}
            {isThreadMode && (
                <div className="absolute left-3 top-0 bottom-0 flex flex-col items-center">
                    <div className="w-0.5 h-4 bg-[#1DA1F2]/30" />
                    <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#1DA1F2] text-white text-xs font-medium">
                        {index + 1}
                    </div>
                    {index < 10 && <div className="w-0.5 flex-1 bg-[#1DA1F2]/30" />}
                </div>
            )}

            {/* Tweet Content */}
            <div className="p-3">
                <Textarea
                    value={content.text}
                    onChange={(e) => onUpdateText(e.target.value)}
                    onFocus={onFocus}
                    placeholder={index === 0 ? "What's happening?" : "Continue your thread..."}
                    className="min-h-[100px] resize-none border-0 bg-transparent focus-visible:ring-0 p-0 text-base"
                />

                {/* Media Preview */}
                {content.media.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                        {content.media.map((item) => (
                            <div
                                key={item.publicId}
                                className="relative group rounded-lg overflow-hidden bg-muted aspect-video"
                            >
                                {item.type === "image" ? (
                                    <img src={item.url} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <video src={item.url} className="w-full h-full object-cover" />
                                )}
                                <button
                                    onClick={() => onRemoveMedia(item.publicId)}
                                    className="absolute top-1 right-1 p-1 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/30">
                    <div className="flex items-center gap-1">
                        <CloudinaryUpload
                            onUpload={onAddMedia}
                            media={content.media}
                            maxFiles={4}
                            buttonOnly
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Character Count */}
                        <div className={cn(
                            "text-xs font-medium",
                            charInfo.isOver ? "text-red-500" : charInfo.percentage > 90 ? "text-amber-500" : "text-muted-foreground"
                        )}>
                            {charInfo.count}/{charInfo.limit}
                        </div>

                        {/* Progress Ring */}
                        <svg className="w-5 h-5 -rotate-90">
                            <circle
                                cx="10"
                                cy="10"
                                r="8"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="text-muted/30"
                            />
                            <circle
                                cx="10"
                                cy="10"
                                r="8"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeDasharray={`${Math.min(charInfo.percentage, 100) * 0.5} 50`}
                                className={cn(
                                    charInfo.isOver ? "text-red-500" : charInfo.percentage > 90 ? "text-amber-500" : "text-[#1DA1F2]"
                                )}
                            />
                        </svg>

                        {/* Remove Button */}
                        {canRemove && (
                            <button
                                onClick={onRemove}
                                className="p-1 text-muted-foreground hover:text-red-500 transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// LinkedIn Editor Component
interface LinkedInEditorProps {
    content: PostContent;
    onUpdateText: (text: string) => void;
    onAddMedia: (media: UploadedMedia) => void;
    onRemoveMedia: (mediaId: string) => void;
    onOpenAI: () => void;
}

function LinkedInEditor({
    content,
    onUpdateText,
    onAddMedia,
    onRemoveMedia,
    onOpenAI,
}: LinkedInEditorProps) {
    const charInfo = getLinkedInCharInfo(content.text);

    return (
        <div className="rounded-xl border-2 border-[#0A66C2]/30 bg-[#0A66C2]/5 p-4">
            <Textarea
                value={content.text}
                onChange={(e) => onUpdateText(e.target.value)}
                placeholder="Share your professional insights..."
                className="min-h-[200px] resize-none border-0 bg-transparent focus-visible:ring-0 p-0 text-base"
            />

            {/* Media Preview */}
            {content.media.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                    {content.media.map((item) => (
                        <div
                            key={item.publicId}
                            className="relative group rounded-lg overflow-hidden bg-muted aspect-video"
                        >
                            {item.type === "image" ? (
                                <img src={item.url} alt="" className="w-full h-full object-cover" />
                            ) : (
                                <video src={item.url} className="w-full h-full object-cover" />
                            )}
                            <button
                                onClick={() => onRemoveMedia(item.publicId)}
                                className="absolute top-1 right-1 p-1 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#0A66C2]/20">
                <div className="flex items-center gap-1">
                    <CloudinaryUpload
                        onUpload={onAddMedia}
                        media={content.media}
                        maxFiles={4}
                        buttonOnly
                    />
                </div>

                <div className={cn(
                    "text-xs font-medium",
                    charInfo.isOver ? "text-red-500" : charInfo.percentage > 90 ? "text-amber-500" : "text-muted-foreground"
                )}>
                    {charInfo.count}/{charInfo.limit}
                </div>
            </div>
        </div>
    );
}

// Helper functions
function getTwitterCharInfo(text: string) {
    const count = text.length;
    const limit = 280;
    const percentage = (count / limit) * 100;
    return { count, limit, percentage, isOver: count > limit };
}

function getLinkedInCharInfo(text: string) {
    const count = text.length;
    const limit = 3000;
    const percentage = (count / limit) * 100;
    return { count, limit, percentage, isOver: count > limit };
}
