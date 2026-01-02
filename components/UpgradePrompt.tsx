"use client";

import { AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface UpgradePromptProps {
    feature: string;
    tier?: "pro" | "business";
}

export function UpgradePrompt({ feature, tier = "pro" }: UpgradePromptProps) {
    const tierPrice = tier === "pro" ? "$19" : "$29";
    const tierName = tier === "pro" ? "Pro" : "Business";

    return (
        <div className="rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800 p-4 flex gap-4">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
                <h3 className="font-semibold text-amber-900 dark:text-amber-100 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    Premium Feature
                </h3>
                <p className="text-sm text-amber-800 dark:text-amber-200 mt-1">
                    {feature} is available in the <strong>{tierName}</strong> plan ({tierPrice}/month).
                </p>
                <div className="flex gap-2 mt-3">
                    <Link href="/dashboard/pricing">
                        <Button size="sm" variant="default">
                            View Pricing
                        </Button>
                    </Link>
                    <Link href="https://twitter.com" target="_blank">
                        <Button size="sm" variant="outline">
                            Learn More
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
