"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Zap, Sparkles, Copy, Check, RefreshCw, Loader2, Lightbulb, Target
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface Hook {
    text: string;
    style: string;
}

interface CTA {
    text: string;
    goal: string;
}

export function HookGenerator() {
    const [topic, setTopic] = useState("");
    const [platform, setPlatform] = useState<"twitter" | "linkedin">("linkedin");
    const [hooks, setHooks] = useState<Hook[]>([]);
    const [ctas, setCtas] = useState<CTA[]>([]);
    const [isGeneratingHooks, setIsGeneratingHooks] = useState(false);
    const [isGeneratingCTAs, setIsGeneratingCTAs] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    const [copiedCTAIndex, setCopiedCTAIndex] = useState<number | null>(null);
    const [ctaGoal, setCtaGoal] = useState("engagement");

    const handleGenerateHooks = async () => {
        if (!topic.trim()) {
            toast.error("Please enter a topic");
            return;
        }

        setIsGeneratingHooks(true);
        try {
            const result = await api.generateHooks({ topic, count: 5, platform });
            if (result.success && result.data) {
                const data = result.data as { hooks: Hook[] };
                setHooks(data.hooks || []);
                toast.success("Generated 5 hook variations!");
            } else {
                toast.error(result.error || "Failed to generate hooks");
            }
        } catch (error) {
            toast.error("Failed to generate hooks");
        } finally {
            setIsGeneratingHooks(false);
        }
    };

    const handleGenerateCTAs = async () => {
        if (!topic.trim()) {
            toast.error("Please enter a topic");
            return;
        }

        setIsGeneratingCTAs(true);
        try {
            const result = await api.generateCTAs({ topic, count: 5, goal: ctaGoal });
            if (result.success && result.data) {
                const data = result.data as { ctas: CTA[] };
                setCtas(data.ctas || []);
                toast.success("Generated CTA suggestions!");
            } else {
                toast.error(result.error || "Failed to generate CTAs");
            }
        } catch (error) {
            toast.error("Failed to generate CTAs");
        } finally {
            setIsGeneratingCTAs(false);
        }
    };

    const copyHook = async (hook: string, index: number) => {
        try {
            await navigator.clipboard.writeText(hook);
            setCopiedIndex(index);
            toast.success("Hook copied to clipboard!");
            setTimeout(() => setCopiedIndex(null), 2000);
        } catch (error) {
            toast.error("Failed to copy");
        }
    };

    const copyCTA = async (cta: string, index: number) => {
        try {
            await navigator.clipboard.writeText(cta);
            setCopiedCTAIndex(index);
            toast.success("CTA copied to clipboard!");
            setTimeout(() => setCopiedCTAIndex(null), 2000);
        } catch (error) {
            toast.error("Failed to copy");
        }
    };

    return (
        <div className="space-y-6">
            {/* Hook Generator Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-amber-500/10 p-2">
                            <Lightbulb className="h-5 w-5 text-amber-500" />
                        </div>
                        <div>
                            <CardTitle>Hook Generator</CardTitle>
                            <CardDescription>
                                Generate attention-grabbing opening lines for your posts
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Input Section */}
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Topic or Idea</Label>
                            <Textarea
                                placeholder="What's your post about? e.g., 'Building a startup while working full-time'"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                className="min-h-[80px]"
                            />
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1 space-y-2">
                                <Label>Platform</Label>
                                <Select
                                    value={platform}
                                    onValueChange={(value: "twitter" | "linkedin") => setPlatform(value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                                        <SelectItem value="twitter">Twitter</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-end">
                                <Button
                                    onClick={handleGenerateHooks}
                                    disabled={isGeneratingHooks || !topic.trim()}
                                    className="gap-2"
                                >
                                    {isGeneratingHooks ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="h-4 w-4" />
                                            Generate Hooks
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Generated Hooks */}
                    {hooks.length > 0 && (
                        <div className="space-y-3 pt-4 border-t">
                            <Label className="text-sm font-medium">Generated Hooks</Label>
                            {hooks.map((hook, index) => (
                                <div
                                    key={index}
                                    className="p-4 border rounded-lg hover:border-primary/50 transition-colors group"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium">{hook.text}</p>
                                            <span className="text-xs text-muted-foreground mt-1 inline-block px-2 py-0.5 bg-muted rounded">
                                                {hook.style}
                                            </span>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => copyHook(hook.text, index)}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            {copiedIndex === index ? (
                                                <Check className="h-4 w-4 text-green-500" />
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            ))}
                            <Button
                                variant="outline"
                                className="w-full gap-2"
                                onClick={handleGenerateHooks}
                                disabled={isGeneratingHooks}
                            >
                                <RefreshCw className="h-4 w-4" />
                                Regenerate
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* CTA Generator Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-green-500/10 p-2">
                            <Target className="h-5 w-5 text-green-500" />
                        </div>
                        <div>
                            <CardTitle>CTA Generator</CardTitle>
                            <CardDescription>
                                Generate compelling call-to-actions for your content
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Input Section */}
                    <div className="flex gap-4">
                        <div className="flex-1 space-y-2">
                            <Label>CTA Goal</Label>
                            <Select
                                value={ctaGoal}
                                onValueChange={setCtaGoal}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="engagement">Engagement (comments/likes)</SelectItem>
                                    <SelectItem value="follow">Grow Followers</SelectItem>
                                    <SelectItem value="click">Website Clicks</SelectItem>
                                    <SelectItem value="share">Shares/Reposts</SelectItem>
                                    <SelectItem value="dm">Start Conversations</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex items-end">
                            <Button
                                onClick={handleGenerateCTAs}
                                disabled={isGeneratingCTAs || !topic.trim()}
                                variant="outline"
                                className="gap-2"
                            >
                                {isGeneratingCTAs ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Target className="h-4 w-4" />
                                        Generate CTAs
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>

                    {/* Generated CTAs */}
                    {ctas.length > 0 && (
                        <div className="space-y-3 pt-4 border-t">
                            <Label className="text-sm font-medium">Generated CTAs</Label>
                            {ctas.map((cta, index) => (
                                <div
                                    key={index}
                                    className="p-3 border rounded-lg hover:border-green-500/50 transition-colors group flex items-center justify-between gap-3"
                                >
                                    <div>
                                        <p className="text-sm">{cta.text}</p>
                                        <span className="text-xs text-muted-foreground capitalize">
                                            {cta.goal}
                                        </span>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => copyCTA(cta.text, index)}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        {copiedCTAIndex === index ? (
                                            <Check className="h-4 w-4 text-green-500" />
                                        ) : (
                                            <Copy className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
