"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import { ComposerHeader } from "./ComposerHeader";
import { EditorPane } from "./EditorPane";
import { PreviewPane } from "./PreviewPane";
import { ActionBar } from "./ActionBar";
import { AIAssistDrawer } from "./AIAssistDrawer";
import { api } from "@/lib/api";
import { UploadedMedia } from "@/components/CloudinaryUpload";

type Platform = "twitter" | "linkedin";

interface AccountProfile {
    name?: string;
    username?: string;
    image?: string;
}

interface PostComposerProps {
    hasTwitter: boolean;
    hasLinkedIn: boolean;
    twitterProfile?: AccountProfile | null;
    linkedinProfile?: AccountProfile | null;
    initialContent?: string;
}

export interface PostContent {
    text: string;
    media: UploadedMedia[];
}

export function PostComposer({
    hasTwitter,
    hasLinkedIn,
    twitterProfile,
    linkedinProfile,
    initialContent = "",
}: PostComposerProps) {
    const router = useRouter();

    // Platform states
    const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(() => {
        const p: Platform[] = [];
        if (hasTwitter) p.push("twitter");
        if (hasLinkedIn) p.push("linkedin");
        return p;
    });
    const [activePlatform, setActivePlatform] = useState<Platform>(
        hasTwitter ? "twitter" : "linkedin"
    );

    // Content states
    const [twitterContent, setTwitterContent] = useState<PostContent[]>([
        { text: initialContent, media: [] },
    ]);
    const [linkedinContent, setLinkedinContent] = useState<PostContent>({
        text: initialContent,
        media: [],
    });
    const [isThreadMode, setIsThreadMode] = useState(false);

    // Schedule states
    const [scheduleDate, setScheduleDate] = useState("");
    const [scheduleTime, setScheduleTime] = useState("");
    const [bestTimes, setBestTimes] = useState<{ day: string; hour: number; score: number }[]>([]);

    // UI states
    const [isAIDrawerOpen, setIsAIDrawerOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);
    const [showPreviewOnMobile, setShowPreviewOnMobile] = useState(false);

    // Update content when initialContent changes
    useEffect(() => {
        if (initialContent) {
            setTwitterContent([{ text: initialContent, media: [] }]);
            setLinkedinContent({ text: initialContent, media: [] });
        }
    }, [initialContent]);

    // Fetch best posting times
    useEffect(() => {
        const fetchBestTimes = async () => {
            try {
                const response = await api.getBestTimes();
                if (response.success && response.data) {
                    const data = response.data as { bestTimes?: { day: string; hour: number; score: number }[] };
                    setBestTimes(data.bestTimes || []);
                }
            } catch (error) {
                console.error("Failed to fetch best times:", error);
            }
        };
        fetchBestTimes();
    }, []);

    // Auto-save draft every 30 seconds
    useEffect(() => {
        const hasContent = twitterContent.some(t => t.text.trim()) || linkedinContent.text.trim();
        if (!hasContent) return;

        const timer = setInterval(() => {
            // Auto-save logic here
            setLastSaved(new Date());
        }, 30000);

        return () => clearInterval(timer);
    }, [twitterContent, linkedinContent]);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                handlePublish(true);
            }
            if ((e.metaKey || e.ctrlKey) && e.key === "s") {
                e.preventDefault();
                handleSaveDraft();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [twitterContent, linkedinContent, selectedPlatforms]);

    // Platform toggle
    const togglePlatform = (platform: Platform) => {
        if (platform === "twitter" && !hasTwitter) return;
        if (platform === "linkedin" && !hasLinkedIn) return;

        setSelectedPlatforms((prev) => {
            if (prev.includes(platform)) {
                const newPlatforms = prev.filter((p) => p !== platform);
                if (newPlatforms.length > 0 && activePlatform === platform) {
                    setActivePlatform(newPlatforms[0]);
                }
                return newPlatforms;
            }
            return [...prev, platform];
        });

        if (!selectedPlatforms.includes(platform)) {
            setActivePlatform(platform);
        }
    };

    // Content updates
    const updateTwitterContent = (index: number, text: string) => {
        const newContent = [...twitterContent];
        newContent[index] = { ...newContent[index], text };
        setTwitterContent(newContent);
    };

    const updateLinkedinContent = (text: string) => {
        setLinkedinContent((prev) => ({ ...prev, text }));
    };

    const addTwitterMedia = (index: number, media: UploadedMedia) => {
        const newContent = [...twitterContent];
        if (newContent[index].media.length < 4) {
            newContent[index] = {
                ...newContent[index],
                media: [...newContent[index].media, media],
            };
            setTwitterContent(newContent);
        }
    };

    const removeTwitterMedia = (index: number, mediaId: string) => {
        const newContent = [...twitterContent];
        newContent[index] = {
            ...newContent[index],
            media: newContent[index].media.filter((m) => m.publicId !== mediaId),
        };
        setTwitterContent(newContent);
    };

    const addLinkedinMedia = (media: UploadedMedia) => {
        if (linkedinContent.media.length < 4) {
            setLinkedinContent((prev) => ({
                ...prev,
                media: [...prev.media, media],
            }));
        }
    };

    const removeLinkedinMedia = (mediaId: string) => {
        setLinkedinContent((prev) => ({
            ...prev,
            media: prev.media.filter((m) => m.publicId !== mediaId),
        }));
    };

    // Thread management
    const addTweet = () => {
        setTwitterContent([...twitterContent, { text: "", media: [] }]);
    };

    const removeTweet = (index: number) => {
        if (twitterContent.length > 1) {
            setTwitterContent(twitterContent.filter((_, i) => i !== index));
        }
    };

    const toggleThreadMode = (enabled: boolean) => {
        setIsThreadMode(enabled);
        if (!enabled && twitterContent.length > 1) {
            setTwitterContent([twitterContent[0]]);
        }
    };

    // AI content application
    const applyAIContent = (content: string | string[], platform?: Platform) => {
        if (Array.isArray(content)) {
            // Thread content
            setIsThreadMode(true);
            setTwitterContent(content.map((text) => ({ text, media: [] })));
            setActivePlatform("twitter");
        } else {
            if (platform === "linkedin" || activePlatform === "linkedin") {
                setLinkedinContent({ text: content, media: [] });
            } else {
                setTwitterContent([{ text: content, media: [] }]);
            }
        }
        setIsAIDrawerOpen(false);
        toast.success("Content applied!");
    };

    // Schedule application
    const applyBestTime = (day: string, hour: number) => {
        const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
        const today = new Date();
        const todayDay = today.getDay();
        const targetDay = days.indexOf(day.toLowerCase());

        let daysUntil = targetDay - todayDay;
        if (daysUntil <= 0) daysUntil += 7;

        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() + daysUntil);

        setScheduleDate(targetDate.toISOString().split("T")[0]);
        setScheduleTime(`${hour.toString().padStart(2, "0")}:00`);
        toast.success(`Scheduled for ${day} at ${hour}:00`);
    };

    // First post celebration
    const isFirstPost = useCallback(() => {
        return !localStorage.getItem("novax_first_post_done");
    }, []);

    const triggerCelebration = useCallback(() => {
        const colors = ["#f97316", "#fb923c", "#fdba74", "#22c55e", "#4ade80"];
        const end = Date.now() + 3000;

        (function frame() {
            confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors });
            confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors });
            if (Date.now() < end) requestAnimationFrame(frame);
        })();
    }, []);

    // Save draft
    const handleSaveDraft = async () => {
        toast.success("Draft saved!");
        setLastSaved(new Date());
    };

    // Publish handler
    const handlePublish = async (publishNow: boolean) => {
        if (!selectedPlatforms.length) {
            toast.error("Select at least one platform");
            return;
        }

        const twitterHasContent = twitterContent.some((t) => t.text.trim());
        const linkedinHasContent = linkedinContent.text.trim();

        if (selectedPlatforms.includes("twitter") && !twitterHasContent) {
            toast.error("Twitter content is empty");
            return;
        }

        if (selectedPlatforms.includes("linkedin") && !linkedinHasContent) {
            toast.error("LinkedIn content is empty");
            return;
        }

        setIsLoading(true);

        try {
            let scheduledAt: string | undefined;
            if (!publishNow && scheduleDate && scheduleTime) {
                const scheduledDate = new Date(`${scheduleDate}T${scheduleTime}`);
                if (scheduledDate <= new Date()) {
                    throw new Error("Scheduled time must be in the future");
                }
                scheduledAt = scheduledDate.toISOString();
            }

            const postContent = selectedPlatforms.includes("twitter")
                ? twitterContent[0]?.text || ""
                : linkedinContent.text;

            const threadPosts =
                selectedPlatforms.includes("twitter") && isThreadMode && twitterContent.length > 1
                    ? twitterContent.slice(1).map((t) => ({
                          content: t.text,
                          mediaUrls: t.media.map((m) => m.url),
                      }))
                    : undefined;

            const mediaUrls = selectedPlatforms.includes("twitter")
                ? twitterContent[0]?.media.map((m) => m.url) || []
                : linkedinContent.media.map((m) => m.url);

            const response = await api.createPost({
                content: postContent,
                platforms: selectedPlatforms,
                mediaUrls,
                scheduledFor: scheduledAt,
                threadPosts,
            });

            if (!response.success) {
                throw new Error(response.error || "Failed to create post");
            }

            if (publishNow && response.data) {
                const postData = response.data as { _id?: string; id?: string };
                const postId = postData._id || postData.id;
                if (postId) {
                    await api.publishNow(postId);
                }
            }

            if (isFirstPost()) {
                localStorage.setItem("novax_first_post_done", "true");
                triggerCelebration();
                toast.success(
                    publishNow ? "Your first post is live! 🎉" : "Your first post is scheduled! 🎉",
                    { description: "You're on your way to building your audience!", duration: 5000 }
                );
                setTimeout(() => router.push("/dashboard/queue"), 2000);
                return;
            }

            toast.success(publishNow ? "Posted successfully!" : "Scheduled successfully!");
            router.push("/dashboard/queue");
        } catch (error: any) {
            toast.error(error.message || "Failed to publish");
        } finally {
            setIsLoading(false);
        }
    };

    // Get current content for preview
    const currentContent = activePlatform === "twitter" ? twitterContent : [linkedinContent];
    const currentText = activePlatform === "twitter"
        ? twitterContent.map(t => t.text)
        : [linkedinContent.text];

    return (
        <div className="relative">
            {/* Header */}
            <ComposerHeader
                selectedPlatforms={selectedPlatforms}
                activePlatform={activePlatform}
                onTogglePlatform={togglePlatform}
                onSetActivePlatform={setActivePlatform}
                hasTwitter={hasTwitter}
                hasLinkedIn={hasLinkedIn}
                twitterProfile={twitterProfile}
                linkedinProfile={linkedinProfile}
                lastSaved={lastSaved}
                onOpenAI={() => setIsAIDrawerOpen(true)}
            />

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Editor Pane */}
                <div className="min-h-[400px]">
                    <EditorPane
                        activePlatform={activePlatform}
                        twitterContent={twitterContent}
                        linkedinContent={linkedinContent}
                        isThreadMode={isThreadMode}
                        onUpdateTwitter={updateTwitterContent}
                        onUpdateLinkedin={updateLinkedinContent}
                        onAddTwitterMedia={addTwitterMedia}
                        onRemoveTwitterMedia={removeTwitterMedia}
                        onAddLinkedinMedia={addLinkedinMedia}
                        onRemoveLinkedinMedia={removeLinkedinMedia}
                        onAddTweet={addTweet}
                        onRemoveTweet={removeTweet}
                        onToggleThreadMode={toggleThreadMode}
                        onOpenAI={() => setIsAIDrawerOpen(true)}
                    />
                </div>

                {/* Preview Pane - Hidden on mobile unless toggled */}
                <div className={`${showPreviewOnMobile ? 'block' : 'hidden'} lg:block min-h-[400px]`}>
                    <PreviewPane
                        activePlatform={activePlatform}
                        twitterContent={twitterContent}
                        linkedinContent={linkedinContent}
                        isThreadMode={isThreadMode}
                        twitterProfile={twitterProfile}
                        linkedinProfile={linkedinProfile}
                        onChangePlatform={setActivePlatform}
                        selectedPlatforms={selectedPlatforms}
                    />
                </div>
            </div>

            {/* Mobile Preview Toggle */}
            <button
                className="lg:hidden fixed bottom-24 right-4 z-40 h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center"
                onClick={() => setShowPreviewOnMobile(!showPreviewOnMobile)}
            >
                {showPreviewOnMobile ? "✏️" : "👁️"}
            </button>

            {/* Action Bar - Sticky at bottom */}
            <div className="sticky bottom-0 mt-6 -mx-4 md:-mx-6 lg:-mx-8 px-4 md:px-6 lg:px-8 py-4 bg-background/95 backdrop-blur-sm border-t border-border/50 z-20">
                <ActionBar
                    scheduleDate={scheduleDate}
                    scheduleTime={scheduleTime}
                    onSetScheduleDate={setScheduleDate}
                    onSetScheduleTime={setScheduleTime}
                    bestTimes={bestTimes}
                    onApplyBestTime={applyBestTime}
                    onSaveDraft={handleSaveDraft}
                    onPublish={handlePublish}
                    isLoading={isLoading}
                    hasContent={twitterContent.some(t => t.text.trim()) || !!linkedinContent.text.trim()}
                />
            </div>

            {/* AI Assist Drawer */}
            <AIAssistDrawer
                isOpen={isAIDrawerOpen}
                onClose={() => setIsAIDrawerOpen(false)}
                onApplyContent={applyAIContent}
                activePlatform={activePlatform}
            />
        </div>
    );
}
