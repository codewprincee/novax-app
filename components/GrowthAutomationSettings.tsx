"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    TrendingUp, MessageSquarePlus, Repeat2, Trash2, Settings2, Info, Zap
} from "lucide-react";
import { toast } from "sonner";

interface GrowthSettings {
    autoPlug: {
        enabled: boolean;
        likesThreshold: number;
        replyContent: string;
    };
    autoRetweet: {
        enabled: boolean;
        delayHours: number;
        autoUndo: boolean;
        undoAfterHours: number;
    };
    autoDelete: {
        enabled: boolean;
        likesThreshold: number;
        hoursToWait: number;
    };
}

const defaultSettings: GrowthSettings = {
    autoPlug: {
        enabled: false,
        likesThreshold: 50,
        replyContent: "If you found this helpful, check out my newsletter: [link]",
    },
    autoRetweet: {
        enabled: false,
        delayHours: 12,
        autoUndo: true,
        undoAfterHours: 6,
    },
    autoDelete: {
        enabled: false,
        likesThreshold: 5,
        hoursToWait: 24,
    },
};

export function GrowthAutomationSettings() {
    const [settings, setSettings] = useState<GrowthSettings>(defaultSettings);
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success("Growth settings saved");
        setSaving(false);
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-orange-500/10 p-2">
                        <TrendingUp className="h-5 w-5 text-orange-500" />
                    </div>
                    <div>
                        <CardTitle>Growth Automation</CardTitle>
                        <CardDescription>
                            Automate engagement tactics to grow your audience
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Pro Badge */}
                <div className="flex items-center gap-2 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg">
                    <Zap className="h-4 w-4 text-amber-600" />
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                        <span className="font-medium">Pro Feature</span> - These features will be available in the Pro plan
                    </p>
                </div>

                {/* Auto-Plug */}
                <div className="space-y-4 p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                                <MessageSquarePlus className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                            </div>
                            <div>
                                <h4 className="font-medium">Auto-Plug</h4>
                                <p className="text-sm text-muted-foreground">
                                    Auto-reply to your viral tweets with a link
                                </p>
                            </div>
                        </div>
                        <Switch
                            checked={settings.autoPlug.enabled}
                            onCheckedChange={(checked) =>
                                setSettings(prev => ({
                                    ...prev,
                                    autoPlug: { ...prev.autoPlug, enabled: checked }
                                }))
                            }
                        />
                    </div>

                    {settings.autoPlug.enabled && (
                        <div className="space-y-3 pl-11">
                            <div>
                                <Label className="text-sm">Trigger at (likes)</Label>
                                <Input
                                    type="number"
                                    value={settings.autoPlug.likesThreshold}
                                    onChange={(e) =>
                                        setSettings(prev => ({
                                            ...prev,
                                            autoPlug: { ...prev.autoPlug, likesThreshold: parseInt(e.target.value) || 0 }
                                        }))
                                    }
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label className="text-sm">Reply content</Label>
                                <Input
                                    value={settings.autoPlug.replyContent}
                                    onChange={(e) =>
                                        setSettings(prev => ({
                                            ...prev,
                                            autoPlug: { ...prev.autoPlug, replyContent: e.target.value }
                                        }))
                                    }
                                    className="mt-1"
                                    placeholder="Your plug message..."
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Auto-Retweet */}
                <div className="space-y-4 p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                                <Repeat2 className="h-4 w-4 text-orange-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Auto-Retweet</h4>
                                <p className="text-sm text-muted-foreground">
                                    Retweet your own posts to hit different timezones
                                </p>
                            </div>
                        </div>
                        <Switch
                            checked={settings.autoRetweet.enabled}
                            onCheckedChange={(checked) =>
                                setSettings(prev => ({
                                    ...prev,
                                    autoRetweet: { ...prev.autoRetweet, enabled: checked }
                                }))
                            }
                        />
                    </div>

                    {settings.autoRetweet.enabled && (
                        <div className="space-y-3 pl-11">
                            <div>
                                <Label className="text-sm">Delay (hours)</Label>
                                <Input
                                    type="number"
                                    value={settings.autoRetweet.delayHours}
                                    onChange={(e) =>
                                        setSettings(prev => ({
                                            ...prev,
                                            autoRetweet: { ...prev.autoRetweet, delayHours: parseInt(e.target.value) || 0 }
                                        }))
                                    }
                                    className="mt-1"
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label className="text-sm">Auto-undo retweet</Label>
                                    <p className="text-xs text-muted-foreground">Remove retweet after visibility</p>
                                </div>
                                <Switch
                                    checked={settings.autoRetweet.autoUndo}
                                    onCheckedChange={(checked) =>
                                        setSettings(prev => ({
                                            ...prev,
                                            autoRetweet: { ...prev.autoRetweet, autoUndo: checked }
                                        }))
                                    }
                                />
                            </div>
                            {settings.autoRetweet.autoUndo && (
                                <div>
                                    <Label className="text-sm">Undo after (hours)</Label>
                                    <Input
                                        type="number"
                                        value={settings.autoRetweet.undoAfterHours}
                                        onChange={(e) =>
                                            setSettings(prev => ({
                                                ...prev,
                                                autoRetweet: { ...prev.autoRetweet, undoAfterHours: parseInt(e.target.value) || 0 }
                                            }))
                                        }
                                        className="mt-1"
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Auto-Delete */}
                <div className="space-y-4 p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                                <Trash2 className="h-4 w-4 text-red-600" />
                            </div>
                            <div>
                                <h4 className="font-medium">Auto-Delete</h4>
                                <p className="text-sm text-muted-foreground">
                                    Delete underperforming posts automatically
                                </p>
                            </div>
                        </div>
                        <Switch
                            checked={settings.autoDelete.enabled}
                            onCheckedChange={(checked) =>
                                setSettings(prev => ({
                                    ...prev,
                                    autoDelete: { ...prev.autoDelete, enabled: checked }
                                }))
                            }
                        />
                    </div>

                    {settings.autoDelete.enabled && (
                        <div className="space-y-3 pl-11">
                            <div>
                                <Label className="text-sm">Delete if fewer than (likes)</Label>
                                <Input
                                    type="number"
                                    value={settings.autoDelete.likesThreshold}
                                    onChange={(e) =>
                                        setSettings(prev => ({
                                            ...prev,
                                            autoDelete: { ...prev.autoDelete, likesThreshold: parseInt(e.target.value) || 0 }
                                        }))
                                    }
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label className="text-sm">Wait before deleting (hours)</Label>
                                <Input
                                    type="number"
                                    value={settings.autoDelete.hoursToWait}
                                    onChange={(e) =>
                                        setSettings(prev => ({
                                            ...prev,
                                            autoDelete: { ...prev.autoDelete, hoursToWait: parseInt(e.target.value) || 0 }
                                        }))
                                    }
                                    className="mt-1"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Save Button */}
                <Button onClick={handleSave} disabled={saving} className="w-full">
                    {saving ? "Saving..." : "Save Growth Settings"}
                </Button>
            </CardContent>
        </Card>
    );
}
