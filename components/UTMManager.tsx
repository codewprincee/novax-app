"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Link2, Copy, Check, Loader2, BarChart3, ExternalLink,
    MousePointer, Users, TrendingUp
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";

interface UTMAnalytics {
    totalClicks: number;
    totalUniqueClicks: number;
    links: {
        _id: string;
        originalUrl: string;
        utmParams: {
            source: string;
            medium: string;
            campaign: string;
        };
        clickCount: number;
        uniqueClicks: number;
        lastClickedAt: string;
    }[];
    topLinks: {
        _id: string;
        originalUrl: string;
        clickCount: number;
    }[];
}

export function UTMManager() {
    const [url, setUrl] = useState("");
    const [source, setSource] = useState("linkedin");
    const [medium, setMedium] = useState("social");
    const [campaign, setCampaign] = useState("");
    const [content, setContent] = useState("");
    const [generatedUrl, setGeneratedUrl] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    // Auto-tag states
    const [postContent, setPostContent] = useState("");
    const [platform, setPlatform] = useState<"twitter" | "linkedin">("linkedin");
    const [taggedContent, setTaggedContent] = useState("");
    const [isTagging, setIsTagging] = useState(false);

    // Analytics states
    const [analytics, setAnalytics] = useState<UTMAnalytics | null>(null);
    const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false);

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {
        setIsLoadingAnalytics(true);
        try {
            const result = await api.getUTMAnalytics({ limit: 20 });
            if (result.success && result.data) {
                setAnalytics(result.data as UTMAnalytics);
            }
        } catch (error) {
            console.error("Failed to load analytics:", error);
        } finally {
            setIsLoadingAnalytics(false);
        }
    };

    const handleGenerateUrl = async () => {
        if (!url.trim()) {
            toast.error("Please enter a URL");
            return;
        }

        setIsGenerating(true);
        try {
            const result = await api.generateUTMUrl({
                url,
                source,
                medium,
                campaign: campaign || undefined,
                content: content || undefined,
            });

            if (result.success && result.data) {
                const data = result.data as { url: string };
                setGeneratedUrl(data.url);
                toast.success("UTM URL generated!");
            } else {
                toast.error(result.error || "Failed to generate URL");
            }
        } catch (error) {
            toast.error("Failed to generate URL");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAutoTag = async () => {
        if (!postContent.trim()) {
            toast.error("Please enter post content with links");
            return;
        }

        setIsTagging(true);
        try {
            const result = await api.autoTagLinks({
                content: postContent,
                platform,
                campaign: campaign || undefined,
            });

            if (result.success && result.data) {
                const data = result.data as { content: string; linksTagged: number };
                setTaggedContent(data.content);
                toast.success(`Tagged ${data.linksTagged} links!`);
            } else {
                toast.error(result.error || "Failed to tag links");
            }
        } catch (error) {
            toast.error("Failed to tag links");
        } finally {
            setIsTagging(false);
        }
    };

    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Copied to clipboard!");
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            toast.error("Failed to copy");
        }
    };

    const truncateUrl = (url: string, maxLength: number = 40) => {
        if (url.length <= maxLength) return url;
        return url.substring(0, maxLength) + "...";
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-blue-500/10 p-2">
                        <Link2 className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                        <CardTitle>UTM Link Manager</CardTitle>
                        <CardDescription>
                            Generate UTM-tagged URLs to track your social media traffic
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="generate" className="space-y-4">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="generate">Generate</TabsTrigger>
                        <TabsTrigger value="auto-tag">Auto-Tag</TabsTrigger>
                        <TabsTrigger value="analytics">Analytics</TabsTrigger>
                    </TabsList>

                    {/* Generate Tab */}
                    <TabsContent value="generate" className="space-y-4">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Destination URL</Label>
                                <Input
                                    placeholder="https://example.com/page"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Source</Label>
                                    <Select value={source} onValueChange={setSource}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="linkedin">LinkedIn</SelectItem>
                                            <SelectItem value="twitter">Twitter</SelectItem>
                                            <SelectItem value="facebook">Facebook</SelectItem>
                                            <SelectItem value="instagram">Instagram</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Medium</Label>
                                    <Select value={medium} onValueChange={setMedium}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="social">Social</SelectItem>
                                            <SelectItem value="organic">Organic</SelectItem>
                                            <SelectItem value="paid">Paid</SelectItem>
                                            <SelectItem value="email">Email</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Campaign Name (optional)</Label>
                                <Input
                                    placeholder="e.g., launch_2024, product_update"
                                    value={campaign}
                                    onChange={(e) => setCampaign(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Content ID (optional)</Label>
                                <Input
                                    placeholder="e.g., cta_button, hero_link"
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                />
                            </div>

                            <Button
                                onClick={handleGenerateUrl}
                                disabled={isGenerating || !url.trim()}
                                className="w-full gap-2"
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Link2 className="h-4 w-4" />
                                        Generate UTM URL
                                    </>
                                )}
                            </Button>

                            {generatedUrl && (
                                <div className="p-4 border rounded-lg space-y-3 bg-muted/50">
                                    <Label className="text-sm font-medium">Generated URL</Label>
                                    <div className="flex items-center gap-2">
                                        <code className="flex-1 text-xs p-2 bg-background rounded border overflow-x-auto">
                                            {generatedUrl}
                                        </code>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => copyToClipboard(generatedUrl)}
                                        >
                                            {copied ? (
                                                <Check className="h-4 w-4 text-green-500" />
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </TabsContent>

                    {/* Auto-Tag Tab */}
                    <TabsContent value="auto-tag" className="space-y-4">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Post Content</Label>
                                <Textarea
                                    placeholder="Paste your post content with links..."
                                    value={postContent}
                                    onChange={(e) => setPostContent(e.target.value)}
                                    className="min-h-[120px]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Platform</Label>
                                    <Select
                                        value={platform}
                                        onValueChange={(v: "twitter" | "linkedin") => setPlatform(v)}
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
                                <div className="space-y-2">
                                    <Label>Campaign (optional)</Label>
                                    <Input
                                        placeholder="Campaign name"
                                        value={campaign}
                                        onChange={(e) => setCampaign(e.target.value)}
                                    />
                                </div>
                            </div>

                            <Button
                                onClick={handleAutoTag}
                                disabled={isTagging || !postContent.trim()}
                                className="w-full gap-2"
                            >
                                {isTagging ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Tagging Links...
                                    </>
                                ) : (
                                    <>
                                        <Link2 className="h-4 w-4" />
                                        Auto-Tag All Links
                                    </>
                                )}
                            </Button>

                            {taggedContent && (
                                <div className="p-4 border rounded-lg space-y-3 bg-muted/50">
                                    <Label className="text-sm font-medium">Tagged Content</Label>
                                    <Textarea
                                        value={taggedContent}
                                        readOnly
                                        className="min-h-[120px] text-sm"
                                    />
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => copyToClipboard(taggedContent)}
                                        className="gap-2"
                                    >
                                        {copied ? (
                                            <Check className="h-4 w-4 text-green-500" />
                                        ) : (
                                            <Copy className="h-4 w-4" />
                                        )}
                                        Copy Content
                                    </Button>
                                </div>
                            )}
                        </div>
                    </TabsContent>

                    {/* Analytics Tab */}
                    <TabsContent value="analytics" className="space-y-4">
                        {isLoadingAnalytics ? (
                            <div className="flex items-center justify-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            </div>
                        ) : analytics ? (
                            <div className="space-y-6">
                                {/* Summary Stats */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="p-4 border rounded-lg text-center">
                                        <MousePointer className="h-5 w-5 mx-auto text-blue-500 mb-2" />
                                        <p className="text-2xl font-bold">{analytics.totalClicks}</p>
                                        <p className="text-xs text-muted-foreground">Total Clicks</p>
                                    </div>
                                    <div className="p-4 border rounded-lg text-center">
                                        <Users className="h-5 w-5 mx-auto text-green-500 mb-2" />
                                        <p className="text-2xl font-bold">{analytics.totalUniqueClicks}</p>
                                        <p className="text-xs text-muted-foreground">Unique Visitors</p>
                                    </div>
                                    <div className="p-4 border rounded-lg text-center">
                                        <TrendingUp className="h-5 w-5 mx-auto text-orange-500 mb-2" />
                                        <p className="text-2xl font-bold">{analytics.links.length}</p>
                                        <p className="text-xs text-muted-foreground">Tracked Links</p>
                                    </div>
                                </div>

                                {/* Top Links */}
                                {analytics.topLinks.length > 0 && (
                                    <div className="space-y-3">
                                        <Label className="text-sm font-medium">Top Performing Links</Label>
                                        <div className="space-y-2">
                                            {analytics.topLinks.slice(0, 5).map((link, index) => (
                                                <div
                                                    key={link._id}
                                                    className="flex items-center justify-between p-3 border rounded-lg"
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <span className="text-sm font-medium text-muted-foreground w-6">
                                                            #{index + 1}
                                                        </span>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-medium truncate">
                                                                {truncateUrl(link.originalUrl)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-bold">{link.clickCount}</span>
                                                        <span className="text-xs text-muted-foreground">clicks</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Recent Links */}
                                {analytics.links.length > 0 && (
                                    <div className="space-y-3">
                                        <Label className="text-sm font-medium">Recent Tracked Links</Label>
                                        <div className="space-y-2 max-h-[300px] overflow-y-auto">
                                            {analytics.links.slice(0, 10).map((link) => (
                                                <div
                                                    key={link._id}
                                                    className="p-3 border rounded-lg"
                                                >
                                                    <div className="flex items-center justify-between mb-2">
                                                        <a
                                                            href={link.originalUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                                                        >
                                                            {truncateUrl(link.originalUrl)}
                                                            <ExternalLink className="h-3 w-3" />
                                                        </a>
                                                        <span className="text-sm">
                                                            <span className="font-bold">{link.clickCount}</span>
                                                            <span className="text-muted-foreground"> / </span>
                                                            <span>{link.uniqueClicks} unique</span>
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                        <span className="px-2 py-0.5 bg-muted rounded">
                                                            {link.utmParams.source}
                                                        </span>
                                                        <span className="px-2 py-0.5 bg-muted rounded">
                                                            {link.utmParams.medium}
                                                        </span>
                                                        {link.utmParams.campaign && (
                                                            <span className="px-2 py-0.5 bg-muted rounded">
                                                                {link.utmParams.campaign}
                                                            </span>
                                                        )}
                                                        {link.lastClickedAt && (
                                                            <span className="ml-auto">
                                                                Last: {formatDate(link.lastClickedAt)}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {analytics.links.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <BarChart3 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                                        <p>No tracked links yet</p>
                                        <p className="text-sm">Generate UTM links to start tracking</p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-muted-foreground">
                                <BarChart3 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                                <p>Failed to load analytics</p>
                                <Button variant="outline" size="sm" onClick={loadAnalytics} className="mt-2">
                                    Retry
                                </Button>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
