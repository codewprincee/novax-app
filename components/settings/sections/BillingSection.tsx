"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
    CreditCard,
    Zap,
    Check,
    Sparkles,
    TrendingUp,
    Calendar,
    FileText,
    Download,
    Crown,
    ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface BillingSectionProps {
    user: {
        id?: string;
        name?: string | null;
        email?: string | null;
    };
}

const PLANS = [
    {
        id: "free",
        name: "Free",
        price: "$0",
        period: "/month",
        description: "Perfect for getting started",
        features: [
            "5 scheduled posts/month",
            "1 social account",
            "Basic analytics",
            "Email support",
        ],
        current: true,
    },
    {
        id: "pro",
        name: "Pro",
        price: "$19",
        period: "/month",
        description: "For growing creators",
        popular: true,
        features: [
            "Unlimited scheduled posts",
            "5 social accounts",
            "Advanced analytics",
            "AI writing assistant",
            "Priority support",
            "Custom posting times",
        ],
        current: false,
    },
    {
        id: "business",
        name: "Business",
        price: "$49",
        period: "/month",
        description: "For teams and agencies",
        features: [
            "Everything in Pro",
            "Unlimited social accounts",
            "Team collaboration",
            "White-label reports",
            "API access",
            "Dedicated support",
        ],
        current: false,
    },
];

const INVOICES = [
    { id: "1", date: "Dec 1, 2024", amount: "$0.00", status: "paid" },
    { id: "2", date: "Nov 1, 2024", amount: "$0.00", status: "paid" },
    { id: "3", date: "Oct 1, 2024", amount: "$0.00", status: "paid" },
];

export function BillingSection({ user }: BillingSectionProps) {
    const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

    // Mock usage data
    const usage = {
        posts: { used: 3, limit: 5 },
        accounts: { used: 1, limit: 1 },
        aiCredits: { used: 8, limit: 10 },
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Billing</h1>
                <p className="text-muted-foreground mt-1">
                    Manage your subscription and billing information
                </p>
            </div>

            {/* Current Plan */}
            <Card className="border-border/50 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary via-orange-500 to-amber-500" />
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                                <Zap className="h-7 w-7 text-primary" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xl font-bold">Free Plan</h3>
                                    <Badge variant="secondary">Current</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    You're on the free plan with limited features
                                </p>
                            </div>
                        </div>
                        <Button className="gap-2">
                            <Crown className="h-4 w-4" />
                            Upgrade to Pro
                        </Button>
                    </div>

                    {/* Usage Stats */}
                    <div className="grid gap-4 sm:grid-cols-3 mt-6 pt-6 border-t border-border/50">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Scheduled Posts</span>
                                <span className="font-medium">{usage.posts.used}/{usage.posts.limit}</span>
                            </div>
                            <Progress value={(usage.posts.used / usage.posts.limit) * 100} className="h-2" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Connected Accounts</span>
                                <span className="font-medium">{usage.accounts.used}/{usage.accounts.limit}</span>
                            </div>
                            <Progress value={(usage.accounts.used / usage.accounts.limit) * 100} className="h-2" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">AI Credits</span>
                                <span className="font-medium">{usage.aiCredits.used}/{usage.aiCredits.limit}</span>
                            </div>
                            <Progress value={(usage.aiCredits.used / usage.aiCredits.limit) * 100} className="h-2" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Available Plans */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Available Plans</h3>
                    <div className="flex items-center gap-2 p-1 rounded-lg bg-muted/50">
                        <button
                            onClick={() => setBillingPeriod("monthly")}
                            className={cn(
                                "px-3 py-1.5 text-sm rounded-md transition-colors",
                                billingPeriod === "monthly"
                                    ? "bg-background shadow-sm font-medium"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingPeriod("yearly")}
                            className={cn(
                                "px-3 py-1.5 text-sm rounded-md transition-colors flex items-center gap-1.5",
                                billingPeriod === "yearly"
                                    ? "bg-background shadow-sm font-medium"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Yearly
                            <Badge className="bg-green-500/10 text-green-600 border-green-500/20 text-[10px]">
                                Save 20%
                            </Badge>
                        </button>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {PLANS.map((plan) => (
                        <Card
                            key={plan.id}
                            className={cn(
                                "relative border-border/50 transition-all hover:shadow-md",
                                plan.popular && "border-primary/50 shadow-lg shadow-primary/5",
                                plan.current && "bg-muted/20"
                            )}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <Badge className="bg-primary text-white">
                                        <Sparkles className="h-3 w-3 mr-1" />
                                        Most Popular
                                    </Badge>
                                </div>
                            )}
                            <CardContent className="pt-6">
                                <div className="text-center mb-4">
                                    <h4 className="font-semibold text-lg">{plan.name}</h4>
                                    <div className="mt-2">
                                        <span className="text-3xl font-bold">
                                            {billingPeriod === "yearly"
                                                ? `$${Math.floor(parseInt(plan.price.slice(1)) * 0.8)}`
                                                : plan.price}
                                        </span>
                                        <span className="text-muted-foreground">{plan.period}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {plan.description}
                                    </p>
                                </div>

                                <ul className="space-y-2 mb-6">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm">
                                            <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    variant={plan.current ? "outline" : plan.popular ? "default" : "outline"}
                                    className="w-full"
                                    disabled={plan.current}
                                >
                                    {plan.current ? "Current Plan" : "Upgrade"}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Payment Method */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <CreditCard className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Payment Method</h3>
                            <p className="text-sm text-muted-foreground">Add a payment method to upgrade</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl border border-dashed border-border bg-muted/20">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                                <CreditCard className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">No payment method</p>
                                <p className="text-xs text-muted-foreground">
                                    Add a card to upgrade your plan
                                </p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">
                            Add Card
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Billing History */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Billing History</h3>
                            <p className="text-sm text-muted-foreground">View and download past invoices</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        {INVOICES.map((invoice) => (
                            <div
                                key={invoice.id}
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-9 w-9 rounded-lg bg-muted/50 flex items-center justify-center">
                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">{invoice.date}</p>
                                        <p className="text-xs text-muted-foreground">{invoice.amount}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Badge variant="secondary" className="capitalize">
                                        {invoice.status}
                                    </Badge>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
