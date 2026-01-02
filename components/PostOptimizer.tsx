"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    TrendingUp, Sparkles, Loader2, CheckCircle, AlertTriangle,
    ThumbsUp, MessageSquare, Share2, Eye, Zap
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface EngagementPrediction {
    score: number;
    level: 'low' | 'medium' | 'high' | 'viral';
    metrics: {
        expectedLikes: { min: number; max: number };
        expectedComments: { min: number; max: number };
        expectedShares: { min: number; max: number };
        expectedReach: { min: number; max: number };
    };
    strengths: string[];
    improvements: string[];
    optimizedContent?: string;
}

export function PostOptimizer() {
    const [content, setContent] = useState("");
    const [platform, setPlatform] = useState<"twitter" | "linkedin">("linkedin");
    const [prediction, setPrediction] = useState<EngagementPrediction | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = async () => {
        if (!content.trim()) {
            toast.error("Please enter your post content");
            return;
        }

        setIsAnalyzing(true);
        try {
            const result = await api.predictEngagement({ content, platform });
            if (result.success && result.data) {
                setPrediction(result.data as EngagementPrediction);
            } else {
                toast.error(result.error || "Failed to analyze post");
            }
        } catch (error) {
            toast.error("Failed to analyze post");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-500";
        if (score >= 60) return "text-amber-500";
        if (score >= 40) return "text-orange-500";
        return "text-red-500";
    };

    const getScoreBackground = (score: number) => {
        if (score >= 80) return "bg-green-500";
        if (score >= 60) return "bg-amber-500";
        if (score >= 40) return "bg-orange-500";
        return "bg-red-500";
    };

    const getLevelBadge = (level: string) => {
        const styles: Record<string, string> = {
            viral: "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
            high: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
            medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
            low: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
        };
        return styles[level] || styles.medium;
    };

    const formatNumber = (num: number) => {
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toString();
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-primary/10 p-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <CardTitle>Post Optimizer</CardTitle>
                        <CardDescription>
                            Predict engagement and get AI-powered improvement suggestions
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Pro Badge */}
                <div className="flex items-center gap-2 p-3 bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary/30 rounded-lg">
                    <Zap className="h-4 w-4 text-primary" />
                    <p className="text-sm text-foreground">
                        <span className="font-medium">Pro Feature</span> - AI-powered engagement prediction
                    </p>
                </div>

                {/* Input Section */}
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Your Post Content</Label>
                        <Textarea
                            placeholder="Paste your post content here to analyze its engagement potential..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="min-h-[150px]"
                        />
                        <p className="text-xs text-muted-foreground text-right">
                            {content.length} characters
                        </p>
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
                                onClick={handleAnalyze}
                                disabled={isAnalyzing || !content.trim()}
                                className="gap-2"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="h-4 w-4" />
                                        Predict Engagement
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Prediction Results */}
                {prediction && (
                    <div className="space-y-6 pt-6 border-t">
                        {/* Score Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Engagement Score</p>
                                <div className="flex items-center gap-3 mt-1">
                                    <span className={cn("text-4xl font-bold", getScoreColor(prediction.score))}>
                                        {prediction.score}
                                    </span>
                                    <span className={cn(
                                        "px-3 py-1 text-sm font-medium rounded-full capitalize",
                                        getLevelBadge(prediction.level)
                                    )}>
                                        {prediction.level} potential
                                    </span>
                                </div>
                            </div>
                            <div className="w-24 h-24 relative">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                    <path
                                        d="M18 2.0845
                                          a 15.9155 15.9155 0 0 1 0 31.831
                                          a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        className="text-muted/30"
                                    />
                                    <path
                                        d="M18 2.0845
                                          a 15.9155 15.9155 0 0 1 0 31.831
                                          a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeDasharray={`${prediction.score}, 100`}
                                        className={getScoreColor(prediction.score)}
                                    />
                                </svg>
                                <span className={cn(
                                    "absolute inset-0 flex items-center justify-center text-lg font-bold",
                                    getScoreColor(prediction.score)
                                )}>
                                    {prediction.score}%
                                </span>
                            </div>
                        </div>

                        {/* Expected Metrics */}
                        <div>
                            <Label className="text-sm font-medium mb-3 block">Expected Performance</Label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div className="p-3 border rounded-lg text-center">
                                    <ThumbsUp className="h-4 w-4 mx-auto text-blue-500 mb-1" />
                                    <p className="text-lg font-bold">
                                        {formatNumber(prediction.metrics.expectedLikes.min)}-{formatNumber(prediction.metrics.expectedLikes.max)}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Likes</p>
                                </div>
                                <div className="p-3 border rounded-lg text-center">
                                    <MessageSquare className="h-4 w-4 mx-auto text-green-500 mb-1" />
                                    <p className="text-lg font-bold">
                                        {formatNumber(prediction.metrics.expectedComments.min)}-{formatNumber(prediction.metrics.expectedComments.max)}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Comments</p>
                                </div>
                                <div className="p-3 border rounded-lg text-center">
                                    <Share2 className="h-4 w-4 mx-auto text-orange-500 mb-1" />
                                    <p className="text-lg font-bold">
                                        {formatNumber(prediction.metrics.expectedShares.min)}-{formatNumber(prediction.metrics.expectedShares.max)}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Shares</p>
                                </div>
                                <div className="p-3 border rounded-lg text-center">
                                    <Eye className="h-4 w-4 mx-auto text-primary mb-1" />
                                    <p className="text-lg font-bold">
                                        {formatNumber(prediction.metrics.expectedReach.min)}-{formatNumber(prediction.metrics.expectedReach.max)}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Reach</p>
                                </div>
                            </div>
                        </div>

                        {/* Strengths & Improvements */}
                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Strengths */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Strengths
                                </Label>
                                <div className="space-y-2">
                                    {prediction.strengths.map((strength, i) => (
                                        <div
                                            key={i}
                                            className="p-2 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded text-sm text-green-700 dark:text-green-300"
                                        >
                                            {strength}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Improvements */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium flex items-center gap-2">
                                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                                    Suggested Improvements
                                </Label>
                                <div className="space-y-2">
                                    {prediction.improvements.map((improvement, i) => (
                                        <div
                                            key={i}
                                            className="p-2 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded text-sm text-amber-700 dark:text-amber-300"
                                        >
                                            {improvement}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Optimized Content */}
                        {prediction.optimizedContent && (
                            <div className="space-y-2">
                                <Label className="text-sm font-medium">AI-Optimized Version</Label>
                                <div className="p-4 border-2 border-primary/30 dark:border-primary/40 rounded-lg bg-primary/5 dark:bg-primary/10">
                                    <p className="text-sm whitespace-pre-wrap">{prediction.optimizedContent}</p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        setContent(prediction.optimizedContent || "");
                                        toast.success("Optimized content applied!");
                                    }}
                                >
                                    Use This Version
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
