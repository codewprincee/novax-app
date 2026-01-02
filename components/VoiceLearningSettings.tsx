"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
    Brain, Sparkles, RefreshCw, Check, AlertCircle, Linkedin, FileText, Zap, Loader2
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";

interface VoiceProfile {
    _id?: string;
    userId?: string;
    lastAnalyzedAt: string | null;
    postsAnalyzed: number;
    confidenceScore?: number;
    writingStyle?: {
        tone: string;
        formality: number;
        personality: string[];
    };
    structurePatterns?: {
        avgPostLength: number;
        avgSentenceLength: number;
        usesHooks: boolean;
        hookPatterns: string[];
        usesCTAs: boolean;
        ctaPatterns: string[];
        paragraphStyle: string;
    };
    formattingPreferences?: {
        usesEmojis: boolean;
        emojiFrequency: string;
        commonEmojis: string[];
        usesHashtags: boolean;
        hashtagCount: number;
        usesBulletPoints: boolean;
        usesLineBreaks: boolean;
    };
    contentThemes?: {
        topics: string[];
        contentPillars: string[];
        industryFocus: string[];
    };
    vocabulary?: {
        signaturePhrases: string[];
        commonWords: string[];
        avoidedWords: string[];
        transitionPhrases: string[];
    };
    generatedPrompt?: string;
    customInstructions?: string;
}

