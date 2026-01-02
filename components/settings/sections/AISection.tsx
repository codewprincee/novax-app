"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import {
    Sparkles,
    Brain,
    Wand2,
    MessageSquare,
    Lightbulb,
    Target,
    Save,
    Loader2,
    Info,
    Zap,
    BookOpen,
    PenTool,
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const WRITING_STYLES = [
    { id: "professional", label: "Professional", description: "Clear and business-like" },
    { id: "casual", label: "Casual", description: "Friendly and conversational" },
    { id: "witty", label: "Witty", description: "Clever and engaging" },
    { id: "educational", label: "Educational", description: "Informative and helpful" },
    { id: "inspirational", label: "Inspirational", description: "Motivating and uplifting" },
];

const TONE_OPTIONS = [
    { id: "friendly", label: "Friendly" },
    { id: "authoritative", label: "Authoritative" },
    { id: "humorous", label: "Humorous" },
    { id: "empathetic", label: "Empathetic" },
    { id: "direct", label: "Direct" },
];

export function AISection() {
    const [isSaving, setIsSaving] = useState(false);
    const [writingStyle, setWritingStyle] = useState("professional");
    const [tone, setTone] = useState("friendly");
    const [brandVoice, setBrandVoice] = useState("");
    const [autoSuggest, setAutoSuggest] = useState(true);
    const [hashtagAssist, setHashtagAssist] = useState(true);
    const [contentOptimization, setContentOptimization] = useState(true);

    // Mock AI credits
    const aiCredits = { used: 8, limit: 10 };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            toast.success("AI settings saved successfully");
        } catch (error) {
            toast.error("Failed to save settings");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">AI Assistant</h1>
                <p className="text-muted-foreground mt-1">
                    Customize how AI helps you create content
                </p>
            </div>

            {/* AI Credits */}
            <Card className="border-border/50 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-primary via-purple-500 to-pink-500" />
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                                <Sparkles className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">AI Credits</h3>
                                <p className="text-sm text-muted-foreground">
                                    {aiCredits.limit - aiCredits.used} credits remaining this month
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-32">
                                <Progress value={(aiCredits.used / aiCredits.limit) * 100} className="h-2" />
                                <p className="text-xs text-muted-foreground mt-1 text-center">
                                    {aiCredits.used}/{aiCredits.limit} used
                                </p>
                            </div>
                            <Button variant="outline" size="sm">
                                <Zap className="h-4 w-4 mr-2" />
                                Get More
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Writing Style */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <PenTool className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Writing Style</h3>
                            <p className="text-sm text-muted-foreground">Choose your default writing style</p>
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {WRITING_STYLES.map((style) => (
                            <button
                                key={style.id}
                                onClick={() => setWritingStyle(style.id)}
                                className={cn(
                                    "p-4 rounded-xl border-2 text-left transition-all",
                                    writingStyle === style.id
                                        ? "border-primary bg-primary/5"
                                        : "border-border/50 hover:border-border hover:bg-muted/30"
                                )}
                            >
                                <p className={cn(
                                    "font-medium",
                                    writingStyle === style.id && "text-primary"
                                )}>
                                    {style.label}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {style.description}
                                </p>
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Tone Selection */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <MessageSquare className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Tone of Voice</h3>
                            <p className="text-sm text-muted-foreground">Select the tone for AI-generated content</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {TONE_OPTIONS.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => setTone(option.id)}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-all",
                                    tone === option.id
                                        ? "bg-primary text-white"
                                        : "bg-muted/50 text-muted-foreground hover:bg-muted"
                                )}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Brand Voice */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Brand Voice Training</h3>
                            <p className="text-sm text-muted-foreground">
                                Teach the AI about your unique voice and brand
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="brand-voice">Describe your brand voice</Label>
                            <Textarea
                                id="brand-voice"
                                value={brandVoice}
                                onChange={(e) => setBrandVoice(e.target.value)}
                                placeholder="Example: We're a tech startup that speaks in a friendly, approachable way. We use simple language, avoid jargon, and love to add a touch of humor. Our audience is young professionals..."
                                className="min-h-[120px] resize-none"
                            />
                            <p className="text-xs text-muted-foreground">
                                The more details you provide, the better the AI can match your style
                            </p>
                        </div>

                        <div className="flex items-center gap-2 p-3 rounded-lg bg-blue-500/10 text-blue-600">
                            <Info className="h-4 w-4 shrink-0" />
                            <p className="text-xs">
                                Pro tip: Paste examples of your best-performing posts to help the AI learn your voice
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* AI Features */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Wand2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">AI Features</h3>
                            <p className="text-sm text-muted-foreground">Toggle AI assistance features</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                    <Lightbulb className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <Label className="font-medium">Auto-Suggestions</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Get content suggestions while writing
                                    </p>
                                </div>
                            </div>
                            <Switch
                                checked={autoSuggest}
                                onCheckedChange={setAutoSuggest}
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                    <Target className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <Label className="font-medium">Hashtag Assistant</Label>
                                    <p className="text-xs text-muted-foreground">
                                        AI-powered hashtag recommendations
                                    </p>
                                </div>
                            </div>
                            <Switch
                                checked={hashtagAssist}
                                onCheckedChange={setHashtagAssist}
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                    <Brain className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <Label className="font-medium">Content Optimization</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Optimize posts for better engagement
                                    </p>
                                </div>
                            </div>
                            <Switch
                                checked={contentOptimization}
                                onCheckedChange={setContentOptimization}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
                <Button onClick={handleSave} disabled={isSaving} className="min-w-[120px]">
                    {isSaving ? (
                        <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
