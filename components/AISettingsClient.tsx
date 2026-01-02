"use client";

import { useState, useEffect } from "react";
import { Sparkles, Save, Plus, Trash2, Wand2, Loader2, Twitter, Linkedin, Info, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { api } from "@/lib/api";

interface AISettings {
    brandVoice: {
        tone: string;
        personality: string[];
        avoidWords: string[];
        preferredWords: string[];
    };
    writingStyle: {
        useEmojis: boolean;
        emojiFrequency: string;
        useHashtags: boolean;
        maxHashtags: number;
        hashtagStyle: string;
        sentenceLength: string;
    };
    contentPreferences: {
        topics: string[];
        avoidTopics: string[];
        targetAudience: string;
        industry: string;
    };
    platformSettings: {
        twitter: {
            threadStyle: string;
        };
        linkedin: {
            useLineBreaks: boolean;
            includeSignature: boolean;
            signature?: string;
        };
    };
    examplePosts: Array<{
        content: string;
        platform: string;
        notes?: string;
    }>;
    customInstructions: string;
}

const TONE_OPTIONS = [
    { value: "professional", label: "Professional" },
    { value: "casual", label: "Casual" },
    { value: "friendly", label: "Friendly" },
    { value: "authoritative", label: "Authoritative" },
    { value: "humorous", label: "Humorous" },
    { value: "inspirational", label: "Inspirational" },
];

const PERSONALITY_SUGGESTIONS = [
    "Thought leader",
    "Industry expert",
    "Storyteller",
    "Data-driven",
    "Empathetic",
    "Bold",
    "Minimalist",
    "Educational",
];

const DEFAULT_SETTINGS: AISettings = {
    brandVoice: {
        tone: "professional",
        personality: [],
        avoidWords: [],
        preferredWords: [],
    },
    writingStyle: {
        useEmojis: false,
        emojiFrequency: "moderate",
        useHashtags: true,
        maxHashtags: 3,
        hashtagStyle: "camelCase",
        sentenceLength: "medium",
    },
    contentPreferences: {
        topics: [],
        avoidTopics: [],
        targetAudience: "",
        industry: "",
    },
    platformSettings: {
        twitter: {
            threadStyle: "numbered",
        },
        linkedin: {
            useLineBreaks: true,
            includeSignature: false,
            signature: "",
        },
    },
    examplePosts: [],
    customInstructions: "",
};

export function AISettingsClient() {
    const [settings, setSettings] = useState<AISettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);

    // Form state
    const [newPersonality, setNewPersonality] = useState("");
    const [newAvoidWord, setNewAvoidWord] = useState("");
    const [newPreferredWord, setNewPreferredWord] = useState("");
    const [newTopic, setNewTopic] = useState("");
    const [newAvoidTopic, setNewAvoidTopic] = useState("");

    // Example post form
    const [exampleContent, setExampleContent] = useState("");
    const [examplePlatform, setExamplePlatform] = useState<"twitter" | "linkedin">("twitter");
    const [exampleNotes, setExampleNotes] = useState("");

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setLoading(true);
        try {
            const result = await api.getAiSettings();
            if (result.success && result.data && Object.keys(result.data).length > 0) {
                // Merge with defaults to ensure all fields exist
                setSettings({ ...DEFAULT_SETTINGS, ...result.data });
            } else {
                // Use defaults if no settings exist
                setSettings(DEFAULT_SETTINGS);
            }
        } catch (error) {
            // Use defaults on error
            setSettings(DEFAULT_SETTINGS);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!settings) return;

        setSaving(true);
        try {
            const result = await api.updateAiSettings({
                defaultTone: settings.brandVoice.tone,
                includeHashtags: settings.writingStyle.useHashtags,
                includeEmojis: settings.writingStyle.useEmojis,
                customPrompt: settings.customInstructions,
            });
            if (result.success) {
                toast.success("Settings saved!");
            } else {
                toast.error(result.error || "Failed to save settings");
            }
        } catch (error) {
            toast.error("Failed to save settings");
        } finally {
            setSaving(false);
        }
    };

    const handleAnalyze = async () => {
        setAnalyzing(true);
        try {
            const result = await api.analyzeVoice();
            if (result.success && result.data) {
                toast.success("Settings updated based on your posts!");
                loadSettings();
            } else {
                toast.info("Post more content to get personalized suggestions");
            }
        } catch (error) {
            toast.error("Failed to analyze posts");
        } finally {
            setAnalyzing(false);
        }
    };

    const addToArray = (key: string, value: string, parentKey?: string) => {
        if (!value.trim() || !settings) return;

        setSettings(prev => {
            if (!prev) return prev;

            if (parentKey) {
                const parent = prev[parentKey as keyof AISettings] as any;
                return {
                    ...prev,
                    [parentKey]: {
                        ...parent,
                        [key]: [...(parent[key] || []), value.trim()]
                    }
                };
            }

            return {
                ...prev,
                [key]: [...((prev as any)[key] || []), value.trim()]
            };
        });
    };

    const removeFromArray = (key: string, index: number, parentKey?: string) => {
        if (!settings) return;

        setSettings(prev => {
            if (!prev) return prev;

            if (parentKey) {
                const parent = prev[parentKey as keyof AISettings] as any;
                return {
                    ...prev,
                    [parentKey]: {
                        ...parent,
                        [key]: parent[key].filter((_: any, i: number) => i !== index)
                    }
                };
            }

            return {
                ...prev,
                [key]: ((prev as any)[key] || []).filter((_: any, i: number) => i !== index)
            };
        });
    };

    const handleAddExample = async () => {
        if (!exampleContent.trim()) {
            toast.error("Content is required");
            return;
        }

        try {
            const result = await api.saveVoiceSample(exampleContent);
            if (result.success) {
                setExampleContent("");
                setExampleNotes("");
                loadSettings();
                toast.success("Example added!");
            } else {
                toast.error(result.error || "Failed to add example");
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to add example");
        }
    };

    const handleRemoveExample = async (index: number) => {
        // Note: Remove example functionality would need backend support
        // For now, just remove from local state
        if (settings) {
            const newExamples = settings.examplePosts.filter((_, i) => i !== index);
            setSettings({ ...settings, examplePosts: newExamples });
            toast.success("Example removed");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (!settings) return null;

    return (
        <div className="space-y-6">
            {/* Actions */}
            <div className="flex gap-3">
                <Button onClick={handleSave} disabled={saving}>
                    {saving ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                        <Save className="h-4 w-4 mr-2" />
                    )}
                    Save Settings
                </Button>
                <Button variant="outline" onClick={handleAnalyze} disabled={analyzing}>
                    {analyzing ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                        <Wand2 className="h-4 w-4 mr-2" />
                    )}
                    Auto-Detect from Posts
                </Button>
            </div>

            <Tabs defaultValue="voice">
                <TabsList>
                    <TabsTrigger value="voice">Brand Voice</TabsTrigger>
                    <TabsTrigger value="style">Writing Style</TabsTrigger>
                    <TabsTrigger value="content">Content</TabsTrigger>
                    <TabsTrigger value="examples">Examples</TabsTrigger>
                    <TabsTrigger value="platforms">Platforms</TabsTrigger>
                </TabsList>

                <TabsContent value="voice" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Brand Voice</CardTitle>
                            <CardDescription>Define your unique tone and personality</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Tone */}
                            <div className="space-y-2">
                                <Label>Tone</Label>
                                <Select
                                    value={settings.brandVoice.tone}
                                    onValueChange={(v: any) => setSettings({
                                        ...settings,
                                        brandVoice: { ...settings.brandVoice, tone: v }
                                    })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {TONE_OPTIONS.map(opt => (
                                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Personality Traits */}
                            <div className="space-y-2">
                                <Label>Personality Traits</Label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {settings.brandVoice.personality.map((trait, i) => (
                                        <Badge key={i} variant="secondary" className="cursor-pointer" onClick={() => removeFromArray("personality", i, "brandVoice")}>
                                            {trait} ×
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Input
                                        value={newPersonality}
                                        onChange={(e) => setNewPersonality(e.target.value)}
                                        placeholder="Add trait..."
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                addToArray("personality", newPersonality, "brandVoice");
                                                setNewPersonality("");
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            addToArray("personality", newPersonality, "brandVoice");
                                            setNewPersonality("");
                                        }}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {PERSONALITY_SUGGESTIONS.filter(s => !settings.brandVoice.personality.includes(s)).slice(0, 5).map(suggestion => (
                                        <Badge
                                            key={suggestion}
                                            variant="outline"
                                            className="cursor-pointer text-xs"
                                            onClick={() => addToArray("personality", suggestion, "brandVoice")}
                                        >
                                            + {suggestion}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Avoid Words */}
                            <div className="space-y-2">
                                <Label>Words to Avoid</Label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {settings.brandVoice.avoidWords.map((word, i) => (
                                        <Badge key={i} variant="destructive" className="cursor-pointer" onClick={() => removeFromArray("avoidWords", i, "brandVoice")}>
                                            {word} ×
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Input
                                        value={newAvoidWord}
                                        onChange={(e) => setNewAvoidWord(e.target.value)}
                                        placeholder="e.g., synergy, leverage..."
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                addToArray("avoidWords", newAvoidWord, "brandVoice");
                                                setNewAvoidWord("");
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            addToArray("avoidWords", newAvoidWord, "brandVoice");
                                            setNewAvoidWord("");
                                        }}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            {/* Preferred Words */}
                            <div className="space-y-2">
                                <Label>Preferred Words/Phrases</Label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {settings.brandVoice.preferredWords.map((word, i) => (
                                        <Badge key={i} className="cursor-pointer" onClick={() => removeFromArray("preferredWords", i, "brandVoice")}>
                                            {word} ×
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Input
                                        value={newPreferredWord}
                                        onChange={(e) => setNewPreferredWord(e.target.value)}
                                        placeholder="Words you love to use..."
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                addToArray("preferredWords", newPreferredWord, "brandVoice");
                                                setNewPreferredWord("");
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            addToArray("preferredWords", newPreferredWord, "brandVoice");
                                            setNewPreferredWord("");
                                        }}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="style" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Writing Style</CardTitle>
                            <CardDescription>Configure formatting preferences</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Emojis */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label>Use Emojis</Label>
                                    <p className="text-sm text-muted-foreground">Include emojis in generated content</p>
                                </div>
                                <Switch
                                    checked={settings.writingStyle.useEmojis}
                                    onCheckedChange={(v) => setSettings({
                                        ...settings,
                                        writingStyle: { ...settings.writingStyle, useEmojis: v }
                                    })}
                                />
                            </div>

                            {settings.writingStyle.useEmojis && (
                                <div className="space-y-2">
                                    <Label>Emoji Frequency</Label>
                                    <Select
                                        value={settings.writingStyle.emojiFrequency}
                                        onValueChange={(v: any) => setSettings({
                                            ...settings,
                                            writingStyle: { ...settings.writingStyle, emojiFrequency: v }
                                        })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="minimal">Minimal (1-2)</SelectItem>
                                            <SelectItem value="moderate">Moderate (3-5)</SelectItem>
                                            <SelectItem value="heavy">Heavy (6+)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            {/* Hashtags */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label>Use Hashtags</Label>
                                    <p className="text-sm text-muted-foreground">Include hashtags in posts</p>
                                </div>
                                <Switch
                                    checked={settings.writingStyle.useHashtags}
                                    onCheckedChange={(v) => setSettings({
                                        ...settings,
                                        writingStyle: { ...settings.writingStyle, useHashtags: v }
                                    })}
                                />
                            </div>

                            {settings.writingStyle.useHashtags && (
                                <div className="grid gap-4 grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>Max Hashtags</Label>
                                        <Select
                                            value={settings.writingStyle.maxHashtags.toString()}
                                            onValueChange={(v) => setSettings({
                                                ...settings,
                                                writingStyle: { ...settings.writingStyle, maxHashtags: parseInt(v) }
                                            })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {[1, 2, 3, 5, 7, 10].map(n => (
                                                    <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Style</Label>
                                        <Select
                                            value={settings.writingStyle.hashtagStyle}
                                            onValueChange={(v: any) => setSettings({
                                                ...settings,
                                                writingStyle: { ...settings.writingStyle, hashtagStyle: v }
                                            })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="camelCase">#CamelCase</SelectItem>
                                                <SelectItem value="lowercase">#lowercase</SelectItem>
                                                <SelectItem value="uppercase">#UPPERCASE</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            )}

                            {/* Sentence Length */}
                            <div className="space-y-2">
                                <Label>Sentence Length</Label>
                                <Select
                                    value={settings.writingStyle.sentenceLength}
                                    onValueChange={(v: any) => setSettings({
                                        ...settings,
                                        writingStyle: { ...settings.writingStyle, sentenceLength: v }
                                    })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="short">Short & punchy</SelectItem>
                                        <SelectItem value="medium">Medium length</SelectItem>
                                        <SelectItem value="long">Long & detailed</SelectItem>
                                        <SelectItem value="mixed">Mixed variety</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="content" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Content Preferences</CardTitle>
                            <CardDescription>Guide what content the AI generates</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Topics */}
                            <div className="space-y-2">
                                <Label>Favorite Topics</Label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {settings.contentPreferences.topics.map((topic, i) => (
                                        <Badge key={i} className="cursor-pointer" onClick={() => removeFromArray("topics", i, "contentPreferences")}>
                                            {topic} ×
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Input
                                        value={newTopic}
                                        onChange={(e) => setNewTopic(e.target.value)}
                                        placeholder="e.g., AI, Productivity, Leadership..."
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            addToArray("topics", newTopic, "contentPreferences");
                                            setNewTopic("");
                                        }}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            {/* Topics to Avoid */}
                            <div className="space-y-2">
                                <Label>Topics to Avoid</Label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {settings.contentPreferences.avoidTopics.map((topic, i) => (
                                        <Badge key={i} variant="destructive" className="cursor-pointer" onClick={() => removeFromArray("avoidTopics", i, "contentPreferences")}>
                                            {topic} ×
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Input
                                        value={newAvoidTopic}
                                        onChange={(e) => setNewAvoidTopic(e.target.value)}
                                        placeholder="Topics you don't want..."
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            addToArray("avoidTopics", newAvoidTopic, "contentPreferences");
                                            setNewAvoidTopic("");
                                        }}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            {/* Target Audience */}
                            <div className="space-y-2">
                                <Label>Target Audience</Label>
                                <Textarea
                                    value={settings.contentPreferences.targetAudience}
                                    onChange={(e) => setSettings({
                                        ...settings,
                                        contentPreferences: { ...settings.contentPreferences, targetAudience: e.target.value }
                                    })}
                                    placeholder="Describe your ideal audience..."
                                    rows={2}
                                />
                            </div>

                            {/* Industry */}
                            <div className="space-y-2">
                                <Label>Industry/Niche</Label>
                                <Input
                                    value={settings.contentPreferences.industry}
                                    onChange={(e) => setSettings({
                                        ...settings,
                                        contentPreferences: { ...settings.contentPreferences, industry: e.target.value }
                                    })}
                                    placeholder="e.g., SaaS, E-commerce, Finance..."
                                />
                            </div>

                            {/* Custom Instructions */}
                            <div className="space-y-2">
                                <Label>Custom Instructions</Label>
                                <Textarea
                                    value={settings.customInstructions}
                                    onChange={(e) => setSettings({
                                        ...settings,
                                        customInstructions: e.target.value
                                    })}
                                    placeholder="Any specific instructions for the AI when generating content..."
                                    rows={4}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="examples" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Example Posts</CardTitle>
                            <CardDescription>
                                Add your best posts to help AI learn your style (max 20)
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Add Example Form */}
                            <div className="space-y-4 p-4 border rounded-lg">
                                <div className="flex gap-2">
                                    <Button
                                        type="button"
                                        variant={examplePlatform === "twitter" ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setExamplePlatform("twitter")}
                                    >
                                        <Twitter className="h-4 w-4 mr-2" />
                                        Twitter
                                    </Button>
                                    <Button
                                        type="button"
                                        variant={examplePlatform === "linkedin" ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setExamplePlatform("linkedin")}
                                    >
                                        <Linkedin className="h-4 w-4 mr-2" />
                                        LinkedIn
                                    </Button>
                                </div>
                                <Textarea
                                    value={exampleContent}
                                    onChange={(e) => setExampleContent(e.target.value)}
                                    placeholder="Paste one of your best performing posts..."
                                    rows={3}
                                />
                                <Input
                                    value={exampleNotes}
                                    onChange={(e) => setExampleNotes(e.target.value)}
                                    placeholder="Notes (optional): Why this post worked well..."
                                />
                                <Button onClick={handleAddExample}>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add Example
                                </Button>
                            </div>

                            {/* Examples List */}
                            <div className="space-y-3">
                                {settings.examplePosts.map((example, i) => (
                                    <div key={i} className="p-3 bg-muted rounded-lg">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    {example.platform === "twitter" ? (
                                                        <Twitter className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                                                    ) : (
                                                        <Linkedin className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                                                    )}
                                                    <span className="text-sm font-medium capitalize">{example.platform}</span>
                                                </div>
                                                <p className="text-sm">{example.content}</p>
                                                {example.notes && (
                                                    <p className="text-xs text-muted-foreground mt-2">{example.notes}</p>
                                                )}
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleRemoveExample(i)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                {settings.examplePosts.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                        <p>No examples yet</p>
                                        <p className="text-sm">Add your best posts to train the AI</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="platforms" className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Twitter className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                                    Twitter Settings
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Thread Style</Label>
                                    <Select
                                        value={settings.platformSettings.twitter.threadStyle}
                                        onValueChange={(v: any) => setSettings({
                                            ...settings,
                                            platformSettings: {
                                                ...settings.platformSettings,
                                                twitter: { ...settings.platformSettings.twitter, threadStyle: v }
                                            }
                                        })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="numbered">Numbered (1/, 2/, 3/)</SelectItem>
                                            <SelectItem value="emoji">Emoji markers</SelectItem>
                                            <SelectItem value="plain">Plain (no markers)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Linkedin className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                                    LinkedIn Settings
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Label>Use Line Breaks</Label>
                                    <Switch
                                        checked={settings.platformSettings.linkedin.useLineBreaks}
                                        onCheckedChange={(v) => setSettings({
                                            ...settings,
                                            platformSettings: {
                                                ...settings.platformSettings,
                                                linkedin: { ...settings.platformSettings.linkedin, useLineBreaks: v }
                                            }
                                        })}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <Label>Include Signature</Label>
                                    <Switch
                                        checked={settings.platformSettings.linkedin.includeSignature}
                                        onCheckedChange={(v) => setSettings({
                                            ...settings,
                                            platformSettings: {
                                                ...settings.platformSettings,
                                                linkedin: { ...settings.platformSettings.linkedin, includeSignature: v }
                                            }
                                        })}
                                    />
                                </div>
                                {settings.platformSettings.linkedin.includeSignature && (
                                    <div className="space-y-2">
                                        <Label>Signature</Label>
                                        <Input
                                            value={settings.platformSettings.linkedin.signature || ""}
                                            onChange={(e) => setSettings({
                                                ...settings,
                                                platformSettings: {
                                                    ...settings.platformSettings,
                                                    linkedin: { ...settings.platformSettings.linkedin, signature: e.target.value }
                                                }
                                            })}
                                            placeholder="e.g., - John | CEO @Company"
                                        />
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
