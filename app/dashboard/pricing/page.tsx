"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
    {
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Perfect for trying out NovaX",
        features: [
            "10 tweets/month",
            "15 LinkedIn posts/month",
            "Basic scheduling",
            "Templates",
            "Calendar view",
            "Manual queue management",
        ],
        cta: "Current plan",
        highlighted: false,
    },
    {
        name: "Starter",
        price: "$9",
        period: "/month",
        description: "Great for solo creators",
        features: [
            "50 tweets/month",
            "100 LinkedIn posts/month",
            "Smart scheduling",
            "Queue with time slots",
            "Templates",
            "Duplicate detection",
            "Basic analytics",
        ],
        cta: "Upgrade to Starter",
        highlighted: false,
    },
    {
        name: "Pro",
        price: "$19",
        period: "/month",
        description: "Most popular - with AI superpowers",
        features: [
            "150 tweets/month",
            "300 LinkedIn posts/month",
            "AI content generation 🤖",
            "AI brand voice settings",
            "Auto-post generation",
            "Hashtag AI suggestions",
            "Growth automation",
            "Advanced analytics",
            "Inspiration library",
        ],
        cta: "Upgrade to Pro",
        highlighted: true,
    },
    {
        name: "Business",
        price: "$29",
        period: "/month",
        description: "For teams and agencies",
        features: [
            "500 tweets/month",
            "Unlimited LinkedIn posts",
            "Everything in Pro",
            "Priority support",
            "Early access to new features",
        ],
        cta: "Upgrade to Business",
        highlighted: false,
    },
];

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-background py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-muted-foreground">
                        Choose the plan that's right for you. No hidden fees.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    {pricingTiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={`rounded-xl p-6 flex flex-col shadow-sm ${
                                tier.highlighted
                                    ? "bg-orange-50 dark:bg-orange-900/20 ring-2 ring-orange-500 relative"
                                    : "bg-card"
                            }`}
                        >
                            {tier.highlighted && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                                <p className="text-sm text-muted-foreground mb-4">{tier.description}</p>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-3xl font-bold">{tier.price}</span>
                                    <span className="text-muted-foreground text-sm">{tier.period}</span>
                                </div>
                            </div>

                            <Button
                                className="w-full mb-6"
                                variant={tier.highlighted ? "default" : "outline"}
                            >
                                {tier.cta}
                            </Button>

                            <div className="space-y-3 flex-1">
                                {tier.features.map((feature) => (
                                    <div key={feature} className="flex gap-3 items-start">
                                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ / Additional Info */}
                <div className="max-w-3xl mx-auto border-t border-border/30 pt-12">
                    <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold mb-2">Can I change plans anytime?</h3>
                            <p className="text-muted-foreground">
                                Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">Is there a free trial?</h3>
                            <p className="text-muted-foreground">
                                Yes! Start with our Free plan and upgrade whenever you're ready. No credit card required.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">What if I need more than Business?</h3>
                            <p className="text-muted-foreground">
                                Contact our sales team for custom enterprise plans. We can accommodate teams of any size.
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <p className="text-muted-foreground mb-4">Have questions? We're here to help.</p>
                    <Link href="/dashboard/settings">
                        <Button variant="outline">Contact Support</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