export function VoiceLearningSettings() {
    const [profile, setProfile] = useState<VoiceProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [progress, setProgress] = useState(0);
    const [customInstructions, setCustomInstructions] = useState("");

    useEffect(() => {
        loadVoiceProfile();
    }, []);

    const loadVoiceProfile = async () => {
        try {
            const result = await api.getVoiceProfile();
            if (result.success && result.data) {
                const profileData = result.data as VoiceProfile;
                setProfile(profileData);
                setCustomInstructions(profileData.customInstructions || "");
            }
        } catch (error) {
            console.error("Failed to load voice profile:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        setProgress(0);

        // Progress animation
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 90) {
                    clearInterval(interval);
                    return 90;
                }
                return prev + 10;
            });
        }, 800);

        try {
            const result = await api.analyzeVoiceFromSyncedPosts();

            clearInterval(interval);
            setProgress(100);

            if (result.success && result.data) {
                const data = result.data as { profile: VoiceProfile; postsAnalyzed: number; confidenceScore: number };
                setProfile(data.profile);
                setCustomInstructions(data.profile.customInstructions || "");
                toast.success(`Voice profile created from ${data.postsAnalyzed} posts!`);
            } else {
                toast.error(result.error || "Failed to analyze voice");
            }
        } catch (error) {
            clearInterval(interval);
            toast.error("Failed to analyze voice profile");
        } finally {
            setIsAnalyzing(false);
            setTimeout(() => setProgress(0), 1000);
        }
    };

    const handleSaveInstructions = async () => {
        setIsSaving(true);
        try {
            const result = await api.updateVoiceInstructions(customInstructions);
            if (result.success) {
                toast.success("Custom instructions saved!");
            } else {
                toast.error(result.error || "Failed to save instructions");
            }
        } catch (error) {
            toast.error("Failed to save instructions");
        } finally {
            setIsSaving(false);
        }
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Never";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    if (isLoading) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        );
    }

    const hasProfile = profile && profile.postsAnalyzed > 0;

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-orange-500/10 p-2">
                        <Brain className="h-5 w-5 text-orange-500" />
                    </div>
                    <div>
                        <CardTitle>Voice Learning</CardTitle>
                        <CardDescription>
                            AI learns your unique writing style from your synced posts
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Pro Badge */}
                <div className="flex items-center gap-2 p-3 bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg">
                    <Zap className="h-4 w-4 text-orange-600" />
                    <p className="text-sm text-orange-800 dark:text-orange-200">
                        <span className="font-medium">Creator+ Feature</span> - Sync LinkedIn posts to train AI on your voice
                    </p>
                </div>

                {!hasProfile ? (
                    // Not analyzed yet
                    <div className="space-y-4">
                        <div className="p-6 border-2 border-dashed rounded-lg text-center">
                            {isAnalyzing ? (
                                <div className="space-y-4">
                                    <RefreshCw className="h-10 w-10 mx-auto text-primary animate-spin" />
                                    <div>
                                        <p className="font-medium">Analyzing your posts...</p>
                                        <p className="text-sm text-muted-foreground">
                                            This may take a minute
                                        </p>
                                    </div>
                                    <Progress value={progress} className="w-full max-w-xs mx-auto" />
                                    <p className="text-xs text-muted-foreground">
                                        {progress}% complete
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <Brain className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                                    <h4 className="font-medium">Voice Profile Not Created Yet</h4>
                                    <p className="text-sm text-muted-foreground mt-1 mb-4">
                                        Voice analysis happens <strong>automatically</strong> when you sync 5+ LinkedIn posts.
                                        <br />
                                        <span className="text-xs">Or you can trigger it manually below.</span>
                                    </p>
                                    <div className="flex gap-2 justify-center">
                                        <Button variant="outline" asChild>
                                            <a href="/dashboard/linkedin" className="gap-2">
                                                <Linkedin className="h-4 w-4" />
                                                Sync Posts
                                            </a>
                                        </Button>
                                        <Button onClick={handleAnalyze} className="gap-2">
                                            <Brain className="h-4 w-4" />
                                            Analyze Now
                                        </Button>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                            <Check className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-sm text-green-800 dark:text-green-200">
                                <p className="font-medium">Automatic Voice Learning</p>
                                <p className="text-green-700 dark:text-green-300 text-xs mt-1">
                                    Once you sync your LinkedIn posts, we'll automatically analyze them to learn your writing style. No manual action required!
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    // Profile analyzed
                    <div className="space-y-6">
                        {/* Status */}
                        <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg">
                            <div className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-orange-600" />
                                <span className="text-sm font-medium text-orange-800 dark:text-orange-200">
                                    Voice Profile Active
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-orange-600">
                                    {profile.postsAnalyzed} posts analyzed
                                </span>
                                {profile.confidenceScore && (
                                    <span className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900 rounded-full text-orange-700 dark:text-orange-300">
                                        {profile.confidenceScore}% confidence
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Writing Style */}
                        {profile.writingStyle && (
                            <div>
                                <Label className="text-sm font-medium">Writing Style</Label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full capitalize">
                                        {profile.writingStyle.tone}
                                    </span>
                                    {profile.writingStyle.personality?.map((trait) => (
                                        <span
                                            key={trait}
                                            className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full capitalize"
                                        >
                                            {trait}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-2 flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">Formality:</span>
                                    <div className="flex-1 h-2 bg-muted rounded-full max-w-[100px]">
                                        <div
                                            className="h-full bg-primary rounded-full"
                                            style={{ width: `${(profile.writingStyle.formality || 5) * 10}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-muted-foreground">{profile.writingStyle.formality}/10</span>
                                </div>
                            </div>
                        )}

                        {/* Structure Patterns */}
                        {profile.structurePatterns && (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 border rounded-lg">
                                    <p className="text-xs text-muted-foreground">Avg Post Length</p>
                                    <p className="font-medium">{profile.structurePatterns.avgPostLength} chars</p>
                                </div>
                                <div className="p-3 border rounded-lg">
                                    <p className="text-xs text-muted-foreground">Paragraph Style</p>
                                    <p className="font-medium capitalize">{profile.structurePatterns.paragraphStyle}</p>
                                </div>
                                <div className="p-3 border rounded-lg">
                                    <p className="text-xs text-muted-foreground">Uses Hooks</p>
                                    <p className="font-medium">{profile.structurePatterns.usesHooks ? "Yes" : "No"}</p>
                                </div>
                                <div className="p-3 border rounded-lg">
                                    <p className="text-xs text-muted-foreground">Uses CTAs</p>
                                    <p className="font-medium">{profile.structurePatterns.usesCTAs ? "Yes" : "No"}</p>
                                </div>
                            </div>
                        )}

                        {/* Hook Patterns */}
                        {profile.structurePatterns?.hookPatterns && profile.structurePatterns.hookPatterns.length > 0 && (
                            <div>
                                <Label className="text-sm font-medium">Your Hook Patterns</Label>
                                <div className="space-y-2 mt-2">
                                    {profile.structurePatterns.hookPatterns.slice(0, 3).map((pattern, i) => (
                                        <p key={i} className="text-sm text-muted-foreground p-2 bg-muted/50 rounded">
                                            "{pattern}"
                                        </p>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Signature Phrases */}
                        {profile.vocabulary?.signaturePhrases && profile.vocabulary.signaturePhrases.length > 0 && (
                            <div>
                                <Label className="text-sm font-medium">Signature Phrases</Label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {profile.vocabulary.signaturePhrases.map((phrase) => (
                                        <span
                                            key={phrase}
                                            className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                                        >
                                            "{phrase}"
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Formatting */}
                        {profile.formattingPreferences && (
                            <div>
                                <Label className="text-sm font-medium">Formatting Preferences</Label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    <span className="px-2 py-1 bg-muted text-xs rounded">
                                        Emojis: {profile.formattingPreferences.emojiFrequency}
                                    </span>
                                    {profile.formattingPreferences.usesHashtags && (
                                        <span className="px-2 py-1 bg-muted text-xs rounded">
                                            ~{profile.formattingPreferences.hashtagCount} hashtags/post
                                        </span>
                                    )}
                                    {profile.formattingPreferences.usesBulletPoints && (
                                        <span className="px-2 py-1 bg-muted text-xs rounded">
                                            Uses bullet points
                                        </span>
                                    )}
                                    {profile.formattingPreferences.usesLineBreaks && (
                                        <span className="px-2 py-1 bg-muted text-xs rounded">
                                            Uses line breaks
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Content Themes */}
                        {profile.contentThemes?.topics && profile.contentThemes.topics.length > 0 && (
                            <div>
                                <Label className="text-sm font-medium">Content Themes</Label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {profile.contentThemes.topics.map((topic) => (
                                        <span
                                            key={topic}
                                            className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs rounded-full"
                                        >
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Last Updated */}
                        <p className="text-xs text-muted-foreground">
                            Last analyzed: {formatDate(profile.lastAnalyzedAt)}
                        </p>

                        {/* Refresh Button */}
                        <Button
                            variant="outline"
                            className="w-full gap-2"
                            onClick={handleAnalyze}
                            disabled={isAnalyzing}
                        >
                            {isAnalyzing ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <RefreshCw className="h-4 w-4" />
                            )}
                            Re-analyze Posts
                        </Button>
                    </div>
                )}

                {/* Custom Instructions */}
                <div className="pt-4 border-t">
                    <div className="flex items-center gap-2 mb-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <Label className="text-sm font-medium">Custom Style Instructions</Label>
                    </div>
                    <Textarea
                        placeholder="Add any specific writing preferences or rules for AI to follow..."
                        value={customInstructions}
                        onChange={(e) => setCustomInstructions(e.target.value)}
                        className="min-h-[80px]"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                        Example: "Always include a call-to-action" or "Avoid using emojis"
                    </p>
                </div>

                <Button
                    className="w-full gap-2"
                    onClick={handleSaveInstructions}
                    disabled={isSaving}
                >
                    {isSaving ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <Sparkles className="h-4 w-4" />
                    )}
                    Save Voice Settings
                </Button>
            </CardContent>
        </Card>
    );
}
