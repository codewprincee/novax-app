"use client";

import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EarlyAccessForm } from "./EarlyAccessForm";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const betaFeatures = [
    "Unlimited scheduled posts",
    "AI writing assistant",
    "X (Twitter) + LinkedIn",
    "Analytics dashboard",
    "Optimal time suggestions",
    "Priority support via Discord",
];

const launchPricing = [
    {
        name: "Starter",
        price: "$9",
        description: "For individuals getting started",
        features: ["3 social accounts", "30 posts/month", "Basic analytics"],
    },
    {
        name: "Pro",
        price: "$29",
        description: "For serious creators",
        features: ["10 accounts", "Unlimited posts", "AI writer", "Advanced analytics"],
        popular: true,
    },
    {
        name: "Team",
        price: "$79",
        description: "For agencies & teams",
        features: ["Unlimited accounts", "Team collaboration", "White-label reports"],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export function Pricing() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-background border-b border-border relative overflow-hidden"
            id="pricing"
        >
            {/* Background */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

            <div className="container mx-auto max-w-5xl px-6 relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Free while we're in beta
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Get full access to everything. No credit card. No catches.
                        <span className="block mt-2 text-base">When we launch, beta users lock in 50% off for life.</span>
                    </p>
                </motion.div>

                {/* Beta Offer */}
                <motion.div
                    className="relative mb-20"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-2xl blur-lg opacity-30" />
                    <motion.div
                        className="relative bg-background border-2 border-primary rounded-2xl p-8 md:p-12 overflow-hidden"
                        whileHover={{ scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        {/* Floating sparkle */}
                        <motion.div
                            className="absolute top-6 right-6"
                            animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <Sparkles className="w-8 h-8 text-primary/30" />
                        </motion.div>

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                            <div>
                                <motion.div
                                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4"
                                    animate={{ scale: [1, 1.02, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <Sparkles className="w-4 h-4" />
                                    <span>Beta Access</span>
                                </motion.div>
                                <h3 className="text-3xl font-bold text-foreground mb-2">
                                    $0<span className="text-lg font-normal text-muted-foreground">/month</span>
                                </h3>
                                <p className="text-muted-foreground">
                                    Everything included. Zero risk.
                                </p>
                            </div>

                            <div className="flex-1 max-w-md">
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {betaFeatures.map((feature, i) => (
                                        <motion.li
                                            key={feature}
                                            className="flex items-center gap-2 text-sm text-foreground"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                                            transition={{ delay: 0.3 + i * 0.05 }}
                                        >
                                            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                <Check className="w-3 h-3 text-primary" />
                                            </div>
                                            {feature}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>

                            <div className="shrink-0">
                                <EarlyAccessForm>
                                    <motion.div
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Button size="lg" className="h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg group">
                                            Join Beta Free
                                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </motion.div>
                                </EarlyAccessForm>
                                <p className="text-xs text-muted-foreground mt-3 text-center">
                                    No credit card required
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Post-Launch Pricing */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4, duration: 0.5 }}
                >
                    <div className="text-center mb-10">
                        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            After launch
                        </p>
                        <p className="text-muted-foreground">
                            Here's what pricing will look like. Beta users get 50% off these rates forever.
                        </p>
                    </div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60"
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        {launchPricing.map((tier, index) => (
                            <motion.div
                                key={tier.name}
                                variants={cardVariants}
                                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                                whileHover={{ y: -5, opacity: 0.8 }}
                                className={`p-6 rounded-xl border bg-background cursor-pointer transition-all ${
                                    tier.popular ? "border-primary/50" : "border-border"
                                }`}
                            >
                                {tier.popular && (
                                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                                        Most Popular
                                    </span>
                                )}
                                <h4 className="text-lg font-bold text-foreground mt-1">{tier.name}</h4>
                                <p className="text-sm text-muted-foreground mb-4">{tier.description}</p>
                                <div className="mb-4">
                                    <span className="text-2xl font-bold text-foreground">{tier.price}</span>
                                    <span className="text-muted-foreground">/mo</span>
                                </div>
                                <ul className="space-y-2">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Check className="w-3 h-3" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.p
                        className="text-center text-sm text-muted-foreground mt-8"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.8 }}
                    >
                        Beta users will pay <span className="line-through">$29</span>{" "}
                        <span className="text-primary font-semibold">$14.50/mo</span> for Pro. Forever.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}
