"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LogOut,
    Plus,
    Calendar,
    Settings,
    Home,
    TrendingUp,
    Menu,
    X,
    ChevronLeft,
    ChevronRight,
    Loader2,
    FileStack,
    Clock,
    Sun,
    Moon,
    Gem,
    PenLine,
    Sparkles,
    Search,
    Command,
    HelpCircle,
    ChevronDown,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { useTheme } from "next-themes";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { SidebarQuota } from "@/components/SidebarQuota";
import { CreatePostSheet } from "@/components/CreatePostSheet";
import { UpgradeModal } from "@/components/UpgradeModal";

interface SidebarProps {
    user: {
        name?: string | null;
        email?: string | null;
        image?: string | null;
    };
    hasTwitter?: boolean;
    hasLinkedIn?: boolean;
    queueCount?: number;
}

const NAV_ITEMS = [
    { href: "/dashboard", icon: Home, label: "Home" },
    { href: "/dashboard/create", icon: PenLine, label: "Create" },
    { href: "/dashboard/queue", icon: Clock, label: "Queue", badge: true },
    { href: "/dashboard/calendar", icon: Calendar, label: "Calendar" },
    { href: "/dashboard/analytics", icon: TrendingUp, label: "Analytics" },
];

const SECONDARY_NAV = [
    { href: "/dashboard/templates", icon: FileStack, label: "Templates" },
    { href: "/dashboard/inspiration", icon: Sparkles, label: "Inspiration" },
];

