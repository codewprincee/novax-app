"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, ArrowRight, Sparkles } from "lucide-react";

interface QuickInspirationProps {
    topics?: string[];
}

export function QuickInspiration({ topics }: QuickInspirationProps) {
    const defaultTopics = ["AI tools", "Productivity", "Startup tips", "Building in public"];
    const displayTopics = topics && topics.length > 0 ? topics.slice(0, 4) : defaultTopics;

    return (
        <Card className="border border-border/50 shadow-sm bg-gradient-to-r from-card via-card to-amber-500/5 overflow-hidden">
            <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-500/20 flex items-center justify-center">
                            <Lightbulb className="h-6 w-6 text-amber-500" />
                        </div>
                        <div>
                            <p className="text-base font-semibold">Get Inspired</p>
                            <p className="text-xs text-muted-foreground">Trending topics for your next post</p>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-wrap items-center gap-2">
                        {displayTopics.map((topic, index) => (
                            <Link
                                key={topic}
                                href={`/dashboard/create?topic=${encodeURIComponent(topic)}`}
                                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-background border border-border/50 hover:border-primary/50 hover:bg-primary/5 hover:shadow-sm transition-all text-sm font-medium"
                            >
                                <Sparkles className="h-3.5 w-3.5 text-primary transition-transform group-hover:rotate-12" />
                                {topic}
                            </Link>
                        ))}
                    </div>

                    <Link
                        href="/dashboard/inspire"
                        className="text-sm font-medium text-muted-foreground hover:text-primary flex items-center gap-1.5 shrink-0 bg-muted/50 px-3 py-2 rounded-full transition-colors"
                    >
                        More ideas
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
