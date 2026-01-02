"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command";
import {
    LayoutDashboard,
    PenSquare,
    Lightbulb,
    List,
    CalendarDays,
    BarChart3,
    Settings,
    Search,
    Sparkles,
    Twitter,
    Linkedin,
    Clock,
    LogOut,
    Moon,
    Sun,
    User,
} from "lucide-react";

const navigationItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", keywords: ["home", "overview"] },
    { icon: PenSquare, label: "Create Post", href: "/dashboard/create", keywords: ["new", "write", "compose"] },
    { icon: Clock, label: "Queue", href: "/dashboard/queue", keywords: ["posts", "scheduled", "pending"] },
    { icon: CalendarDays, label: "Calendar", href: "/dashboard/calendar", keywords: ["view", "month", "week", "planner"] },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics", keywords: ["stats", "metrics", "performance", "insights"] },
    { icon: Lightbulb, label: "Inspiration", href: "/dashboard/inspiration", keywords: ["ideas", "viral", "trending"] },
    { icon: Settings, label: "Settings", href: "/settings", keywords: ["preferences", "account", "profile"] },
];

const quickActions = [
    { icon: Sparkles, label: "Generate AI Post", action: "create-ai", keywords: ["ai", "generate", "write"] },
    { icon: PenSquare, label: "Write Manual Post", action: "create-manual", keywords: ["manual", "write", "compose"] },
    { icon: Twitter, label: "New Twitter Thread", action: "create-thread", keywords: ["thread", "twitter", "x"] },
    { icon: Clock, label: "View Queue", action: "view-queue", keywords: ["queue", "pending", "scheduled"] },
];

export function CommandPalette() {
    const [open, setOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const runCommand = useCallback((command: () => void) => {
        setOpen(false);
        command();
    }, []);

    const handleNavigation = (href: string) => {
        runCommand(() => router.push(href));
    };

    const handleAction = (action: string) => {
        runCommand(() => {
            switch (action) {
                case "create-ai":
                    router.push("/dashboard/create?mode=ai");
                    break;
                case "create-manual":
                    router.push("/dashboard/create?mode=manual");
                    break;
                case "create-thread":
                    router.push("/dashboard/create?mode=ai&thread=true");
                    break;
                case "view-queue":
                    router.push("/dashboard/queue");
                    break;
                default:
                    break;
            }
        });
    };

    const handleSignOut = async () => {
        runCommand(async () => {
            const response = await fetch("/api/auth/session", {
                method: "DELETE",
            });
            if (response.ok) {
                window.location.href = "/login";
            }
        });
    };

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>

                <CommandGroup heading="Quick Actions">
                    {quickActions.map((item) => (
                        <CommandItem
                            key={item.action}
                            onSelect={() => handleAction(item.action)}
                            className="gap-3"
                        >
                            <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center">
                                <item.icon className="h-4 w-4" />
                            </div>
                            <span>{item.label}</span>
                        </CommandItem>
                    ))}
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Navigation">
                    {navigationItems.map((item) => (
                        <CommandItem
                            key={item.href}
                            onSelect={() => handleNavigation(item.href)}
                            className="gap-3"
                        >
                            <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center">
                                <item.icon className="h-4 w-4" />
                            </div>
                            <span>{item.label}</span>
                        </CommandItem>
                    ))}
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Account">
                    <CommandItem onSelect={() => handleNavigation("/settings/profile")} className="gap-3">
                        <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center">
                            <User className="h-4 w-4" />
                        </div>
                        <span>Profile Settings</span>
                    </CommandItem>
                    <CommandItem onSelect={handleSignOut} className="gap-3">
                        <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center">
                            <LogOut className="h-4 w-4" />
                        </div>
                        <span>Sign Out</span>
                    </CommandItem>
                </CommandGroup>
            </CommandList>
        </CommandDialog>
    );
}
