"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
    Sun,
    Moon,
    Monitor,
    Globe,
    Clock,
    Check,
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const THEMES = [
    { id: "light", label: "Light", icon: Sun, description: "Clean and bright" },
    { id: "dark", label: "Dark", icon: Moon, description: "Easy on the eyes" },
    { id: "system", label: "System", icon: Monitor, description: "Match device settings" },
];

const LANGUAGES = [
    { id: "en", label: "English" },
    { id: "es", label: "Español" },
    { id: "fr", label: "Français" },
    { id: "de", label: "Deutsch" },
];

const TIMEZONES = [
    { id: "America/New_York", label: "Eastern Time (ET)" },
    { id: "America/Chicago", label: "Central Time (CT)" },
    { id: "America/Denver", label: "Mountain Time (MT)" },
    { id: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { id: "Europe/London", label: "London (GMT)" },
    { id: "Europe/Paris", label: "Paris (CET)" },
    { id: "Asia/Tokyo", label: "Tokyo (JST)" },
    { id: "Asia/Kolkata", label: "India (IST)" },
    { id: "Australia/Sydney", label: "Sydney (AEST)" },
];

export function PreferencesSection() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [language, setLanguage] = useState("en");
    const [timezone, setTimezone] = useState("America/New_York");

    useEffect(() => {
        setMounted(true);
        // Get user's timezone
        const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (TIMEZONES.find(tz => tz.id === userTz)) {
            setTimezone(userTz);
        }
    }, []);

    if (!mounted) return null;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Preferences</h1>
                <p className="text-muted-foreground mt-1">
                    Customize your NovaX experience
                </p>
            </div>

            {/* Theme Selection */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Sun className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Appearance</h3>
                            <p className="text-sm text-muted-foreground">Choose how NovaX looks to you</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        {THEMES.map((t) => {
                            const Icon = t.icon;
                            const isSelected = theme === t.id;

                            return (
                                <button
                                    key={t.id}
                                    onClick={() => setTheme(t.id)}
                                    className={cn(
                                        "relative flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all",
                                        isSelected
                                            ? "border-primary bg-primary/5"
                                            : "border-border/50 hover:border-border hover:bg-muted/30"
                                    )}
                                >
                                    {isSelected && (
                                        <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                                            <Check className="h-3 w-3 text-white" />
                                        </div>
                                    )}
                                    <div className={cn(
                                        "h-12 w-12 rounded-xl flex items-center justify-center transition-colors",
                                        isSelected ? "bg-primary/10" : "bg-muted/50"
                                    )}>
                                        <Icon className={cn(
                                            "h-6 w-6",
                                            isSelected ? "text-primary" : "text-muted-foreground"
                                        )} />
                                    </div>
                                    <div className="text-center">
                                        <p className={cn(
                                            "font-medium text-sm",
                                            isSelected && "text-primary"
                                        )}>
                                            {t.label}
                                        </p>
                                        <p className="text-[10px] text-muted-foreground mt-0.5">
                                            {t.description}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Language & Region */}
            <Card className="border-border/50">
                <CardContent className="pt-6 space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Globe className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Language & Region</h3>
                            <p className="text-sm text-muted-foreground">Set your preferred language and timezone</p>
                        </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Language</Label>
                            <Select value={language} onValueChange={setLanguage}>
                                <SelectTrigger className="h-11">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {LANGUAGES.map((lang) => (
                                        <SelectItem key={lang.id} value={lang.id}>
                                            {lang.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Timezone</Label>
                            <Select value={timezone} onValueChange={setTimezone}>
                                <SelectTrigger className="h-11">
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-muted-foreground" />
                                        <SelectValue />
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    {TIMEZONES.map((tz) => (
                                        <SelectItem key={tz.id} value={tz.id}>
                                            {tz.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <p className="text-xs text-muted-foreground">
                        Timezone is used for scheduling posts and displaying analytics
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
