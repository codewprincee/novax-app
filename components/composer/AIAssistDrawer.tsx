"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import {
    Sparkles,
    Wand2,
    Scissors,
    Expand,
    Hash,
    RefreshCw,
    Copy,
    Check,
    Loader2,
    Lightbulb,
    Twitter,
    Linkedin,
    List,
    Zap,
    ArrowRight,
    X,
} from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

type Platform = "twitter" | "linkedin";

interface AIAssistDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    onApplyContent: (content: string | string[], platform?: Platform) => void;
    activePlatform: Platform;
}

type AIAction = "generate" | "improve" | "shorten" | "expand" | "hashtags" | "thread";

const AI_ACTIONS = [
    { id: "generate" as AIAction, icon: Sparkles, label: "Generate" },
    { id: "improve" as AIAction, icon: Wand2, label: "Improve" },
    { id: "shorten" as AIAction, icon: Scissors, label: "Shorten" },
    { id: "expand" as AIAction, icon: Expand, label: "Expand" },
    { id: "hashtags" as AIAction, icon: Hash, label: "Hashtags" },
    { id: "thread" as AIAction, icon: List, label: "Thread" },
];

const QUICK_PROMPTS = [
    { label: "Product launch", prompt: "Write a post announcing a new product launch" },
    { label: "Share a tip", prompt: "Share a valuable industry tip or insight" },
    { label: "Behind the scenes", prompt: "Share something behind the scenes" },
    { label: "Celebrate a win", prompt: "Celebrate a recent achievement or milestone" },
    { label: "Ask a question", prompt: "Ask an engaging question to spark discussion" },
    { label: "Share learnings", prompt: "Share key learnings from a recent experience" },
];

