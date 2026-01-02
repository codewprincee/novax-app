"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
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
    PenSquare,
    ArrowRight,
    List,
    AlignLeft,
    Plus,
    Trash2,
    Maximize2,
    Minimize2,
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

interface CreatePostSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    hasTwitter: boolean;
    hasLinkedIn: boolean;
}

export function CreatePostSheet({
    open,
    onOpenChange,
    hasTwitter,
    hasLinkedIn,
}: CreatePostSheetProps) {
    const router = useRouter();
    const [prompt, setPrompt] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedPlatforms, setSelectedPlatforms] = useState<("twitter" | "linkedin")[]>([]);
    const [scheduleOption, setScheduleOption] = useState<"now" | "schedule">("now");
    const [postType, setPostType] = useState<"single" | "thread">("single");
    const [isExpanded, setIsExpanded] = useState(false);

    // Thread state
    const [threadTweets, setThreadTweets] = useState<string[]>([""]);

    // Initialize platforms when sheet opens
    useEffect(() => {
        if (open) {
            const platforms: ("twitter" | "linkedin")[] = [];
            if (hasTwitter) platforms.push("twitter");
            if (hasLinkedIn) platforms.push("linkedin");
            setSelectedPlatforms(platforms);
            setPostType("single");
            setThreadTweets([""]);
            setPrompt("");
            setIsExpanded(false);
        }
    }, [open, hasTwitter, hasLinkedIn]);

    const togglePlatform = (platform: "twitter" | "linkedin") => {
        if (platform === "twitter" && !hasTwitter) return;
        if (platform === "linkedin" && !hasLinkedIn) return;

        setSelectedPlatforms((prev) => {
            if (prev.includes(platform)) {
                if (prev.length === 1) return prev;
                return prev.filter((p) => p !== platform);
            }
            return [...prev, platform];
        });
    };

    const addTweet = () => {
        if (threadTweets.length < 10) {
            setThreadTweets([...threadTweets, ""]);
        }
    };

    const removeTweet = (index: number) => {
        if (threadTweets.length > 1) {
            setThreadTweets(threadTweets.filter((_, i) => i !== index));
        }
    };

    const updateTweet = (index: number, value: string) => {
        const newTweets = [...threadTweets];
        newTweets[index] = value;
        setThreadTweets(newTweets);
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

            if (postType === "thread" && selectedPlatforms.includes("twitter")) {
                // Generate thread
                const result = await api.generateThread({
                    topic: prompt,
                    threadLength: 5,
                });

                const data = result.data as { thread?: string[] } | undefined;
                if (result.success && data?.thread) {
                    setThreadTweets(data.thread);
                    toast.success("Thread generated! Review and edit your tweets.");
                } else {
                    toast.error(result.error || "Failed to generate thread");
                }
            } else {
                // Generate single post
                const result = await api.generatePost({
                    topic: prompt,
                    platform: platform,
                });

                const data = result.data as { content?: string } | undefined;
                if (result.success && data?.content) {
                    if (postType === "thread") {
                        setThreadTweets([data.content]);
                    } else {
                        sessionStorage.setItem("quickPostContent", data.content);
                        sessionStorage.setItem("quickPostPlatforms", JSON.stringify(selectedPlatforms));
                        sessionStorage.setItem("quickPostSchedule", scheduleOption);
                        onOpenChange(false);
                        router.push("/dashboard/create");
                        toast.success("Content generated! Review and schedule your post.");
                    }
                } else {
                    toast.error(result.error || "Failed to generate content");
                }
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to generate content");
        } finally {
            setIsLoading(false);
        }
    };

    const handlePostThread = async () => {
        const validTweets = threadTweets.filter(t => t.trim());
        if (validTweets.length === 0) {
            toast.error("Add content to your tweets");
            return;
        }

        setIsLoading(true);
        try {
            const response = await api.createPost({
                content: validTweets[0],
                platforms: ["twitter"],
                threadPosts: validTweets.length > 1
                    ? validTweets.slice(1).map(t => ({ content: t }))
                    : undefined,
            });

            if (!response.success) {
                throw new Error(response.error || "Failed to create post");
            }

            // Publish immediately if "now" is selected
            if (scheduleOption === "now" && response.data) {
                const postData = response.data as { _id?: string; id?: string };
                const postId = postData._id || postData.id;
                if (postId) {
                    await api.publishNow(postId);
                }
            }

            toast.success(scheduleOption === "now" ? "Thread posted!" : "Thread scheduled!");
            onOpenChange(false);
            router.push("/dashboard/schedule");
        } catch (error: any) {
            toast.error(error.message || "Failed to post thread");
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey && !isLoading && postType === "single") {
            e.preventDefault();
            handleGenerate();
        }
    };

    const handleGoToCreate = () => {
        onOpenChange(false);
        router.push("/dashboard/create");
    };

    const quickPrompts = [
        "Share a win",
        "Teach something",
        "Ask a question",
        "Announce news",
    ];

    const noAccounts = !hasTwitter && !hasLinkedIn;
    const hasThreadContent = threadTweets.some(t => t.trim());

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className={cn(
                    "p-0 flex flex-col [&>button]:hidden transition-all duration-300",
                    isExpanded ? "w-full sm:max-w-4xl" : "w-full sm:max-w-lg"
                )}
            >
                {/* Header */}
                <SheetHeader className="px-6 pt-6 pb-4 border-b border-border/30">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-orange-500 flex items-center justify-center">
                                <Sparkles className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <SheetTitle className="text-lg">Create a post</SheetTitle>
                                <SheetDescription>
                                    AI will generate engaging content for you
                                </SheetDescription>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="h-9 w-9"
                            title={isExpanded ? "Minimize" : "Expand"}
                        >
                            {isExpanded ? (
                                <Minimize2 className="h-4 w-4" />
                            ) : (
                                <Maximize2 className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </SheetHeader>

                {noAccounts ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                        <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                            <PenSquare className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Connect an account</h3>
                        <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                            Connect your Twitter or LinkedIn account to start creating and scheduling posts.
                        </p>
                        <Button onClick={() => {
                            onOpenChange(false);
                            router.push("/dashboard/settings");
                        }}>
                            Connect Accounts
                        </Button>
                    </div>
                ) : (
                    <>
                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-5">
                            {/* Post Type Toggle (Twitter only) */}
                            {hasTwitter && selectedPlatforms.includes("twitter") && (
                                <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
                                    <button
                                        onClick={() => {
                                            setPostType("single");
                                            setThreadTweets([""]);
                                        }}
                                        className={cn(
                                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                                            postType === "single"
                                                ? "bg-background text-foreground shadow-sm"
                                                : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        <AlignLeft className="h-4 w-4" />
                                        Single Post
                                    </button>
                                    <button
                                        onClick={() => setPostType("thread")}
                                        className={cn(
                                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                                            postType === "thread"
                                                ? "bg-background text-foreground shadow-sm"
                                                : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        <List className="h-4 w-4" />
                                        Thread
                                    </button>
                                </div>
                            )}

                            {postType === "single" ? (
                                <>
                                    {/* Input Area */}
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">
                                            What do you want to post about?
                                        </label>
                                        <Textarea
                                            value={prompt}
                                            onChange={(e) => setPrompt(e.target.value)}
                                            onKeyDown={handleKeyDown}
                                            placeholder="Type your idea... (e.g., 'Share 5 productivity tips I learned this week')"
                                            className="min-h-[120px] resize-none text-base focus:border-orange-500/50"
                                            disabled={isLoading}
                                        />
                                    </div>

                                    {/* Quick Prompts */}
                                    <div>
                                        <label className="text-sm font-medium mb-2 block text-muted-foreground">
                                            Quick prompts
                                        </label>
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
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* Thread Input Area */}
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">
                                            AI Prompt (describe your thread topic)
                                        </label>
                                        <Textarea
                                            value={prompt}
                                            onChange={(e) => setPrompt(e.target.value)}
                                            placeholder="e.g., 'Share 5 productivity tips for remote workers'"
                                            className="min-h-[80px] resize-none text-base focus:border-orange-500/50"
                                            disabled={isLoading}
                                        />
                                        <Button
                                            onClick={handleGenerate}
                                            disabled={!prompt.trim() || isLoading}
                                            size="sm"
                                            className="mt-2 bg-orange-500 hover:bg-orange-600"
                                        >
                                            {isLoading ? (
                                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                            ) : (
                                                <Sparkles className="h-4 w-4 mr-2" />
                                            )}
                                            Generate Thread
                                        </Button>
                                    </div>

                                    {/* Thread Tweets */}
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <label className="text-sm font-medium">
                                                Tweets ({threadTweets.length})
                                            </label>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={addTweet}
                                                disabled={threadTweets.length >= 10}
                                                className="text-primary"
                                            >
                                                <Plus className="h-4 w-4 mr-1" />
                                                Add Tweet
                                            </Button>
                                        </div>
                                        {threadTweets.map((tweet, index) => (
                                            <div key={index} className="relative">
                                                <div className="absolute -top-2 left-3 bg-background px-2 text-xs font-medium text-muted-foreground">
                                                    Tweet {index + 1}
                                                </div>
                                                <Textarea
                                                    value={tweet}
                                                    onChange={(e) => updateTweet(index, e.target.value)}
                                                    placeholder={`What's on your mind for tweet ${index + 1}?`}
                                                    className={cn(
                                                        "min-h-[100px] resize-none pt-4",
                                                        isExpanded && "min-h-[120px]"
                                                    )}
                                                    disabled={isLoading}
                                                />
                                                <div className="flex items-center justify-between mt-1 px-1">
                                                    <div className={cn(
                                                        "text-xs font-medium",
                                                        tweet.length > 280 ? "text-destructive" :
                                                            tweet.length > 260 ? "text-amber-500" : "text-muted-foreground"
                                                    )}>
                                                        {280 - tweet.length}
                                                    </div>
                                                    {threadTweets.length > 1 && (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => removeTweet(index)}
                                                            className="h-6 px-2 text-muted-foreground hover:text-destructive"
                                                        >
                                                            <Trash2 className="h-3 w-3" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* Platform Selection */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    Post to
                                </label>
                                <div className="flex items-center gap-2">
                                    {hasTwitter && (
                                        <button
                                            onClick={() => togglePlatform("twitter")}
                                            className={cn(
                                                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all border",
                                                selectedPlatforms.includes("twitter")
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-muted/50 hover:bg-muted text-muted-foreground border-border/30"
                                            )}
                                        >
                                            <Twitter className="h-4 w-4" />
                                            Twitter
                                        </button>
                                    )}
                                    {hasLinkedIn && postType === "single" && (
                                        <button
                                            onClick={() => togglePlatform("linkedin")}
                                            className={cn(
                                                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all border",
                                                selectedPlatforms.includes("linkedin")
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-muted/50 hover:bg-muted text-muted-foreground border-border/30"
                                            )}
                                        >
                                            <Linkedin className="h-4 w-4" />
                                            LinkedIn
                                        </button>
                                    )}
                                </div>
                                {postType === "thread" && hasLinkedIn && (
                                    <p className="text-xs text-muted-foreground mt-2">
                                        Threads are only supported on Twitter
                                    </p>
                                )}
                            </div>

                            {/* Schedule Option */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    When to post
                                </label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-full justify-between">
                                            <div className="flex items-center gap-2">
                                                {scheduleOption === "now" ? (
                                                    <>
                                                        <Zap className="h-4 w-4" />
                                                        Post immediately
                                                    </>
                                                ) : (
                                                    <>
                                                        <Calendar className="h-4 w-4" />
                                                        Schedule for later
                                                    </>
                                                )}
                                            </div>
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="start" className="w-[--radix-dropdown-menu-trigger-width]">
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
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="border-t border-border/30 p-4 space-y-3">
                            {postType === "single" ? (
                                <>
                                    <Button
                                        onClick={handleGenerate}
                                        disabled={!prompt.trim() || isLoading || selectedPlatforms.length === 0}
                                        className="w-full gap-2 h-11 bg-orange-500 hover:bg-orange-600"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Generating...
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="h-4 w-4" />
                                                Generate with AI
                                            </>
                                        )}
                                    </Button>
                                    <button
                                        onClick={handleGoToCreate}
                                        className="w-full text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-1 py-2"
                                    >
                                        Or write manually
                                        <ArrowRight className="h-3 w-3" />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        onClick={handlePostThread}
                                        disabled={!hasThreadContent || isLoading}
                                        className="w-full gap-2 h-11 bg-primary hover:bg-primary/90"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Posting...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="h-4 w-4" />
                                                {scheduleOption === "now" ? "Post Thread Now" : "Schedule Thread"}
                                            </>
                                        )}
                                    </Button>
                                    <button
                                        onClick={handleGoToCreate}
                                        className="w-full text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-1 py-2"
                                    >
                                        Go to full editor
                                        <ArrowRight className="h-3 w-3" />
                                    </button>
                                </>
                            )}
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}
