"use client";

import { useState } from "react";
import {
    Settings, Plus, Trash2, Clock, Twitter, Linkedin,
    GripVertical, Play, Pause, MoreVertical
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { api } from "@/lib/api";

interface QueueSettings {
    enabled: boolean;
    timezone: string;
    slots: {
        id: string;
        dayOfWeek: number;
        time: string;
        platforms: string[];
        enabled: boolean;
    }[];
}

interface QueuedPost {
    id: string;
    content: {
        twitter?: string;
        linkedin?: string;
    };
    platforms: string[];
}

interface QueueClientProps {
    initialSettings: QueueSettings | null;
    initialPosts: QueuedPost[];
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TIMES = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, "0");
    return `${hour}:00`;
});

export function QueueClient({ initialSettings, initialPosts }: QueueClientProps) {
    const [settings, setSettings] = useState<QueueSettings>(
        initialSettings || {
            enabled: false,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            slots: [],
        }
    );
    const [posts, setPosts] = useState<QueuedPost[]>(initialPosts);
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [showSlotDialog, setShowSlotDialog] = useState(false);
    const [loading, setLoading] = useState(false);

    // Add post form
    const [newPost, setNewPost] = useState({
        twitter: "",
        linkedin: "",
        platforms: ["twitter", "linkedin"] as string[],
    });

    // New slot form
    const [newSlot, setNewSlot] = useState({
        dayOfWeek: 1,
        time: "09:00",
        platforms: ["twitter", "linkedin"] as string[],
    });

    const toggleQueue = async () => {
        setLoading(true);
        try {
            const newEnabled = !settings.enabled;
            const result = await api.updateQueueSettings({ isEnabled: newEnabled });
            if (result.success) {
                setSettings({ ...settings, enabled: newEnabled });
                toast.success(newEnabled ? "Queue enabled" : "Queue paused");
            } else {
                toast.error(result.error || "Failed to update queue");
            }
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const addSlot = async () => {
        const slot = {
            id: `${newSlot.dayOfWeek}-${newSlot.time}`,
            ...newSlot,
            enabled: true,
        };

        const newSlots = [...settings.slots, slot];

        try {
            const result = await api.updateQueueSettings({ preferredTimes: newSlots.map(s => `${s.dayOfWeek}:${s.time}`) });
            if (result.success) {
                setSettings({ ...settings, slots: newSlots });
                setShowSlotDialog(false);
                toast.success("Time slot added");
            } else {
                toast.error(result.error || "Failed to add slot");
            }
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const removeSlot = async (slotId: string) => {
        const newSlots = settings.slots.filter((s) => s.id !== slotId);

        try {
            const result = await api.updateQueueSettings({ preferredTimes: newSlots.map(s => `${s.dayOfWeek}:${s.time}`) });
            if (result.success) {
                setSettings({ ...settings, slots: newSlots });
                toast.success("Time slot removed");
            } else {
                toast.error(result.error || "Failed to remove slot");
            }
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const handleAddPost = async () => {
        if (!newPost.twitter && !newPost.linkedin) {
            toast.error("Add content for at least one platform");
            return;
        }

        setLoading(true);
        try {
            const platforms = newPost.platforms.filter((p) =>
                p === "twitter" ? newPost.twitter : newPost.linkedin
            );
            const content = newPost.twitter || newPost.linkedin || "";

            const result = await api.createPost({
                content,
                platforms,
                scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Default to next day
            });

            if (result.success) {
                window.location.reload();
                toast.success("Added to queue");
            } else {
                toast.error(result.error || "Failed to add post");
            }
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRemovePost = async (postId: string) => {
        try {
            const result = await api.deletePost(postId);
            if (result.success) {
                setPosts(posts.filter((p) => p.id !== postId));
                toast.success("Removed from queue");
            } else {
                toast.error(result.error || "Failed to remove post");
            }
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    // Group slots by day
    const slotsByDay = DAYS.map((day, index) => ({
        day,
        slots: (settings.slots || []).filter((s) => s.dayOfWeek === index).sort((a, b) => a.time.localeCompare(b.time)),
    }));

    return (
        <div className="space-y-6">
            {/* Queue Control */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-lg">Auto-Post Queue</CardTitle>
                            <CardDescription>
                                Posts in the queue will be published at your scheduled time slots
                            </CardDescription>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button
                                variant={settings.enabled ? "default" : "outline"}
                                onClick={toggleQueue}
                                disabled={loading}
                            >
                                {settings.enabled ? (
                                    <>
                                        <Pause className="h-4 w-4 mr-2" />
                                        Pause Queue
                                    </>
                                ) : (
                                    <>
                                        <Play className="h-4 w-4 mr-2" />
                                        Enable Queue
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${settings.enabled ? "bg-accent animate-pulse" : "bg-muted-foreground"}`} />
                            <span className={settings.enabled ? "text-accent font-medium" : ""}>{settings.enabled ? "Active" : "Paused"}</span>
                        </div>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-muted-foreground">{posts.length} posts in queue</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-muted-foreground">{settings?.slots?.length || 0} time slots</span>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Time Slots */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-primary" />
                                    Posting Schedule
                                </CardTitle>
                                <CardDescription>When posts from the queue will be published</CardDescription>
                            </div>
                            <Button size="sm" onClick={() => setShowSlotDialog(true)}>
                                <Plus className="h-4 w-4 mr-1" />
                                Add Slot
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {settings?.slots?.length === 0 ? (
                            <div className="text-center py-8">
                                <p className="text-muted-foreground text-sm">No time slots configured</p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-2"
                                    onClick={() => setShowSlotDialog(true)}
                                >
                                    Add Your First Slot
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {slotsByDay
                                    .filter((d) => d.slots.length > 0)
                                    .map(({ day, slots }) => (
                                        <div key={day} className="space-y-2">
                                            <p className="text-sm font-medium">{day}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {slots.map((slot) => (
                                                    <div
                                                        key={slot.id}
                                                        className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg text-sm group"
                                                    >
                                                        <span>{slot.time}</span>
                                                        <div className="flex gap-0.5">
                                                            {slot.platforms.includes("twitter") && (
                                                                <Twitter className="h-3 w-3 text-slate-600 dark:text-slate-400" />
                                                            )}
                                                            {slot.platforms.includes("linkedin") && (
                                                                <Linkedin className="h-3 w-3 text-slate-700 dark:text-slate-300" />
                                                            )}
                                                        </div>
                                                        <button
                                                            onClick={() => removeSlot(slot.id)}
                                                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <Trash2 className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Queue Posts */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-lg">Queue ({posts.length})</CardTitle>
                                <CardDescription>Posts waiting to be published</CardDescription>
                            </div>
                            <Button size="sm" onClick={() => setShowAddDialog(true)}>
                                <Plus className="h-4 w-4 mr-1" />
                                Add Post
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {posts.length === 0 ? (
                            <div className="text-center py-8">
                                <p className="text-muted-foreground text-sm">Queue is empty</p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-2"
                                    onClick={() => setShowAddDialog(true)}
                                >
                                    Add Your First Post
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {posts.map((post, index) => (
                                    <div
                                        key={post.id || `post-${index}`}
                                        className="flex items-start gap-3 p-3 border border-border/30 rounded-lg group"
                                    >
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <GripVertical className="h-4 w-4 cursor-grab" />
                                            <span className="text-sm font-medium w-6">{index + 1}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex gap-1 mb-1">
                                                {post.platforms.includes("twitter") && (
                                                    <Badge variant="secondary" className="text-xs">
                                                        <Twitter className="h-3 w-3" />
                                                    </Badge>
                                                )}
                                                {post.platforms.includes("linkedin") && (
                                                    <Badge variant="secondary" className="text-xs">
                                                        <Linkedin className="h-3 w-3" />
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-sm line-clamp-2">
                                                {post.content.twitter || post.content.linkedin}
                                            </p>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 opacity-0 group-hover:opacity-100"
                                                >
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem
                                                    onClick={() => handleRemovePost(post.id)}
                                                    className="text-destructive"
                                                >
                                                    <Trash2 className="h-4 w-4 mr-2" />
                                                    Remove
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Add Post Sheet */}
            <Sheet open={showAddDialog} onOpenChange={setShowAddDialog}>
                <SheetContent side="right" className="w-full sm:max-w-lg flex flex-col">
                    <SheetHeader className="border-b border-border/50 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Plus className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <SheetTitle>Add to Queue</SheetTitle>
                                <SheetDescription>
                                    This post will be published at the next available time slot
                                </SheetDescription>
                            </div>
                        </div>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto py-6 space-y-6">
                        <div className="space-y-3">
                            <Label className="flex items-center gap-2 text-sm font-medium">
                                <div className="h-6 w-6 rounded-md bg-primary/10 flex items-center justify-center">
                                    <Twitter className="h-3.5 w-3.5 text-primary" />
                                </div>
                                Twitter
                            </Label>
                            <Textarea
                                placeholder="Write your Twitter post..."
                                value={newPost.twitter}
                                onChange={(e) => setNewPost({ ...newPost, twitter: e.target.value })}
                                className="min-h-[100px] resize-none focus:ring-2 focus:ring-primary/20"
                            />
                            <p className="text-xs text-muted-foreground">{newPost.twitter.length}/280 characters</p>
                        </div>
                        <div className="space-y-3">
                            <Label className="flex items-center gap-2 text-sm font-medium">
                                <div className="h-6 w-6 rounded-md bg-accent/10 flex items-center justify-center">
                                    <Linkedin className="h-3.5 w-3.5 text-accent" />
                                </div>
                                LinkedIn
                            </Label>
                            <Textarea
                                placeholder="Write your LinkedIn post..."
                                value={newPost.linkedin}
                                onChange={(e) => setNewPost({ ...newPost, linkedin: e.target.value })}
                                className="min-h-[120px] resize-none focus:ring-2 focus:ring-accent/20"
                            />
                        </div>
                    </div>

                    <SheetFooter className="border-t border-border/50 pt-4 gap-3">
                        <Button variant="outline" onClick={() => setShowAddDialog(false)} className="flex-1 sm:flex-none">
                            Cancel
                        </Button>
                        <Button onClick={handleAddPost} disabled={loading} className="flex-1 sm:flex-none bg-primary text-primary-foreground hover:bg-primary/90">
                            <Plus className="h-4 w-4 mr-2" />
                            Add to Queue
                        </Button>
                    </SheetFooter>
                </SheetContent>
            </Sheet>

            {/* Add Slot Sheet */}
            <Sheet open={showSlotDialog} onOpenChange={setShowSlotDialog}>
                <SheetContent side="right" className="w-full sm:max-w-lg flex flex-col">
                    <SheetHeader className="border-b border-border/50 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center">
                                <Clock className="h-5 w-5 text-accent" />
                            </div>
                            <div>
                                <SheetTitle>Add Time Slot</SheetTitle>
                                <SheetDescription>
                                    Posts will be published at this time
                                </SheetDescription>
                            </div>
                        </div>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto py-6 space-y-6">
                        {/* Day & Time Selection */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-sm font-medium">Day of Week</Label>
                                <Select
                                    value={newSlot.dayOfWeek.toString()}
                                    onValueChange={(v) => setNewSlot({ ...newSlot, dayOfWeek: parseInt(v) })}
                                >
                                    <SelectTrigger className="h-11">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {DAYS.map((day, i) => (
                                            <SelectItem key={i} value={i.toString()}>
                                                {day}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-sm font-medium">Time</Label>
                                <Select
                                    value={newSlot.time}
                                    onValueChange={(v) => setNewSlot({ ...newSlot, time: v })}
                                >
                                    <SelectTrigger className="h-11">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-[200px]">
                                        {TIMES.map((time) => (
                                            <SelectItem key={time} value={time}>
                                                {time}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Platform Selection */}
                        <div className="space-y-3">
                            <Label className="text-sm font-medium">Platforms</Label>
                            <div className="grid grid-cols-2 gap-3">
                                <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                    newSlot.platforms.includes("twitter")
                                        ? "border-primary bg-primary/5"
                                        : "border-border/50 hover:border-border"
                                }`}>
                                    <Switch
                                        checked={newSlot.platforms.includes("twitter")}
                                        onCheckedChange={(c) =>
                                            setNewSlot({
                                                ...newSlot,
                                                platforms: c
                                                    ? [...newSlot.platforms, "twitter"]
                                                    : newSlot.platforms.filter((p) => p !== "twitter"),
                                            })
                                        }
                                    />
                                    <div className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <Twitter className="h-4 w-4 text-primary" />
                                        </div>
                                        <span className="font-medium">Twitter</span>
                                    </div>
                                </label>
                                <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                    newSlot.platforms.includes("linkedin")
                                        ? "border-accent bg-accent/5"
                                        : "border-border/50 hover:border-border"
                                }`}>
                                    <Switch
                                        checked={newSlot.platforms.includes("linkedin")}
                                        onCheckedChange={(c) =>
                                            setNewSlot({
                                                ...newSlot,
                                                platforms: c
                                                    ? [...newSlot.platforms, "linkedin"]
                                                    : newSlot.platforms.filter((p) => p !== "linkedin"),
                                            })
                                        }
                                    />
                                    <div className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center">
                                            <Linkedin className="h-4 w-4 text-accent" />
                                        </div>
                                        <span className="font-medium">LinkedIn</span>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Preview */}
                        <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
                            <p className="text-sm text-muted-foreground mb-2">Preview</p>
                            <p className="font-medium">
                                Every <span className="text-primary">{DAYS[newSlot.dayOfWeek]}</span> at{" "}
                                <span className="text-accent">{newSlot.time}</span>
                            </p>
                            <div className="flex gap-2 mt-2">
                                {newSlot.platforms.includes("twitter") && (
                                    <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                                        <Twitter className="h-3 w-3 mr-1" /> Twitter
                                    </Badge>
                                )}
                                {newSlot.platforms.includes("linkedin") && (
                                    <Badge variant="secondary" className="bg-accent/10 text-accent border-0">
                                        <Linkedin className="h-3 w-3 mr-1" /> LinkedIn
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>

                    <SheetFooter className="border-t border-border/50 pt-4 gap-3">
                        <Button variant="outline" onClick={() => setShowSlotDialog(false)} className="flex-1 sm:flex-none">
                            Cancel
                        </Button>
                        <Button
                            onClick={addSlot}
                            disabled={newSlot.platforms.length === 0}
                            className="flex-1 sm:flex-none bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Slot
                        </Button>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </div>
    );
}
