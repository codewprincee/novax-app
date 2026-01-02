"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    ArrowLeft,
    Search,
    User,
    Palette,
    Link2,
    Sparkles,
    Bot,
    AlertTriangle,
    X,
    Menu,
    Settings,
    CreditCard,
    Bell,
    Shield,
    Keyboard,
    Feather,
    ChevronRight,
} from "lucide-react";
import Link from "next/link";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";

interface NavItem {
    id: string;
    label: string;
    icon: any;
    description?: string;
}

interface NavSection {
    title: string;
    items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
    {
        title: "Account",
        items: [
            { id: "profile", label: "Profile", icon: User, description: "Personal information" },
            { id: "preferences", label: "Preferences", icon: Palette, description: "Theme & language" },
            { id: "notifications", label: "Notifications", icon: Bell, description: "Email & push" },
            { id: "billing", label: "Billing", icon: CreditCard, description: "Plans & usage" },
        ],
    },
    {
        title: "Integrations",
        items: [
            { id: "connections", label: "Connections", icon: Link2, description: "Social accounts" },
            { id: "ai", label: "AI Assistant", icon: Sparkles, description: "Voice & models" },
            { id: "automation", label: "Automation", icon: Bot, description: "Auto-posting" },
        ],
    },
    {
        title: "More",
        items: [
            { id: "security", label: "Security", icon: Shield, description: "Sessions & 2FA" },
            { id: "shortcuts", label: "Shortcuts", icon: Keyboard, description: "Keyboard" },
            { id: "danger", label: "Danger Zone", icon: AlertTriangle, description: "Delete account" },
        ],
    },
];

interface SettingsLayoutProps {
    children: React.ReactNode;
    activeSection: string;
    user: {
        name?: string | null;
        email?: string | null;
        image?: string | null;
    };
}

export function SettingsLayout({ children, activeSection, user }: SettingsLayoutProps) {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                document.getElementById("settings-search")?.focus();
            }
            if (e.key === "Escape" && !searchQuery) {
                router.push("/dashboard");
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [router, searchQuery]);

    const filteredSections = searchQuery
        ? NAV_SECTIONS.map(section => ({
            ...section,
            items: section.items.filter(
                item =>
                    item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.description?.toLowerCase().includes(searchQuery.toLowerCase())
            ),
        })).filter(section => section.items.length > 0)
        : NAV_SECTIONS;

    const NavContent = () => (
        <div className="flex flex-col h-full">
            {/* Search */}
            <div className="p-3">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                        id="settings-search"
                        placeholder="Search settings..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-8 h-9 bg-muted/50 border-0 focus-visible:ring-1"
                    />
                    {searchQuery ? (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="absolute right-2 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded text-muted-foreground hover:text-foreground"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    ) : (
                        <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground/60 pointer-events-none">
                            ⌘K
                        </kbd>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-2 pb-4">
                {filteredSections.map((section, idx) => (
                    <div key={section.title} className={cn(idx > 0 && "mt-6")}>
                        <p className="px-3 py-2 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                            {section.title}
                        </p>
                        <div className="space-y-0.5">
                            {section.items.map((item) => {
                                const isActive = activeSection === item.id;
                                const Icon = item.icon;
                                const isDanger = item.id === "danger";

                                return (
                                    <Link
                                        key={item.id}
                                        href={`/settings/${item.id}`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={cn(
                                            "group flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                                            isActive
                                                ? "bg-primary text-primary-foreground"
                                                : isDanger
                                                    ? "text-muted-foreground hover:text-red-600 hover:bg-red-500/10"
                                                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                        )}
                                    >
                                        <Icon className={cn(
                                            "h-4 w-4 shrink-0",
                                            isDanger && !isActive && "group-hover:text-red-600"
                                        )} />
                                        <div className="flex-1 min-w-0">
                                            <span className="font-medium">{item.label}</span>
                                            {!isActive && item.description && (
                                                <span className="hidden group-hover:inline text-xs ml-1 opacity-60">
                                                    · {item.description}
                                                </span>
                                            )}
                                        </div>
                                        {isActive && (
                                            <ChevronRight className="h-4 w-4 shrink-0 opacity-60" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}

                {filteredSections.length === 0 && (
                    <div className="px-3 py-8 text-center">
                        <p className="text-sm text-muted-foreground">No settings found</p>
                        <button
                            onClick={() => setSearchQuery("")}
                            className="mt-2 text-sm text-primary hover:underline"
                        >
                            Clear search
                        </button>
                    </div>
                )}
            </nav>

            {/* Footer */}
            <div className="p-3 border-t border-border/50">
                <div className="flex items-center gap-3 px-2 py-1">
                    {user.image ? (
                        <img src={user.image} alt="" className="h-8 w-8 rounded-full shrink-0" />
                    ) : (
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                            {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                    )}
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{user.name || "User"}</p>
                        <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-background">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex w-64 flex-col border-r border-border/50 bg-card fixed inset-y-0 left-0 z-30">
                {/* Header */}
                <div className="h-14 flex items-center gap-2 px-3 border-b border-border/50 shrink-0">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                        onClick={() => router.push("/dashboard")}
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <Settings className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Settings</span>
                    </div>
                </div>
                <NavContent />
            </aside>

            {/* Tablet Sidebar - Compact */}
            <aside className="hidden md:flex lg:hidden w-14 flex-col border-r border-border/50 bg-card fixed inset-y-0 left-0 z-30">
                <div className="h-14 flex items-center justify-center border-b border-border/50">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => router.push("/dashboard")}
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </div>
                <nav className="flex-1 py-2 px-2 space-y-1">
                    {NAV_SECTIONS.flatMap(section => section.items).map((item) => {
                        const isActive = activeSection === item.id;
                        const Icon = item.icon;
                        const isDanger = item.id === "danger";

                        return (
                            <Link
                                key={item.id}
                                href={`/settings/${item.id}`}
                                className={cn(
                                    "flex items-center justify-center h-10 w-10 rounded-lg transition-colors",
                                    isActive
                                        ? "bg-primary text-primary-foreground"
                                        : isDanger
                                            ? "text-muted-foreground hover:text-red-600 hover:bg-red-500/10"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                )}
                                title={item.label}
                            >
                                <Icon className="h-4 w-4" />
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Mobile Header */}
            <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-card border-b border-border/50 flex items-center justify-between px-4 z-40">
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => router.push("/dashboard")}
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <span className="font-medium">Settings</span>
                </div>

                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-72 p-0">
                        <div className="h-14 flex items-center gap-2 px-4 border-b border-border/50">
                            <Settings className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">Settings</span>
                        </div>
                        <NavContent />
                    </SheetContent>
                </Sheet>
            </header>

            {/* Main Content */}
            <main className="lg:ml-64 md:ml-14">
                <div className="min-h-screen pt-14 md:pt-0">
                    <div className="max-w-3xl mx-auto p-4 md:p-6 lg:p-8">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
