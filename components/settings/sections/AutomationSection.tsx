"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    Bot,
    Clock,
    Calendar,
    Repeat,
    TrendingUp,
    Zap,
    Settings2,
    Plus,
    Trash2,
    Edit2,
    Play,
    Pause,
    Crown,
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

interface AutomationRule {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    type: "schedule" | "repost" | "engagement";
    config?: any;
}

const SAMPLE_RULES: AutomationRule[] = [
    {
        id: "1",
        name: "Best Time Posting",
        description: "Automatically schedule posts at optimal times",
        enabled: true,
        type: "schedule",
    },
    {
        id: "2",
        name: "Evergreen Reposting",
        description: "Repost top-performing content periodically",
        enabled: false,
        type: "repost",
    },
];

const TIME_SLOTS = [
    { id: "morning", label: "Morning", time: "9:00 AM" },
    { id: "midday", label: "Midday", time: "12:00 PM" },
    { id: "afternoon", label: "Afternoon", time: "3:00 PM" },
    { id: "evening", label: "Evening", time: "6:00 PM" },
];

export function AutomationSection() {
    const [rules, setRules] = useState<AutomationRule[]>(SAMPLE_RULES);
    const [smartScheduling, setSmartScheduling] = useState(true);
    const [autoQueue, setAutoQueue] = useState(false);
    const [selectedSlots, setSelectedSlots] = useState<string[]>(["morning", "afternoon"]);

    const toggleRule = (ruleId: string) => {
        setRules(prev =>
            prev.map(r =>
                r.id === ruleId ? { ...r, enabled: !r.enabled } : r
            )
        );
        toast.success("Automation rule updated");
    };

    const toggleSlot = (slotId: string) => {
        setSelectedSlots(prev =>
            prev.includes(slotId)
                ? prev.filter(s => s !== slotId)
                : [...prev, slotId]
        );
    };

    const getTypeIcon = (type: AutomationRule["type"]) => {
        switch (type) {
            case "schedule":
                return Clock;
            case "repost":
                return Repeat;
            case "engagement":
                return TrendingUp;
            default:
                return Settings2;
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Automation</h1>
                <p className="text-muted-foreground mt-1">
                    Set up automatic posting and content management
                </p>
            </div>

            {/* Pro Feature Banner */}
            <Card className="border-primary/30 bg-gradient-to-r from-primary/5 via-primary/10 to-transparent">
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                                <Crown className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Unlock Advanced Automation</h3>
                                <p className="text-sm text-muted-foreground">
                                    Upgrade to Pro for unlimited automation rules and AI-powered scheduling
                                </p>
                            </div>
                        </div>
                        <Button>
                            Upgrade to Pro
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Smart Scheduling */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Zap className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Smart Scheduling</h3>
                                <p className="text-sm text-muted-foreground">
                                    Let AI pick the best times to post
                                </p>
                            </div>
                        </div>
                        <Switch
                            checked={smartScheduling}
                            onCheckedChange={setSmartScheduling}
                        />
                    </div>

                    {smartScheduling && (
                        <div className="space-y-4 pt-4 border-t border-border/50">
                            <p className="text-sm text-muted-foreground">
                                Based on your audience analytics, we recommend posting at these times:
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {TIME_SLOTS.map((slot) => (
                                    <button
                                        key={slot.id}
                                        onClick={() => toggleSlot(slot.id)}
                                        className={cn(
                                            "p-3 rounded-xl border-2 text-center transition-all",
                                            selectedSlots.includes(slot.id)
                                                ? "border-primary bg-primary/5"
                                                : "border-border/50 hover:border-border"
                                        )}
                                    >
                                        <p className={cn(
                                            "font-medium text-sm",
                                            selectedSlots.includes(slot.id) && "text-primary"
                                        )}>
                                            {slot.label}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            {slot.time}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Auto Queue */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Calendar className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Auto Queue</h3>
                                <p className="text-sm text-muted-foreground">
                                    Automatically schedule posts to available slots
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-[10px]">Pro</Badge>
                            <Switch
                                checked={autoQueue}
                                onCheckedChange={setAutoQueue}
                                disabled
                            />
                        </div>
                    </div>

                    <div className="p-4 rounded-xl border border-dashed border-border bg-muted/20">
                        <p className="text-sm text-muted-foreground text-center">
                            Upgrade to Pro to automatically fill your posting queue with AI-generated content
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Automation Rules */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Bot className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Automation Rules</h3>
                                <p className="text-sm text-muted-foreground">
                                    Create custom automation workflows
                                </p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                            <Plus className="h-4 w-4" />
                            New Rule
                        </Button>
                    </div>

                    <div className="space-y-3">
                        {rules.map((rule) => {
                            const Icon = getTypeIcon(rule.type);
                            return (
                                <div
                                    key={rule.id}
                                    className={cn(
                                        "flex items-center justify-between p-4 rounded-xl border transition-colors",
                                        rule.enabled
                                            ? "border-border/50 bg-muted/20"
                                            : "border-border/30 bg-muted/10 opacity-60"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "h-10 w-10 rounded-lg flex items-center justify-center",
                                            rule.enabled ? "bg-primary/10" : "bg-muted/50"
                                        )}>
                                            <Icon className={cn(
                                                "h-5 w-5",
                                                rule.enabled ? "text-primary" : "text-muted-foreground"
                                            )} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="font-medium">{rule.name}</p>
                                                {rule.enabled && (
                                                    <Badge className="bg-green-500/10 text-green-600 border-green-500/20 text-[10px]">
                                                        Active
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                {rule.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => toggleRule(rule.id)}
                                        >
                                            {rule.enabled ? (
                                                <Pause className="h-4 w-4" />
                                            ) : (
                                                <Play className="h-4 w-4" />
                                            )}
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <Edit2 className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:text-red-700">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}

                        {rules.length === 0 && (
                            <div className="py-8 text-center">
                                <Bot className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                                <p className="text-sm text-muted-foreground">
                                    No automation rules yet
                                </p>
                                <Button variant="outline" size="sm" className="mt-3 gap-2">
                                    <Plus className="h-4 w-4" />
                                    Create your first rule
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Posting Frequency */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Repeat className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Posting Frequency</h3>
                            <p className="text-sm text-muted-foreground">
                                Set your target posting schedule
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label className="text-sm">Posts per day</Label>
                            <Select defaultValue="2">
                                <SelectTrigger className="h-11">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">1 post</SelectItem>
                                    <SelectItem value="2">2 posts</SelectItem>
                                    <SelectItem value="3">3 posts</SelectItem>
                                    <SelectItem value="4">4 posts</SelectItem>
                                    <SelectItem value="5">5 posts</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-sm">Minimum gap between posts</Label>
                            <Select defaultValue="4">
                                <SelectTrigger className="h-11">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="2">2 hours</SelectItem>
                                    <SelectItem value="4">4 hours</SelectItem>
                                    <SelectItem value="6">6 hours</SelectItem>
                                    <SelectItem value="8">8 hours</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
