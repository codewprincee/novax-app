"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import {
    Loader2, Twitter, Linkedin, Sparkles,
    Send, Check, X, Wand2, Image as ImageIcon,
    AlignLeft, List, Plus, Trash2, Calendar, Clock, PartyPopper, Lightbulb, Copy, Zap
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { CloudinaryUpload, UploadedMedia } from "@/components/CloudinaryUpload";

type Platform = "twitter" | "linkedin";
type PostContent = { text: string; media: UploadedMedia[] };

interface AccountProfile {
    name?: string;
    username?: string;
    image?: string;
}

interface CreatePostFormProps {
    hasTwitter: boolean;
    hasLinkedIn: boolean;
    twitterProfile?: AccountProfile | null;
    linkedinProfile?: AccountProfile | null;
    initialContent?: string;
}

export function CreatePostForm({ hasTwitter, hasLinkedIn, initialContent }: CreatePostFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);

    const [platforms, setPlatforms] = useState<Platform[]>(() => {
        const p: Platform[] = [];
        if (hasTwitter) p.push("twitter");
        if (hasLinkedIn) p.push("linkedin");
        return p;
    });
    const [activePlatform, setActivePlatform] = useState<Platform>(hasTwitter ? "twitter" : "linkedin");

    const [twitterContent, setTwitterContent] = useState<PostContent[]>([{ text: initialContent || "", media: [] }]);
    const [linkedinContent, setLinkedinContent] = useState<PostContent>({ text: initialContent || "", media: [] });
    const [isThreadMode, setIsThreadMode] = useState(false);

    // Update content when initialContent changes (from AI Chat)
    useEffect(() => {
        if (initialContent) {
            setTwitterContent([{ text: initialContent, media: [] }]);
            setLinkedinContent({ text: initialContent, media: [] });
        }
    }, [initialContent]);

    const [aiPrompt, setAiPrompt] = useState("");
    const [showAiDialog, setShowAiDialog] = useState(false);
    const [aiPostType, setAiPostType] = useState<"single" | "thread">("single");

    const [showPreviewDialog, setShowPreviewDialog] = useState(false);
    const [previewTwitterContent, setPreviewTwitterContent] = useState<string[]>([]);
    const [previewLinkedinContent, setPreviewLinkedinContent] = useState("");

    const [scheduleDate, setScheduleDate] = useState("");
    const [scheduleTime, setScheduleTime] = useState("");
    const [bestTimes, setBestTimes] = useState<{ day: string; hour: number; score: number }[]>([]);
    const [loadingBestTimes, setLoadingBestTimes] = useState(false);
    const [showCelebration, setShowCelebration] = useState(false);

    // Hook generator states
    const [generatedHooks, setGeneratedHooks] = useState<{ text: string; style: string }[]>([]);
    const [isGeneratingHooks, setIsGeneratingHooks] = useState(false);
    const [copiedHookIndex, setCopiedHookIndex] = useState<number | null>(null);

    // First post celebration confetti
    const triggerCelebration = useCallback(() => {
        const duration = 3000;
        const end = Date.now() + duration;

        const colors = ['#f97316', '#fb923c', '#fdba74', '#22c55e', '#4ade80'];

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();

        setShowCelebration(true);
    }, []);

    // Check if this is user's first post
    const isFirstPost = useCallback(() => {
        const hasPosted = localStorage.getItem('novax_first_post_done');
        return !hasPosted;
    }, []);

    const markFirstPostDone = useCallback(() => {
        localStorage.setItem('novax_first_post_done', 'true');
    }, []);

    // Fetch best times on mount
    useEffect(() => {
        const fetchBestTimes = async () => {
            setLoadingBestTimes(true);
            try {
                const response = await api.getBestTimes();
                if (response.success && response.data) {
                    const data = response.data as { bestTimes?: { day: string; hour: number; score: number }[] };
                    setBestTimes(data.bestTimes || []);
                }
            } catch (error) {
                console.error("Failed to fetch best times:", error);
            } finally {
                setLoadingBestTimes(false);
            }
        };
        fetchBestTimes();
    }, []);

    const applyBestTime = (day: string, hour: number) => {
        // Find the next occurrence of this day
        const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
        const today = new Date();
        const todayDay = today.getDay();
        const targetDay = days.indexOf(day.toLowerCase());

        let daysUntil = targetDay - todayDay;
        if (daysUntil <= 0) daysUntil += 7;

        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() + daysUntil);

        const dateStr = targetDate.toISOString().split('T')[0];
        const timeStr = `${hour.toString().padStart(2, '0')}:00`;

        setScheduleDate(dateStr);
        setScheduleTime(timeStr);
        toast.success(`Scheduled for ${day} at ${timeStr}`);
    };

    const togglePlatform = (p: Platform) => {
        if (p === "twitter" && !hasTwitter) return;
        if (p === "linkedin" && !hasLinkedIn) return;
        setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
        if (!platforms.includes(p)) setActivePlatform(p);
    };

    const updateTwitter = (i: number, text: string) => {
        const c = [...twitterContent];
        c[i].text = text;
        setTwitterContent(c);
    };

    const addMedia = (i: number, m: UploadedMedia) => {
        const c = [...twitterContent];
        if (c[i].media.length < 4) c[i].media = [...c[i].media, m];
        setTwitterContent(c);
    };

    const removeMedia = (i: number, id: string) => {
        const c = [...twitterContent];
        c[i].media = c[i].media.filter(m => m.publicId !== id);
        setTwitterContent(c);
    };

    const addLinkedinMedia = (m: UploadedMedia) => {
        if (linkedinContent.media.length < 4) {
            setLinkedinContent(p => ({ ...p, media: [...p.media, m] }));
        }
    };

    const removeLinkedinMedia = (id: string) => {
        setLinkedinContent(p => ({ ...p, media: p.media.filter(m => m.publicId !== id) }));
    };

    const addTweet = () => setTwitterContent([...twitterContent, { text: "", media: [] }]);
    const removeTweet = (i: number) => setTwitterContent(twitterContent.filter((_, idx) => idx !== i));

    const toggleThread = (on: boolean) => {
        setIsThreadMode(on);
        if (!on && twitterContent.length > 1) setTwitterContent([twitterContent[0]]);
    };

    const generateAI = async () => {
        if (!aiPrompt.trim()) return;
        setAiLoading(true);
        try {
            if (aiPostType === "thread") {
                const response = await api.generateThread({ topic: aiPrompt, threadLength: 4 });
                if (response.success && response.data) {
                    const data = response.data as { thread?: string[] };
                    setPreviewTwitterContent(data.thread || []);
                    setPreviewLinkedinContent("");
                } else {
                    throw new Error(response.error || "Generation failed");
                }
            } else {
                const response = await api.generatePost({ topic: aiPrompt, platform: "twitter" });
                if (response.success && response.data) {
                    const data = response.data as { content?: string };
                    setPreviewTwitterContent([data.content || ""]);
                    // Also get LinkedIn version
                    const linkedinRes = await api.generatePost({ topic: aiPrompt, platform: "linkedin" });
                    const linkedinData = linkedinRes.data as { content?: string };
                    setPreviewLinkedinContent(linkedinData?.content || "");
                } else {
                    throw new Error(response.error || "Generation failed");
                }
            }
            setShowAiDialog(false);
            setShowPreviewDialog(true);
        } catch (e: any) {
            toast.error(e.message || "Generation failed");
        } finally {
            setAiLoading(false);
        }
    };

    // Generate hook suggestions
    const generateHooks = async () => {
        if (!aiPrompt.trim()) {
            toast.error("Enter a topic first");
            return;
        }
        setIsGeneratingHooks(true);
        try {
            const platform = platforms.includes("linkedin") ? "linkedin" : "twitter";
            const result = await api.generateHooks({ topic: aiPrompt, count: 3, platform });
            if (result.success && result.data) {
                const data = result.data as { hooks: { text: string; style: string }[] };
                setGeneratedHooks(data.hooks || []);
            } else {
                toast.error(result.error || "Failed to generate hooks");
            }
        } catch (error) {
            toast.error("Failed to generate hooks");
        } finally {
            setIsGeneratingHooks(false);
        }
    };

    // Use a generated hook
    const useHook = (hookText: string) => {
        // Add hook to the beginning of content
        if (activePlatform === "twitter") {
            const currentContent = twitterContent[0].text;
            const newContent = currentContent
                ? `${hookText}\n\n${currentContent}`
                : hookText;
            setTwitterContent([{ ...twitterContent[0], text: newContent }, ...twitterContent.slice(1)]);
        } else {
            const currentContent = linkedinContent.text;
            const newContent = currentContent
                ? `${hookText}\n\n${currentContent}`
                : hookText;
            setLinkedinContent({ ...linkedinContent, text: newContent });
        }
        setShowAiDialog(false);
        setGeneratedHooks([]);
        setAiPrompt("");
        toast.success("Hook added to your post!");
    };

    // Copy hook to clipboard
    const copyHook = async (hook: string, index: number) => {
        try {
            await navigator.clipboard.writeText(hook);
            setCopiedHookIndex(index);
            toast.success("Copied!");
            setTimeout(() => setCopiedHookIndex(null), 2000);
        } catch {
            toast.error("Failed to copy");
        }
    };

    const applyAI = () => {
        if (platforms.includes("twitter") && previewTwitterContent.length) {
            setIsThreadMode(previewTwitterContent.length > 1);
            setTwitterContent(previewTwitterContent.map(t => ({ text: t, media: [] })));
        }
        if (platforms.includes("linkedin") && previewLinkedinContent) {
            setLinkedinContent({ text: previewLinkedinContent, media: [] });
        }
        setShowPreviewDialog(false);
        setAiPrompt("");
        toast.success("Content applied!");
    };

    const publish = async (now: boolean) => {
        if (!platforms.length) return toast.error("Select a platform");
        setLoading(true);
        try {
            // Validate content
            if (platforms.includes("twitter")) {
                const tweets = twitterContent.map(c => c.text).filter(Boolean);
                if (!tweets.length) throw new Error("Twitter content empty");
            }
            if (platforms.includes("linkedin")) {
                if (!linkedinContent.text.trim()) throw new Error("LinkedIn content empty");
            }

            let scheduledAt: string | undefined;
            if (!now && scheduleDate && scheduleTime) {
                const scheduledDate = new Date(`${scheduleDate}T${scheduleTime}`);
                if (scheduledDate <= new Date()) {
                    throw new Error("Scheduled time must be in the future");
                }
                scheduledAt = scheduledDate.toISOString();
            }

            // Build post content - for Twitter, first tweet is main content
            const postContent = platforms.includes("twitter")
                ? twitterContent[0]?.text || ""
                : linkedinContent.text;

            // For Twitter threads, remaining tweets go in threadPosts
            const threadPosts = platforms.includes("twitter") && isThreadMode && twitterContent.length > 1
                ? twitterContent.slice(1).map(t => ({
                    content: t.text,
                    mediaUrls: t.media.map(m => m.url),
                }))
                : undefined;

            // Get media from first tweet (or LinkedIn)
            const mediaUrls = platforms.includes("twitter")
                ? twitterContent[0]?.media.map(m => m.url) || []
                : linkedinContent.media.map(m => m.url);

            const response = await api.createPost({
                content: postContent,
                platforms,
                mediaUrls,
                scheduledFor: scheduledAt,
                threadPosts,
            });

            if (!response.success) {
                throw new Error(response.error || "Failed to create post");
            }

            // If posting now, publish immediately
            if (now && response.data) {
                const postData = response.data as { _id?: string; id?: string };
                const postId = postData._id || postData.id;
                if (postId) {
                    await api.publishNow(postId);
                }
            }

            // Check if this is the user's first post and celebrate!
            if (isFirstPost()) {
                markFirstPostDone();
                triggerCelebration();
                toast.success(
                    now ? "Your first post is live! 🎉" : "Your first post is scheduled! 🎉",
                    {
                        description: "You're on your way to building your audience!",
                        duration: 5000
                    }
                );
                // Delay redirect to let user see celebration
                setTimeout(() => {
                    router.push("/dashboard/schedule");
                }, 2000);
                return;
            }

            toast.success(now ? "Posted!" : "Scheduled!");
            router.push("/dashboard/schedule");
        } catch (e: any) {
            toast.error(e.message || "Failed");
        } finally {
            setLoading(false);
        }
    };

    const hasContent = activePlatform === "twitter"
        ? twitterContent.some(t => t.text.trim())
        : linkedinContent.text.trim();

    const currentCharCount = activePlatform === "twitter"
        ? twitterContent[0]?.text.length || 0
        : linkedinContent.text.length;
    const maxChars = activePlatform === "twitter" ? 280 : 3000;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Main Editor - Takes 2 columns */}
            <div className="lg:col-span-2 space-y-4">
                {/* Platform Selection */}
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => togglePlatform("twitter")}
                        disabled={!hasTwitter}
                        className={cn(
                            "flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                            platforms.includes("twitter")
                                ? "bg-[#1DA1F2] text-white shadow-lg shadow-[#1DA1F2]/25"
                                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-[#1DA1F2]/50",
                            !hasTwitter && "opacity-40 cursor-not-allowed"
                        )}
                    >
                        <Twitter className="w-4 h-4" />
                        Twitter / X
                        {platforms.includes("twitter") && <Check className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={() => togglePlatform("linkedin")}
                        disabled={!hasLinkedIn}
                        className={cn(
                            "flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                            platforms.includes("linkedin")
                                ? "bg-[#0A66C2] text-white shadow-lg shadow-[#0A66C2]/25"
                                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-[#0A66C2]/50",
                            !hasLinkedIn && "opacity-40 cursor-not-allowed"
                        )}
                    >
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                        {platforms.includes("linkedin") && <Check className="w-4 h-4" />}
                    </button>
                </div>

                {/* Editor Tabs (when multiple platforms selected) */}
                {platforms.length > 1 && (
                    <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
                        {platforms.map(p => (
                            <button
                                key={p}
                                onClick={() => setActivePlatform(p)}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                                    activePlatform === p
                                        ? "bg-background text-foreground shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {p === "twitter" ? <Twitter className="w-4 h-4" /> : <Linkedin className="w-4 h-4" />}
                                {p === "twitter" ? "Twitter" : "LinkedIn"}
                            </button>
                        ))}
                    </div>
                )}

                {/* Main Editor Card */}
                <div className="bg-card border rounded-xl overflow-hidden">
                    {/* Twitter Thread Toggle */}
                    {activePlatform === "twitter" && platforms.includes("twitter") && (
                        <div className="px-5 pt-4 flex items-center justify-between">
                            <div className="flex gap-1 p-1 bg-muted rounded-lg">
                                <button
                                    onClick={() => toggleThread(false)}
                                    className={cn(
                                        "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                                        !isThreadMode ? "bg-background shadow-sm" : "text-muted-foreground"
                                    )}
                                >
                                    Single Post
                                </button>
                                <button
                                    onClick={() => toggleThread(true)}
                                    className={cn(
                                        "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                                        isThreadMode ? "bg-background shadow-sm" : "text-muted-foreground"
                                    )}
                                >
                                    Thread
                                </button>
                            </div>
                            {isThreadMode && (
                                <span className="text-xs text-muted-foreground">
                                    {twitterContent.length} {twitterContent.length === 1 ? "tweet" : "tweets"}
                                </span>
                            )}
                        </div>
                    )}

                    {/* Content Area */}
                    <div className="p-5">
                        {/* Twitter Editor */}
                        {activePlatform === "twitter" && platforms.includes("twitter") && (
                            <div className="space-y-4">
                                {twitterContent.map((tweet, i) => (
                                    <div key={i} className={cn("relative", isThreadMode && i > 0 && "pt-4 border-t border-dashed")}>
                                        {isThreadMode && (
                                            <div className="absolute -top-3 left-0 bg-card px-2 text-xs font-medium text-muted-foreground">
                                                Tweet {i + 1}
                                            </div>
                                        )}
                                        <Textarea
                                            placeholder={isThreadMode ? `What's on your mind for tweet ${i + 1}?` : "What's happening?"}
                                            className="min-h-[180px] border-0 bg-transparent shadow-none focus-visible:ring-0 p-0 resize-none text-base placeholder:text-muted-foreground/40"
                                            value={tweet.text}
                                            onChange={(e) => updateTwitter(i, e.target.value)}
                                        />
                                        {tweet.media.length > 0 && (
                                            <div className="flex gap-2 flex-wrap mt-3">
                                                {tweet.media.map((m) => (
                                                    <div key={m.publicId} className="relative w-24 h-24 rounded-xl overflow-hidden group">
                                                        <img src={m.url} alt="" className="w-full h-full object-cover" />
                                                        <button
                                                            onClick={() => removeMedia(i, m.publicId)}
                                                            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                                                        >
                                                            <X className="w-5 h-5 text-white" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between mt-4 pt-3 border-t">
                                            <div className="flex items-center gap-2">
                                                <CloudinaryUpload
                                                    buttonOnly
                                                    media={tweet.media}
                                                    maxFiles={4}
                                                    onUpload={(m) => addMedia(i, m)}
                                                />
                                                {isThreadMode && i > 0 && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => removeTweet(i)}
                                                        className="text-muted-foreground hover:text-destructive"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                )}
                                            </div>
                                            <div className={cn(
                                                "text-xs font-medium tabular-nums",
                                                tweet.text.length > 280 ? "text-destructive" :
                                                tweet.text.length > 260 ? "text-amber-500" : "text-muted-foreground"
                                            )}>
                                                {280 - tweet.text.length}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {isThreadMode && (
                                    <button
                                        onClick={addTweet}
                                        className="w-full py-3 border-2 border-dashed rounded-xl text-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Add another tweet
                                    </button>
                                )}
                            </div>
                        )}

                        {/* LinkedIn Editor */}
                        {activePlatform === "linkedin" && platforms.includes("linkedin") && (
                            <div className="space-y-4">
                                <Textarea
                                    placeholder="Share your professional insights..."
                                    className="min-h-[220px] border-0 bg-transparent shadow-none focus-visible:ring-0 p-0 resize-none text-base placeholder:text-muted-foreground/40"
                                    value={linkedinContent.text}
                                    onChange={(e) => setLinkedinContent({ ...linkedinContent, text: e.target.value })}
                                />
                                {linkedinContent.media.length > 0 && (
                                    <div className="flex gap-2 flex-wrap">
                                        {linkedinContent.media.map((m) => (
                                            <div key={m.publicId} className="relative w-24 h-24 rounded-xl overflow-hidden group">
                                                <img src={m.url} alt="" className="w-full h-full object-cover" />
                                                <button
                                                    onClick={() => removeLinkedinMedia(m.publicId)}
                                                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                                                >
                                                    <X className="w-5 h-5 text-white" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="flex items-center justify-between pt-3 border-t">
                                    <CloudinaryUpload
                                        buttonOnly
                                        media={linkedinContent.media}
                                        maxFiles={4}
                                        onUpload={addLinkedinMedia}
                                    />
                                    <div className={cn(
                                        "text-xs font-medium tabular-nums",
                                        linkedinContent.text.length > 3000 ? "text-destructive" :
                                        linkedinContent.text.length > 2800 ? "text-amber-500" : "text-muted-foreground"
                                    )}>
                                        {3000 - linkedinContent.text.length}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Sidebar - Actions */}
            <div className="space-y-4">
                {/* AI Generate Card */}
                <div className="bg-card border rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-sm">AI Writer</h3>
                            <p className="text-xs text-muted-foreground">Generate content with AI</p>
                        </div>
                    </div>
                    <Button
                        onClick={() => setShowAiDialog(true)}
                        className="w-full bg-orange-500  text-white"
                    >
                        <Wand2 className="w-4 h-4 mr-2" />
                        Generate with AI
                    </Button>
                </div>

                {/* Schedule Card */}
                <div className="bg-card border rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-sm">Schedule</h3>
                            <p className="text-xs text-muted-foreground">Set date and time</p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {/* Best Times Suggestions */}
                        {bestTimes.length > 0 && (
                            <div className="space-y-2">
                                <Label className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" />
                                    Suggested best times
                                </Label>
                                <div className="flex flex-wrap gap-1.5">
                                    {bestTimes.slice(0, 3).map((bt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => applyBestTime(bt.day, bt.hour)}
                                            className="px-2.5 py-1.5 text-xs rounded-lg bg-primary/10 hover:bg-primary/20 text-primary font-medium transition-colors"
                                        >
                                            {bt.day.slice(0, 3)} {bt.hour}:00
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quick Schedule Buttons */}
                        <div>
                            <Label className="text-xs text-muted-foreground flex items-center gap-1.5 mb-2">
                                <Zap className="w-3 h-3" />
                                Quick schedule
                            </Label>
                            <div className="flex flex-wrap gap-1.5">
                                <button
                                    onClick={() => {
                                        const tomorrow = new Date();
                                        tomorrow.setDate(tomorrow.getDate() + 1);
                                        setScheduleDate(tomorrow.toISOString().split('T')[0]);
                                        setScheduleTime("09:00");
                                    }}
                                    className="px-2.5 py-1.5 text-xs rounded-lg bg-muted hover:bg-muted/80 text-foreground font-medium transition-colors"
                                >
                                    Tomorrow 9am
                                </button>
                                <button
                                    onClick={() => {
                                        const tomorrow = new Date();
                                        tomorrow.setDate(tomorrow.getDate() + 1);
                                        setScheduleDate(tomorrow.toISOString().split('T')[0]);
                                        setScheduleTime("12:00");
                                    }}
                                    className="px-2.5 py-1.5 text-xs rounded-lg bg-muted hover:bg-muted/80 text-foreground font-medium transition-colors"
                                >
                                    Tomorrow noon
                                </button>
                                <button
                                    onClick={() => {
                                        const nextWeek = new Date();
                                        nextWeek.setDate(nextWeek.getDate() + 7);
                                        setScheduleDate(nextWeek.toISOString().split('T')[0]);
                                        setScheduleTime("09:00");
                                    }}
                                    className="px-2.5 py-1.5 text-xs rounded-lg bg-muted hover:bg-muted/80 text-foreground font-medium transition-colors"
                                >
                                    Next week
                                </button>
                            </div>
                        </div>

                        <div>
                            <Label className="text-xs text-muted-foreground">Date</Label>
                            <Input
                                type="date"
                                value={scheduleDate}
                                onChange={(e) => setScheduleDate(e.target.value)}
                                className="mt-1"
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                        <div>
                            <Label className="text-xs text-muted-foreground">Time</Label>
                            <Input
                                type="time"
                                value={scheduleTime}
                                onChange={(e) => setScheduleTime(e.target.value)}
                                className="mt-1"
                            />
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                    <Button
                        onClick={() => publish(false)}
                        disabled={loading || !platforms.length || !hasContent || !scheduleDate || !scheduleTime}
                        variant="outline"
                        className="w-full h-11"
                    >
                        {loading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <>
                                <Clock className="w-4 h-4 mr-2" />
                                Schedule Post
                            </>
                        )}
                    </Button>
                    <Button
                        onClick={() => publish(true)}
                        disabled={loading || !platforms.length || !hasContent}
                        className="w-full h-11"
                    >
                        {loading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <>
                                <Send className="w-4 h-4 mr-2" />
                                Post Now
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {/* AI Dialog */}
            <Dialog open={showAiDialog} onOpenChange={setShowAiDialog}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            AI Content Writer
                        </DialogTitle>
                        <DialogDescription>
                            Describe what you want to post and AI will generate it for you
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        <Textarea
                            placeholder="e.g., Share 5 productivity tips for remote workers, make it engaging and actionable..."
                            className="min-h-[120px] resize-none"
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                        />

                        {platforms.includes("twitter") && (
                            <div className="space-y-2">
                                <Label className="text-sm font-medium">Format</Label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setAiPostType("single")}
                                        className={cn(
                                            "p-4 rounded-xl border-2 text-left transition-all",
                                            aiPostType === "single"
                                                ? "border-primary bg-primary/5"
                                                : "border-border hover:border-primary/50"
                                        )}
                                    >
                                        <AlignLeft className="w-5 h-5 mb-2" />
                                        <p className="font-medium">Single Post</p>
                                        <p className="text-xs text-muted-foreground">One tweet</p>
                                    </button>
                                    <button
                                        onClick={() => setAiPostType("thread")}
                                        className={cn(
                                            "p-4 rounded-xl border-2 text-left transition-all",
                                            aiPostType === "thread"
                                                ? "border-primary bg-primary/5"
                                                : "border-border hover:border-primary/50"
                                        )}
                                    >
                                        <List className="w-5 h-5 mb-2" />
                                        <p className="font-medium">Thread</p>
                                        <p className="text-xs text-muted-foreground">Multiple tweets</p>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Hook Generator Section */}
                        <div className="pt-4 border-t">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <Lightbulb className="h-4 w-4 text-amber-500" />
                                    <span className="text-sm font-medium">Need an attention-grabbing hook?</span>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={generateHooks}
                                    disabled={isGeneratingHooks || !aiPrompt.trim()}
                                    className="gap-1.5"
                                >
                                    {isGeneratingHooks ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    ) : (
                                        <Sparkles className="h-3.5 w-3.5" />
                                    )}
                                    {isGeneratingHooks ? "Generating..." : "Generate Hooks"}
                                </Button>
                            </div>

                            {/* Generated Hooks */}
                            {generatedHooks.length > 0 && (
                                <div className="space-y-2">
                                    {generatedHooks.map((hook, index) => (
                                        <div
                                            key={index}
                                            className="p-3 border rounded-lg hover:border-amber-500/50 transition-colors group"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="flex-1">
                                                    <p className="text-sm">{hook.text}</p>
                                                    <span className="text-xs text-muted-foreground mt-1 inline-block px-2 py-0.5 bg-muted rounded">
                                                        {hook.style}
                                                    </span>
                                                </div>
                                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => copyHook(hook.text, index)}
                                                        className="h-8 w-8 p-0"
                                                    >
                                                        {copiedHookIndex === index ? (
                                                            <Check className="h-3.5 w-3.5 text-green-500" />
                                                        ) : (
                                                            <Copy className="h-3.5 w-3.5" />
                                                        )}
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        onClick={() => useHook(hook.text)}
                                                        className="h-8 px-2.5 text-xs"
                                                    >
                                                        Use This
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowAiDialog(false)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={generateAI}
                            disabled={aiLoading || !aiPrompt.trim()}
                            className="bg-orange-500 "
                        >
                            {aiLoading ? (
                                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                            ) : (
                                <Wand2 className="w-4 h-4 mr-2" />
                            )}
                            Generate Full Post
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Preview Dialog */}
            <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Check className="w-5 h-5 text-orange-500" />
                            Content Generated
                        </DialogTitle>
                        <DialogDescription>
                            Review and edit before applying
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-5 py-4">
                        {platforms.includes("twitter") && previewTwitterContent.length > 0 && (
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Twitter className="w-4 h-4 text-[#1DA1F2]" />
                                    <span className="font-medium text-sm">
                                        Twitter {previewTwitterContent.length > 1 && `(${previewTwitterContent.length} tweets)`}
                                    </span>
                                </div>
                                {previewTwitterContent.map((t, i) => (
                                    <div key={i} className="relative">
                                        <Textarea
                                            value={t}
                                            onChange={(e) => {
                                                const n = [...previewTwitterContent];
                                                n[i] = e.target.value;
                                                setPreviewTwitterContent(n);
                                            }}
                                            className="min-h-[100px] resize-none"
                                        />
                                        <div className={cn(
                                            "absolute bottom-3 right-3 text-xs font-medium",
                                            t.length > 280 ? "text-destructive" : "text-muted-foreground"
                                        )}>
                                            {280 - t.length}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {platforms.includes("linkedin") && previewLinkedinContent && (
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                                    <span className="font-medium text-sm">LinkedIn</span>
                                </div>
                                <div className="relative">
                                    <Textarea
                                        value={previewLinkedinContent}
                                        onChange={(e) => setPreviewLinkedinContent(e.target.value)}
                                        className="min-h-[140px] resize-none"
                                    />
                                    <div className={cn(
                                        "absolute bottom-3 right-3 text-xs font-medium",
                                        previewLinkedinContent.length > 3000 ? "text-destructive" : "text-muted-foreground"
                                    )}>
                                        {3000 - previewLinkedinContent.length}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowPreviewDialog(false)}>
                            Cancel
                        </Button>
                        <Button onClick={applyAI}>
                            <Check className="w-4 h-4 mr-2" />
                            Apply to Editor
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* First Post Celebration Dialog */}
            <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
                <DialogContent className="sm:max-w-md text-center">
                    <div className="flex flex-col items-center py-6 space-y-4">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center animate-bounce">
                            <PartyPopper className="w-10 h-10 text-white" />
                        </div>
                        <DialogHeader className="text-center space-y-2">
                            <DialogTitle className="text-2xl">Congratulations! 🎉</DialogTitle>
                            <DialogDescription className="text-base">
                                You just created your first post! You're officially on your journey to building an engaged audience.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-2 w-full pt-4">
                            <Button
                                onClick={() => {
                                    setShowCelebration(false);
                                    router.push("/dashboard/schedule");
                                }}
                                className="w-full"
                            >
                                View My Posts
                            </Button>
                            <Button
                                variant="ghost"
                                onClick={() => setShowCelebration(false)}
                            >
                                Create Another Post
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
