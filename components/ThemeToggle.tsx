"use client";

import * as React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Button variant="ghost" size="icon" className="h-9 w-9">
                <Sun className="h-4 w-4" />
            </Button>
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    {theme === "dark" ? (
                        <Moon className="h-4 w-4" />
                    ) : theme === "light" ? (
                        <Sun className="h-4 w-4" />
                    ) : (
                        <Monitor className="h-4 w-4" />
                    )}
                    <span className="sr-only">Toggle theme</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                    <Sun className="h-4 w-4 mr-2" />
                    Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                    <Moon className="h-4 w-4 mr-2" />
                    Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                    <Monitor className="h-4 w-4 mr-2" />
                    System
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

// Card-style theme selector for settings
export function ThemeSelector() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="h-24 animate-pulse bg-muted rounded-lg" />;
    }

    const themes = [
        { value: "light", label: "Light", icon: Sun, description: "Clean light theme" },
        { value: "dark", label: "Dark", icon: Moon, description: "Easy on the eyes" },
        { value: "system", label: "System", icon: Monitor, description: "Follow device settings" },
    ];

    return (
        <div className="grid grid-cols-3 gap-3">
            {themes.map((t) => (
                <button
                    key={t.value}
                    onClick={() => setTheme(t.value)}
                    className={cn(
                        "flex flex-col items-center p-4 rounded-lg border-2 transition-all",
                        theme === t.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50 hover:bg-muted/50"
                    )}
                >
                    <div
                        className={cn(
                            "h-10 w-10 rounded-lg flex items-center justify-center mb-2",
                            theme === t.value
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                        )}
                    >
                        <t.icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-sm">{t.label}</span>
                    <span className="text-xs text-muted-foreground">{t.description}</span>
                </button>
            ))}
        </div>
    );
}
