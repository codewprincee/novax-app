"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Calendar, Clock, Loader2, Check, Plus, X, Info } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface PostingSlot {
    id: string;
    day: string;
    time: string;
    enabled: boolean;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DEFAULT_TIMES = ["09:00", "12:00", "18:00"];

export function AutoPostSettings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [slots, setSlots] = useState<PostingSlot[]>([]);
    const [reminderEnabled, setReminderEnabled] = useState(true);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const response = await fetch("/api/autopost/settings");
            if (response.ok) {
                const data = await response.json();
                if (data.settings?.postingSlots) {
                    setSlots(data.settings.postingSlots);
                    setReminderEnabled(data.settings.reminderEnabled ?? true);
                } else {
                    initializeDefaultSlots();
                }
            } else {
                initializeDefaultSlots();
            }
        } catch (error) {
            console.error("Error fetching settings:", error);
            initializeDefaultSlots();
        } finally {
            setLoading(false);
        }
    };

    const initializeDefaultSlots = () => {
        const defaultSlots: PostingSlot[] = DAYS.slice(0, 5).map((day) => ({
            id: `${day}-09:00`,
            day,
            time: "09:00",
            enabled: true,
        }));
        setSlots(defaultSlots);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const response = await fetch("/api/autopost/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    postingSlots: slots,
                    reminderEnabled,
                    enabled: slots.some(s => s.enabled),
                    postsPerDay: Math.ceil(slots.filter(s => s.enabled).length / 7),
                }),
            });

            if (response.ok) {
                toast.success("Posting schedule saved!");
            } else {
                throw new Error("Failed to save");
            }
        } catch (error) {
            toast.error("Failed to save schedule");
        } finally {
            setSaving(false);
        }
    };

    const addSlot = (day: string) => {
        const existingTimes = slots.filter(s => s.day === day).map(s => s.time);
        const availableTime = DEFAULT_TIMES.find(t => !existingTimes.includes(t)) || "10:00";

        const newSlot: PostingSlot = {
            id: `${day}-${availableTime}-${Date.now()}`,
            day,
            time: availableTime,
            enabled: true,
        };
        setSlots([...slots, newSlot]);
    };

    const removeSlot = (id: string) => {
        setSlots(slots.filter(s => s.id !== id));
    };

    const updateSlotTime = (id: string, time: string) => {
        setSlots(slots.map(s => s.id === id ? { ...s, time } : s));
    };

    const toggleSlot = (id: string) => {
        setSlots(slots.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
    };

    const getSlotsByDay = (day: string) => {
        return slots.filter(s => s.day === day).sort((a, b) => a.time.localeCompare(b.time));
    };

    const activeSlotCount = slots.filter(s => s.enabled).length;

    if (loading) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-12">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-primary/10 p-2">
                        <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <CardTitle>Posting Schedule</CardTitle>
                        <CardDescription>
                            Set your preferred times to post each week
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Summary */}
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-medium">{activeSlotCount} posting slots active</p>
                            <p className="text-sm text-muted-foreground">
                                {activeSlotCount === 0
                                    ? "Add slots to set your posting schedule"
                                    : `Posts will be suggested at these times`
                                }
                            </p>
                        </div>
                    </div>
                </div>

                {/* Weekly Schedule */}
                <div className="space-y-3">
                    <Label className="text-sm font-medium">Weekly Schedule</Label>

                    <div className="space-y-2">
                        {DAYS.map((day) => {
                            const daySlots = getSlotsByDay(day);
                            return (
                                <div
                                    key={day}
                                    className="flex items-start gap-3 p-3 border rounded-lg"
                                >
                                    <div className="w-20 flex-shrink-0">
                                        <p className="font-medium text-sm">{day.slice(0, 3)}</p>
                                    </div>

                                    <div className="flex-1 flex flex-wrap gap-2">
                                        {daySlots.length === 0 ? (
                                            <span className="text-sm text-muted-foreground">No slots</span>
                                        ) : (
                                            daySlots.map((slot) => (
                                                <div
                                                    key={slot.id}
                                                    className={cn(
                                                        "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm transition-colors",
                                                        slot.enabled
                                                            ? "bg-primary/10 text-primary"
                                                            : "bg-muted text-muted-foreground"
                                                    )}
                                                >
                                                    <input
                                                        type="time"
                                                        value={slot.time}
                                                        onChange={(e) => updateSlotTime(slot.id, e.target.value)}
                                                        className="bg-transparent border-none p-0 text-sm w-[70px] focus:outline-none"
                                                    />
                                                    <button
                                                        onClick={() => toggleSlot(slot.id)}
                                                        className={cn(
                                                            "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors",
                                                            slot.enabled
                                                                ? "border-primary bg-primary"
                                                                : "border-muted-foreground"
                                                        )}
                                                    >
                                                        {slot.enabled && (
                                                            <Check className="h-2.5 w-2.5 text-primary-foreground" />
                                                        )}
                                                    </button>
                                                    <button
                                                        onClick={() => removeSlot(slot.id)}
                                                        className="text-muted-foreground hover:text-destructive transition-colors"
                                                    >
                                                        <X className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>
                                            ))
                                        )}
                                    </div>

                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => addSlot(day)}
                                        className="h-8 w-8 p-0"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Reminders Toggle */}
                <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                        <Info className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-medium text-sm">Posting Reminders</p>
                            <p className="text-xs text-muted-foreground">
                                Get notified when it's time to create a post
                            </p>
                        </div>
                    </div>
                    <Switch
                        checked={reminderEnabled}
                        onCheckedChange={setReminderEnabled}
                    />
                </div>

                {/* Info Box */}
                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800 dark:text-blue-200">
                        <p className="font-medium">How it works</p>
                        <p className="text-blue-700 dark:text-blue-300 mt-1">
                            Set your preferred posting times. When you schedule a post, we'll suggest
                            the next available slot from your schedule for optimal consistency.
                        </p>
                    </div>
                </div>

                {/* Save Button */}
                <Button onClick={handleSave} disabled={saving} className="w-full">
                    {saving ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Check className="mr-2 h-4 w-4" />
                            Save Schedule
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    );
}