export function Sidebar({ user, hasTwitter = false, hasLinkedIn = false, queueCount = 0 }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { signOut } = useAuth();
    const { theme, setTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [signingOut, setSigningOut] = useState(false);
    const [mounted, setMounted] = useState(false);

    const [createSheetOpen, setCreateSheetOpen] = useState(false);
    const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem("sidebar-collapsed");
        if (saved !== null) setCollapsed(saved === "true");
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "n") {
                e.preventDefault();
                setCreateSheetOpen(true);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const handleSignOut = async () => {
        setSigningOut(true);
        try {
            await signOut();
            window.location.href = "/login";
        } catch (error) {
            console.error("Sign out error:", error);
            setSigningOut(false);
        }
    };

    const toggleCollapsed = () => {
        const newState = !collapsed;
        setCollapsed(newState);
        localStorage.setItem("sidebar-collapsed", String(newState));
    };

    const isActive = (href: string) => {
        if (href === "/dashboard") return pathname === "/dashboard";
        return pathname.startsWith(href);
    };

    const NavLink = ({ item, isCollapsed }: { item: typeof NAV_ITEMS[0]; isCollapsed: boolean }) => {
        const active = isActive(item.href);
        const Icon = item.icon;

        return (
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                            "flex items-center gap-3 rounded-lg text-sm font-medium transition-colors",
                            isCollapsed ? "justify-center p-3" : "px-3 py-2.5",
                            active
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                        {!isCollapsed && (
                            <>
                                <span className="flex-1">{item.label}</span>
                                {item.badge && queueCount > 0 && (
                                    <span className={cn(
                                        "min-w-[20px] h-5 px-1.5 flex items-center justify-center text-[11px] font-semibold rounded-full",
                                        active
                                            ? "bg-primary-foreground/20 text-primary-foreground"
                                            : "bg-primary/10 text-primary"
                                    )}>
                                        {queueCount > 99 ? "99+" : queueCount}
                                    </span>
                                )}
                            </>
                        )}
                    </Link>
                </TooltipTrigger>
                {isCollapsed && (
                    <TooltipContent side="right" className="flex items-center gap-2">
                        {item.label}
                        {item.badge && queueCount > 0 && (
                            <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-primary text-primary-foreground rounded-full">
                                {queueCount}
                            </span>
                        )}
                    </TooltipContent>
                )}
            </Tooltip>
        );
    };

    const SidebarContent = ({ isCollapsed = false }: { isCollapsed?: boolean }) => (
        <TooltipProvider delayDuration={0}>
            <div className="flex flex-col h-full">
                {/* Logo */}
                <div className={cn(
                    "flex items-center h-14 border-b border-border/50 shrink-0",
                    isCollapsed ? "justify-center px-2" : "px-4"
                )}>
                    <Link href="/dashboard" className="flex items-center gap-2.5">
                        <Image
                            src="/favicon.svg"
                            alt="NovaX"
                            width={32}
                            height={32}
                            className="shrink-0"
                        />
                        {!isCollapsed && (
                            <span className="font-semibold text-lg tracking-tight">NovaX</span>
                        )}
                    </Link>
                </div>

                {/* Create Button */}
                <div className={cn("shrink-0", isCollapsed ? "p-2" : "p-3")}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    setCreateSheetOpen(true);
                                }}
                                className={cn(
                                    "flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground font-medium transition-all hover:bg-primary/90 active:scale-[0.98]",
                                    isCollapsed ? "h-10 w-10" : "h-10 w-full px-4"
                                )}
                            >
                                <Plus className="h-4 w-4" strokeWidth={2.5} />
                                {!isCollapsed && <span>New Post</span>}
                            </button>
                        </TooltipTrigger>
                        {isCollapsed && (
                            <TooltipContent side="right">
                                New Post <kbd className="ml-2 text-[10px] opacity-60">⌘N</kbd>
                            </TooltipContent>
                        )}
                    </Tooltip>
                </div>

                {/* Search - Desktop Only */}
                {!isCollapsed && (
                    <div className="px-3 pb-3">
                        <button
                            onClick={() => {
                                // Trigger the command palette by dispatching ⌘K
                                const event = new KeyboardEvent("keydown", {
                                    key: "k",
                                    metaKey: true,
                                    ctrlKey: true,
                                    bubbles: true,
                                });
                                document.dispatchEvent(event);
                            }}
                            className="w-full flex items-center gap-2.5 h-9 px-3 rounded-lg bg-muted/50 text-muted-foreground text-sm hover:bg-muted transition-colors"
                        >
                            <Search className="h-3.5 w-3.5" />
                            <span className="flex-1 text-left">Search...</span>
                            <kbd className="text-[10px] opacity-50">⌘K</kbd>
                        </button>
                    </div>
                )}

                {/* Main Nav */}
                <nav className={cn("shrink-0", isCollapsed ? "px-2" : "px-2")}>
                    {!isCollapsed && (
                        <p className="px-3 py-2 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider">
                            Menu
                        </p>
                    )}
                    <div className="space-y-0.5">
                        {NAV_ITEMS.map((item) => (
                            <NavLink key={item.href} item={item} isCollapsed={isCollapsed} />
                        ))}
                    </div>
                </nav>

                {/* Secondary Nav */}
                <nav className={cn("shrink-0 mt-4", isCollapsed ? "px-2" : "px-2")}>
                    {!isCollapsed && (
                        <p className="px-3 py-2 text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider">
                            Content
                        </p>
                    )}
                    <div className="space-y-0.5">
                        {SECONDARY_NAV.map((item) => (
                            <NavLink key={item.href} item={item} isCollapsed={isCollapsed} />
                        ))}
                    </div>
                </nav>

                {/* Spacer */}
                <div className="flex-1 min-h-4" />

                {/* Bottom Section */}
                <div className={cn("shrink-0 border-t border-border/50", isCollapsed ? "p-2" : "p-3")}>
                    {/* Quota */}
                    {!isCollapsed && (
                        <div className="mb-3">
                            <SidebarQuota onUpgrade={() => setUpgradeModalOpen(true)} />
                        </div>
                    )}

                    {/* Upgrade */}
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link
                                href="/dashboard/pricing"
                                className={cn(
                                    "flex items-center gap-2.5 rounded-lg text-sm font-medium transition-colors",
                                    isCollapsed ? "justify-center p-3" : "px-3 py-2.5",
                                    "bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400 hover:from-amber-500/20 hover:to-orange-500/20"
                                )}
                            >
                                <Gem className="h-[18px] w-[18px] shrink-0" />
                                {!isCollapsed && <span>Upgrade to Pro</span>}
                            </Link>
                        </TooltipTrigger>
                        {isCollapsed && (
                            <TooltipContent side="right">Upgrade to Pro</TooltipContent>
                        )}
                    </Tooltip>

                    {/* Settings & Help */}
                    <div className={cn("flex mt-2", isCollapsed ? "flex-col gap-1" : "gap-1")}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Link
                                    href="/settings"
                                    className={cn(
                                        "flex items-center gap-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                                        isCollapsed ? "justify-center p-3" : "flex-1 px-3 py-2"
                                    )}
                                >
                                    <Settings className="h-4 w-4" />
                                    {!isCollapsed && <span>Settings</span>}
                                </Link>
                            </TooltipTrigger>
                            {isCollapsed && <TooltipContent side="right">Settings</TooltipContent>}
                        </Tooltip>

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Link
                                    href="/help"
                                    className={cn(
                                        "flex items-center gap-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                                        isCollapsed ? "justify-center p-3" : "flex-1 px-3 py-2"
                                    )}
                                >
                                    <HelpCircle className="h-4 w-4" />
                                    {!isCollapsed && <span>Help</span>}
                                </Link>
                            </TooltipTrigger>
                            {isCollapsed && <TooltipContent side="right">Help</TooltipContent>}
                        </Tooltip>
                    </div>

                    {/* User */}
                    <div className="mt-3 pt-3 border-t border-border/50">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button
                                    className={cn(
                                        "w-full flex items-center gap-2.5 rounded-lg hover:bg-muted transition-colors",
                                        isCollapsed ? "justify-center p-2" : "p-2"
                                    )}
                                >
                                    {user?.image ? (
                                        <img
                                            src={user.image}
                                            alt=""
                                            className="h-8 w-8 rounded-full shrink-0"
                                        />
                                    ) : (
                                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-sm font-semibold text-primary">
                                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                        </div>
                                    )}
                                    {!isCollapsed && (
                                        <>
                                            <div className="flex-1 text-left min-w-0">
                                                <p className="text-sm font-medium truncate">
                                                    {user?.name || "User"}
                                                </p>
                                                <p className="text-[11px] text-muted-foreground truncate">
                                                    Free Plan
                                                </p>
                                            </div>
                                            <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                                        </>
                                    )}
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                side={isCollapsed ? "right" : "top"}
                                align={isCollapsed ? "start" : "center"}
                                className="w-56"
                            >
                                <div className="px-2 py-2">
                                    <p className="text-sm font-medium">{user?.name || "User"}</p>
                                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/settings/profile" className="cursor-pointer">
                                        Profile
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                    className="cursor-pointer"
                                >
                                    {mounted && theme === "dark" ? (
                                        <>
                                            <Sun className="h-4 w-4 mr-2" />
                                            Light Mode
                                        </>
                                    ) : (
                                        <>
                                            <Moon className="h-4 w-4 mr-2" />
                                            Dark Mode
                                        </>
                                    )}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={handleSignOut}
                                    disabled={signingOut}
                                    className="text-red-600 focus:text-red-600 cursor-pointer"
                                >
                                    {signingOut ? (
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    ) : (
                                        <LogOut className="h-4 w-4 mr-2" />
                                    )}
                                    {signingOut ? "Signing out..." : "Sign out"}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>
        </TooltipProvider>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                className={cn(
                    "fixed top-0 left-0 h-screen bg-card border-r border-border/50 hidden md:block transition-all duration-200 z-30",
                    collapsed ? "w-[60px]" : "w-60"
                )}
            >
                <SidebarContent isCollapsed={collapsed} />
            </aside>

            {/* Collapse Toggle */}
            <button
                onClick={toggleCollapsed}
                className={cn(
                    "hidden md:flex fixed top-4 h-6 w-6 rounded-full border border-border bg-card items-center justify-center hover:bg-muted transition-all duration-200 z-40",
                    collapsed ? "left-[48px]" : "left-[228px]"
                )}
            >
                {collapsed ? (
                    <ChevronRight className="h-3 w-3 text-muted-foreground" />
                ) : (
                    <ChevronLeft className="h-3 w-3 text-muted-foreground" />
                )}
            </button>

            {/* Mobile Header */}
            <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-card border-b border-border/50 flex items-center justify-between px-4 z-40">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <Image
                        src="/favicon.svg"
                        alt="NovaX"
                        width={32}
                        height={32}
                    />
                    <span className="font-semibold">NovaX</span>
                </Link>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-muted"
                    >
                        {mounted && theme === "dark" ? (
                            <Sun className="h-5 w-5" />
                        ) : (
                            <Moon className="h-5 w-5" />
                        )}
                    </button>
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-muted"
                    >
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </header>

            {/* Mobile Overlay */}
            {mobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 z-30 bg-black/40"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            {/* Mobile Sidebar */}
            <aside
                className={cn(
                    "md:hidden fixed top-14 left-0 bottom-0 w-72 bg-card border-r border-border/50 z-30 transform transition-transform duration-200",
                    mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <SidebarContent isCollapsed={false} />
            </aside>

            {/* Create Sheet */}
            <CreatePostSheet
                open={createSheetOpen}
                onOpenChange={setCreateSheetOpen}
                hasTwitter={hasTwitter}
                hasLinkedIn={hasLinkedIn}
            />

            <UpgradeModal
                open={upgradeModalOpen}
                onOpenChange={setUpgradeModalOpen}
            />
        </>

    );
}
