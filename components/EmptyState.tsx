"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
    Calendar,
    Clock,
    FileText,
    PenLine,
    TrendingUp,
    Sparkles,
    Inbox,
    Search,
    Users,
    BarChart3,
    type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Pre-defined empty state types with matching icons and messages
const emptyStatePresets = {
    queue: {
        icon: Clock,
        title: "Your queue is empty",
        description: "Schedule your first post and start building your audience consistently.",
        actionLabel: "New Post",
        actionHref: "/dashboard/create",
    },
    calendar: {
        icon: Calendar,
        title: "No posts scheduled",
        description: "Plan your content calendar to stay consistent and grow your audience.",
        actionLabel: "Schedule Post",
        actionHref: "/dashboard/create",
    },
    templates: {
        icon: FileText,
        title: "No templates yet",
        description: "Save your best posts as templates to reuse them quickly.",
        actionLabel: "Create Template",
        actionHref: "/dashboard/create",
    },
    analytics: {
        icon: BarChart3,
        title: "No data yet",
        description: "Start posting to see your analytics and track your growth.",
        actionLabel: "Create Post",
        actionHref: "/dashboard/create",
    },
    search: {
        icon: Search,
        title: "No results found",
        description: "Try adjusting your search or filters to find what you're looking for.",
        actionLabel: null,
        actionHref: null,
    },
    drafts: {
        icon: PenLine,
        title: "No drafts",
        description: "Your draft posts will appear here as you work on them.",
        actionLabel: "Start Writing",
        actionHref: "/dashboard/create",
    },
    inspire: {
        icon: Sparkles,
        title: "No saved ideas",
        description: "Save viral posts and trending topics to inspire your content.",
        actionLabel: "Browse Ideas",
        actionHref: "/dashboard/inspire",
    },
    accounts: {
        icon: Users,
        title: "No accounts connected",
        description: "Connect your social accounts to start scheduling posts.",
        actionLabel: "Connect Account",
        actionHref: "/dashboard/settings",
    },
    insights: {
        icon: TrendingUp,
        title: "No insights available",
        description: "Post more content to unlock performance insights and recommendations.",
        actionLabel: "Create Post",
        actionHref: "/dashboard/create",
    },
    default: {
        icon: Inbox,
        title: "Nothing here yet",
        description: "Get started by taking an action.",
        actionLabel: "Get Started",
        actionHref: "/dashboard",
    },
};

type EmptyStatePreset = keyof typeof emptyStatePresets;

interface EmptyStateProps {
    // Use a preset or provide custom values
    preset?: EmptyStatePreset;
    // Custom overrides
    icon?: LucideIcon;
    title?: string;
    description?: string;
    actionLabel?: string | null;
    actionHref?: string | null;
    onAction?: () => void;
    // Additional customization
    children?: ReactNode;
    className?: string;
    iconClassName?: string;
    compact?: boolean;
}

export function EmptyState({
    preset = "default",
    icon: customIcon,
    title: customTitle,
    description: customDescription,
    actionLabel: customActionLabel,
    actionHref: customActionHref,
    onAction,
    children,
    className,
    iconClassName,
    compact = false,
}: EmptyStateProps) {
    const presetConfig = emptyStatePresets[preset];

    const Icon = customIcon || presetConfig.icon;
    const title = customTitle || presetConfig.title;
    const description = customDescription || presetConfig.description;
    const actionLabel = customActionLabel !== undefined ? customActionLabel : presetConfig.actionLabel;
    const actionHref = customActionHref !== undefined ? customActionHref : presetConfig.actionHref;

    const content = (
        <div className={cn(
            "flex flex-col items-center justify-center text-center",
            compact ? "py-8" : "py-12 sm:py-16"
        )}>
            {/* Icon with decorative background */}
            <div className={cn(
                "relative mb-4",
                compact ? "mb-3" : "mb-5"
            )}>
                {/* Decorative ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/10 blur-xl scale-150" />
                {/* Icon container */}
                <div className={cn(
                    "relative rounded-2xl bg-muted/80 flex items-center justify-center",
                    compact ? "h-12 w-12" : "h-16 w-16",
                    iconClassName
                )}>
                    <Icon className={cn(
                        "text-muted-foreground",
                        compact ? "h-6 w-6" : "h-8 w-8"
                    )} />
                </div>
            </div>

            {/* Text content */}
            <h3 className={cn(
                "font-semibold",
                compact ? "text-base mb-1" : "text-lg mb-2"
            )}>
                {title}
            </h3>
            <p className={cn(
                "text-muted-foreground max-w-sm",
                compact ? "text-sm mb-3" : "text-sm mb-5"
            )}>
                {description}
            </p>

            {/* Action button */}
            {actionLabel && (
                onAction ? (
                    <Button
                        onClick={onAction}
                        size={compact ? "sm" : "default"}
                        className="gap-2"
                    >
                        <Sparkles className="h-4 w-4" />
                        {actionLabel}
                    </Button>
                ) : actionHref ? (
                    <Button asChild size={compact ? "sm" : "default"} className="gap-2">
                        <Link href={actionHref}>
                            <Sparkles className="h-4 w-4" />
                            {actionLabel}
                        </Link>
                    </Button>
                ) : null
            )}

            {/* Custom children */}
            {children}
        </div>
    );

    // If className is provided without Card wrapper indication, wrap in Card
    if (className?.includes("no-card")) {
        return <div className={cn(className)}>{content}</div>;
    }

    return (
        <Card className={cn("border-0 shadow-sm", className)}>
            <CardContent className="p-0">
                {content}
            </CardContent>
        </Card>
    );
}

// Utility component for inline empty states (no card wrapper)
export function EmptyStateInline(props: Omit<EmptyStateProps, "className"> & { className?: string }) {
    return (
        <div className={cn("flex flex-col items-center justify-center text-center py-8", props.className)}>
            <EmptyState {...props} compact className="no-card border-0 shadow-none bg-transparent" />
        </div>
    );
}
