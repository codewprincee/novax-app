"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, CalendarDays, CalendarRange, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContentPipelineProps {
    draftsCount: number;
    todayCount: number;
    weekCount: number;
}

export function ContentPipeline({ draftsCount, todayCount, weekCount }: ContentPipelineProps) {
    const cards = [
        {
            title: "Drafts",
            count: draftsCount,
            subtitle: draftsCount === 1 ? "waiting" : "waiting",
            icon: FileText,
            href: "/dashboard/create",
            color: "text-slate-600 dark:text-slate-400",
            bgColor: "bg-slate-100 dark:bg-slate-800/50",
            ringColor: "group-hover:ring-slate-300 dark:group-hover:ring-slate-600",
            action: "Continue",
        },
        {
            title: "Today",
            count: todayCount,
            subtitle: todayCount === 1 ? "to post" : "to post",
            icon: CalendarDays,
            href: "/dashboard/calendar",
            color: "text-primary",
            bgColor: "bg-primary/10",
            ringColor: "group-hover:ring-primary/30",
            action: "Review",
        },
        {
            title: "This Week",
            count: weekCount,
            subtitle: "scheduled",
            icon: CalendarRange,
            href: "/dashboard/calendar",
            color: "text-accent",
            bgColor: "bg-accent/10",
            ringColor: "group-hover:ring-accent/30",
            action: "View",
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    Your Pipeline
                </h3>
                <Link
                    href="/dashboard/queue"
                    className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                >
                    View queue
                    <ArrowRight className="h-3 w-3" />
                </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
                {cards.map((card, index) => (
                    <Link key={card.title} href={card.href}>
                        <Card className={cn(
                            "relative border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group bg-card overflow-hidden",
                            "ring-2 ring-transparent",
                            card.ringColor
                        )}>
                            {/* Subtle gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                            <CardContent className="relative p-5">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={cn(
                                        "h-12 w-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110",
                                        card.bgColor
                                    )}>
                                        <card.icon className={cn("h-6 w-6", card.color)} />
                                    </div>
                                    <span className="text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1 bg-muted/50 px-2 py-1 rounded-full">
                                        {card.action}
                                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                                    </span>
                                </div>
                                <div>
                                    <p className="text-4xl font-bold tracking-tight">{card.count}</p>
                                    <p className="text-sm text-muted-foreground mt-1.5">
                                        <span className="font-semibold text-foreground">{card.title}</span> {card.subtitle}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