export function AIAssistDrawer({
    isOpen,
    onClose,
    onApplyContent,
    activePlatform,
}: AIAssistDrawerProps) {
    const [action, setAction] = useState<AIAction>("generate");
    const [prompt, setPrompt] = useState("");
    const [context, setContext] = useState("");
    const [generatedContent, setGeneratedContent] = useState<string | string[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!prompt.trim() && action === "generate") {
            toast.error("Please enter a prompt");
            return;
        }

        setIsLoading(true);
        setGeneratedContent(null);

        try {
            const response = await api.generateContent({
                action,
                prompt,
                context,
                platform: activePlatform,
            });

            if (response.success && response.data) {
                const data = response.data as { content?: string | string[] };
                setGeneratedContent(data.content || "");
            } else {
                throw new Error(response.error || "Failed to generate content");
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to generate content");
        } finally {
            setIsLoading(false);
        }
    };

    const handleApply = () => {
        if (generatedContent) {
            onApplyContent(generatedContent, activePlatform);
            onClose();
            resetState();
        }
    };

    const handleCopy = () => {
        const text = Array.isArray(generatedContent)
            ? generatedContent.join("\n\n---\n\n")
            : generatedContent || "";
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const resetState = () => {
        setPrompt("");
        setContext("");
        setGeneratedContent(null);
    };

    const handleQuickPrompt = (quickPrompt: string) => {
        setPrompt(quickPrompt);
        setAction("generate");
    };

    return (
        <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <SheetContent className="w-full sm:max-w-md p-0 flex flex-col gap-0">
                {/* Fixed Header */}
                <div className="flex-shrink-0 px-6 py-4 border-b border-border/50 bg-gradient-to-r from-muted/50 to-transparent">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/20">
                                <Sparkles className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">AI Content Assistant</h2>
                                <p className="text-xs text-muted-foreground">Powered by AI</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                    {/* Platform Indicator */}
                    <div className={cn(
                        "flex items-center gap-3 p-3 rounded-xl border",
                        activePlatform === "twitter"
                            ? "bg-[#1DA1F2]/5 border-[#1DA1F2]/20"
                            : "bg-[#0A66C2]/5 border-[#0A66C2]/20"
                    )}>
                        <div className={cn(
                            "h-8 w-8 rounded-lg flex items-center justify-center",
                            activePlatform === "twitter" ? "bg-[#1DA1F2]/10" : "bg-[#0A66C2]/10"
                        )}>
                            {activePlatform === "twitter" ? (
                                <Twitter className="h-4 w-4 text-[#1DA1F2]" />
                            ) : (
                                <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                            )}
                        </div>
                        <div>
                            <p className="text-sm font-medium">
                                Generating for {activePlatform === "twitter" ? "Twitter" : "LinkedIn"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {activePlatform === "twitter" ? "280 character limit" : "3,000 character limit"}
                            </p>
                        </div>
                    </div>

                    {/* Action Selection */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold">What would you like to do?</label>
                        <div className="grid grid-cols-3 gap-2">
                            {AI_ACTIONS.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setAction(item.id)}
                                    className={cn(
                                        "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200",
                                        action === item.id
                                            ? "border-primary bg-primary/5 shadow-sm shadow-primary/10"
                                            : "border-border/50 hover:border-border hover:bg-muted/30"
                                    )}
                                >
                                    <div className={cn(
                                        "h-9 w-9 rounded-lg flex items-center justify-center transition-colors",
                                        action === item.id
                                            ? "bg-primary/10"
                                            : "bg-muted/50"
                                    )}>
                                        <item.icon className={cn(
                                            "h-4 w-4",
                                            action === item.id ? "text-primary" : "text-muted-foreground"
                                        )} />
                                    </div>
                                    <span className={cn(
                                        "text-xs font-medium",
                                        action === item.id ? "text-primary" : "text-muted-foreground"
                                    )}>
                                        {item.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Prompts */}
                    {action === "generate" && (
                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Lightbulb className="h-4 w-4 text-amber-500" />
                                <label className="text-sm font-semibold">Quick ideas</label>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {QUICK_PROMPTS.map((item) => (
                                    <button
                                        key={item.label}
                                        onClick={() => handleQuickPrompt(item.prompt)}
                                        className={cn(
                                            "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                                            prompt === item.prompt
                                                ? "bg-primary/10 border-primary/30 text-primary"
                                                : "bg-muted/50 border-transparent hover:bg-muted hover:border-border/50"
                                        )}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Prompt Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold">
                            {action === "generate" ? "What should I write about?" : "Content to transform"}
                        </label>
                        <Textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={
                                action === "generate"
                                    ? "e.g., Write a post about productivity tips for developers"
                                    : "Paste your existing content here..."
                            }
                            className="min-h-[120px] resize-none bg-muted/30 border-border/50 focus:border-primary/50"
                        />
                    </div>

                    {/* Additional Context */}
                    {action === "generate" && (
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-muted-foreground">
                                Additional context (optional)
                            </label>
                            <Input
                                value={context}
                                onChange={(e) => setContext(e.target.value)}
                                placeholder="e.g., Casual tone, include a call to action"
                                className="bg-muted/30 border-border/50 focus:border-primary/50"
                            />
                        </div>
                    )}

                    {/* Generated Content */}
                    {generatedContent && (
                        <div className="space-y-3 animate-in slide-in-from-bottom-4 duration-300">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-semibold flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-500" />
                                    Generated Content
                                </label>
                                <div className="flex items-center gap-1">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={handleGenerate}
                                        disabled={isLoading}
                                        className="h-8 px-2 gap-1.5 text-xs"
                                    >
                                        <RefreshCw className={cn("h-3.5 w-3.5", isLoading && "animate-spin")} />
                                        Regenerate
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={handleCopy}
                                        className="h-8 px-2 gap-1.5 text-xs"
                                    >
                                        {copied ? (
                                            <Check className="h-3.5 w-3.5 text-green-500" />
                                        ) : (
                                            <Copy className="h-3.5 w-3.5" />
                                        )}
                                        {copied ? "Copied!" : "Copy"}
                                    </Button>
                                </div>
                            </div>

                            {/* Content Preview */}
                            <div className="rounded-xl border border-border/50 bg-gradient-to-b from-muted/30 to-muted/10 overflow-hidden">
                                <div className="p-4">
                                    {Array.isArray(generatedContent) ? (
                                        <div className="space-y-4">
                                            {generatedContent.map((tweet, index) => (
                                                <div
                                                    key={index}
                                                    className="relative pl-8"
                                                >
                                                    <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#1DA1F2] to-[#1DA1F2]/70 text-white text-xs flex items-center justify-center font-bold shadow-sm">
                                                        {index + 1}
                                                    </div>
                                                    {index < generatedContent.length - 1 && (
                                                        <div className="absolute left-[11px] top-7 w-0.5 h-[calc(100%+8px)] bg-[#1DA1F2]/30" />
                                                    )}
                                                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{tweet}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm whitespace-pre-wrap leading-relaxed">{generatedContent}</p>
                                    )}
                                </div>

                                {Array.isArray(generatedContent) && (
                                    <div className="px-4 py-2.5 border-t border-border/30 bg-muted/20">
                                        <p className="text-xs text-center text-muted-foreground">
                                            <span className="font-medium text-[#1DA1F2]">{generatedContent.length} tweets</span> in thread
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Fixed Footer */}
                <div className="flex-shrink-0 p-6 border-t border-border/50 bg-background/80 backdrop-blur-sm space-y-3">
                    {generatedContent ? (
                        <Button
                            onClick={handleApply}
                            className="w-full h-11 gap-2 text-sm font-semibold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400"
                        >
                            <ArrowRight className="h-4 w-4" />
                            Apply to Editor
                        </Button>
                    ) : (
                        <Button
                            onClick={handleGenerate}
                            disabled={isLoading || (!prompt.trim() && action === "generate")}
                            className="w-full h-11 gap-2 text-sm font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 disabled:opacity-50"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Zap className="h-4 w-4" />
                                    Generate Content
                                </>
                            )}
                        </Button>
                    )}

                    <p className="text-[10px] text-center text-muted-foreground">
                        AI-generated content may require review before posting
                    </p>
                </div>
            </SheetContent>
        </Sheet>
    );
}
