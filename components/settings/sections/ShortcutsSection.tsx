"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Keyboard,
    Command,
    FileText,
    Calendar,
    BarChart3,
    Settings,
    Search,
    Plus,
    Send,
    Save,
    Eye,
    Undo,
    Redo,
    Bold,
    Italic,
    Link,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Shortcut {
    keys: string[];
    description: string;
    icon?: any;
}

interface ShortcutGroup {
    title: string;
    icon: any;
    shortcuts: Shortcut[];
}

const SHORTCUT_GROUPS: ShortcutGroup[] = [
    {
        title: "Navigation",
        icon: Command,
        shortcuts: [
            { keys: ["⌘", "K"], description: "Open command palette", icon: Search },
            { keys: ["⌘", "1"], description: "Go to Dashboard" },
            { keys: ["⌘", "2"], description: "Go to Create" },
            { keys: ["⌘", "3"], description: "Go to Calendar" },
            { keys: ["⌘", "4"], description: "Go to Analytics" },
            { keys: ["⌘", ","], description: "Open Settings", icon: Settings },
        ],
    },
    {
        title: "Post Creation",
        icon: FileText,
        shortcuts: [
            { keys: ["⌘", "N"], description: "New post", icon: Plus },
            { keys: ["⌘", "Enter"], description: "Schedule post", icon: Send },
            { keys: ["⌘", "S"], description: "Save draft", icon: Save },
            { keys: ["⌘", "P"], description: "Toggle preview", icon: Eye },
            { keys: ["⌘", "Z"], description: "Undo", icon: Undo },
            { keys: ["⌘", "Shift", "Z"], description: "Redo", icon: Redo },
        ],
    },
    {
        title: "Text Formatting",
        icon: Bold,
        shortcuts: [
            { keys: ["⌘", "B"], description: "Bold text", icon: Bold },
            { keys: ["⌘", "I"], description: "Italic text", icon: Italic },
            { keys: ["⌘", "K"], description: "Add link", icon: Link },
            { keys: ["⌘", "Shift", "7"], description: "Numbered list" },
            { keys: ["⌘", "Shift", "8"], description: "Bullet list" },
        ],
    },
    {
        title: "Calendar",
        icon: Calendar,
        shortcuts: [
            { keys: ["←"], description: "Previous week" },
            { keys: ["→"], description: "Next week" },
            { keys: ["T"], description: "Go to today" },
            { keys: ["M"], description: "Month view" },
            { keys: ["W"], description: "Week view" },
        ],
    },
    {
        title: "General",
        icon: Keyboard,
        shortcuts: [
            { keys: ["?"], description: "Show keyboard shortcuts" },
            { keys: ["Esc"], description: "Close modal / Cancel" },
            { keys: ["⌘", "/"], description: "Toggle AI assistant" },
            { keys: ["⌘", "Shift", "D"], description: "Toggle dark mode" },
        ],
    },
];

function KeyboardKey({ children }: { children: React.ReactNode }) {
    return (
        <kbd className="inline-flex items-center justify-center h-6 min-w-[24px] px-1.5 rounded-md bg-muted border border-border text-xs font-mono font-medium text-muted-foreground">
            {children}
        </kbd>
    );
}

export function ShortcutsSection() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Keyboard Shortcuts</h1>
                <p className="text-muted-foreground mt-1">
                    Speed up your workflow with keyboard shortcuts
                </p>
            </div>

            {/* Quick Reference */}
            <Card className="border-border/50 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-primary via-blue-500 to-purple-500" />
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                                <Keyboard className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Quick Reference</h3>
                                <p className="text-sm text-muted-foreground">
                                    Press <KeyboardKey>?</KeyboardKey> anywhere to see shortcuts
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Badge variant="secondary">
                                <Command className="h-3 w-3 mr-1" />
                                Mac
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                                Use Ctrl on Windows
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Shortcut Groups */}
            <div className="grid gap-6">
                {SHORTCUT_GROUPS.map((group) => {
                    const GroupIcon = group.icon;
                    return (
                        <Card key={group.title} className="border-border/50">
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                        <GroupIcon className="h-5 w-5 text-primary" />
                                    </div>
                                    <h3 className="font-semibold">{group.title}</h3>
                                </div>

                                <div className="space-y-2">
                                    {group.shortcuts.map((shortcut, index) => {
                                        const ShortcutIcon = shortcut.icon;
                                        return (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    {ShortcutIcon && (
                                                        <ShortcutIcon className="h-4 w-4 text-muted-foreground" />
                                                    )}
                                                    <span className="text-sm">{shortcut.description}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    {shortcut.keys.map((key, keyIndex) => (
                                                        <span key={keyIndex} className="flex items-center gap-1">
                                                            <KeyboardKey>{key}</KeyboardKey>
                                                            {keyIndex < shortcut.keys.length - 1 && (
                                                                <span className="text-xs text-muted-foreground">+</span>
                                                            )}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Tips */}
            <Card className="border-border/50 bg-muted/20">
                <CardContent className="pt-6">
                    <div className="flex gap-3">
                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                            <Command className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">Pro Tip</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                The command palette (<KeyboardKey>⌘</KeyboardKey> <KeyboardKey>K</KeyboardKey>)
                                is the fastest way to navigate. Just start typing what you want to do!
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
