"use client";

import { Link2, PenLine, Rocket, Sparkles, Check, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EarlyAccessForm } from "./EarlyAccessForm";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
    {
        number: 1,
        icon: Link2,
        title: "Connect your accounts",
        description: "One click to link your X or LinkedIn. We use secure OAuth — your password stays with you.",
        time: "30 sec",
        visual: "connect",
        features: ["X (Twitter)", "LinkedIn", "More coming soon"],
    },
    {
        number: 2,
        icon: PenLine,
        title: "Create with AI",
        description: "Tell NovaX what you want to post about. Get scroll-stopping hooks in seconds.",
        time: "2 min",
        visual: "create",
        features: ["AI-generated hooks", "Multiple variations", "Your voice, not a robot"],
    },
    {
        number: 3,
        icon: Rocket,
        title: "Schedule & relax",
        description: "Pick a time or let us suggest the best ones. We publish while you do anything else.",
        time: "1 min",
        visual: "launch",
        features: ["Optimal time suggestions", "Auto-publish", "Never miss a post"],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
};

export function HowItWorks() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-muted/20 border-b border-border overflow-hidden"
            id="how-it-works"
        >
            <div className="container mx-auto max-w-6xl px-6">
                {/* Header */}
                <motion.div
                    className="text-center mb-16 md:mb-20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
                        whileHover={{ scale: 1.02 }}
                    >
                        <Clock className="w-4 h-4" />
                        <span>3 steps. Under 5 minutes.</span>
                    </motion.div>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        From zero to first post
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                        No onboarding calls. No tutorials. Just results.
                    </p>
                </motion.div>

                {/* Timeline - Desktop */}
                <div className="hidden lg:block relative">
                    {/* Progress Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
                        <motion.div
                            className="h-full w-full bg-gradient-to-b from-primary via-primary/50 to-primary/20"
                            initial={{ scaleY: 0 }}
                            animate={isInView ? { scaleY: 1 } : {}}
                            transition={{ duration: 1, delay: 0.3 }}
                            style={{ transformOrigin: "top" }}
                        />
                    </div>

                    <motion.div
                        className="space-y-0"
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                className="relative"
                                variants={itemVariants}
                                transition={{ duration: 0.5 }}
                            >
                                {/* Timeline Node */}
                                <motion.div
                                    className="absolute left-1/2 -translate-x-1/2 w-14 h-14 bg-background border-4 border-primary rounded-full flex items-center justify-center z-10 shadow-lg"
                                    initial={{ scale: 0 }}
                                    animate={isInView ? { scale: 1 } : {}}
                                    transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    <span className="text-xl font-bold text-primary">{step.number}</span>
                                </motion.div>

                                {/* Content Row */}
                                <div className="grid grid-cols-2 gap-8 pt-4 pb-16">
                                    {/* Left Side */}
                                    <div className={`${index % 2 === 0 ? 'text-right pr-16' : 'order-2 pl-16'}`}>
                                        {index % 2 === 0 ? (
                                            <StepContent step={step} align="right" isInView={isInView} index={index} />
                                        ) : (
                                            <StepVisual step={step} isInView={isInView} index={index} />
                                        )}
                                    </div>

                                    {/* Right Side */}
                                    <div className={`${index % 2 === 0 ? 'pl-16' : 'order-1 text-right pr-16'}`}>
                                        {index % 2 === 0 ? (
                                            <StepVisual step={step} isInView={isInView} index={index} />
                                        ) : (
                                            <StepContent step={step} align="right" isInView={isInView} index={index} />
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Timeline - Mobile/Tablet */}
                <div className="lg:hidden relative">
                    {/* Vertical Line */}
                    <motion.div
                        className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20"
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : {}}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{ transformOrigin: "top" }}
                    />

                    <motion.div
                        className="space-y-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                className="relative pl-16"
                                variants={itemVariants}
                                transition={{ duration: 0.5 }}
                            >
                                {/* Node */}
                                <motion.div
                                    className="absolute left-0 w-12 h-12 bg-background border-4 border-primary rounded-full flex items-center justify-center z-10 shadow-md"
                                    initial={{ scale: 0 }}
                                    animate={isInView ? { scale: 1 } : {}}
                                    transition={{ delay: 0.3 + index * 0.15, type: "spring" }}
                                >
                                    <span className="text-lg font-bold text-primary">{step.number}</span>
                                </motion.div>

                                {/* Card */}
                                <motion.div
                                    className={`bg-background border-2 rounded-2xl p-6 transition-all ${
                                        step.number === 3
                                            ? 'border-primary shadow-lg shadow-primary/10'
                                            : 'border-border hover:border-primary/50'
                                    }`}
                                    whileHover={{ y: -4, scale: 1.01 }}
                                >
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <motion.div
                                            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                                step.number === 3
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-primary/10 text-primary'
                                            }`}
                                            whileHover={{ rotate: 5, scale: 1.1 }}
                                        >
                                            <step.icon className="w-6 h-6" />
                                        </motion.div>
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                                            <Clock className="w-3.5 h-3.5 text-primary" />
                                            <span>{step.time}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                                    <p className="text-muted-foreground mb-4">{step.description}</p>

                                    {/* Features */}
                                    <div className="flex flex-wrap gap-2">
                                        {step.features.map((feature) => (
                                            <span key={feature} className="inline-flex items-center gap-1 text-xs font-medium text-foreground bg-muted px-2 py-1 rounded-md">
                                                <Check className="w-3 h-3 text-primary" />
                                                {feature}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Success badge for last step */}
                                    {step.number === 3 && (
                                        <motion.div
                                            className="mt-4 pt-4 border-t border-border"
                                            initial={{ opacity: 0 }}
                                            animate={isInView ? { opacity: 1 } : {}}
                                            transition={{ delay: 0.8 }}
                                        >
                                            <div className="flex items-center gap-2 text-primary font-medium">
                                                <Sparkles className="w-4 h-4" />
                                                <span>You're done! Posts go out automatically.</span>
                                            </div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Bottom Summary */}
                <motion.div
                    className="mt-16 md:mt-20"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8, duration: 0.5 }}
                >
                    <div className="relative bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-10 text-center overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />

                        <div className="relative z-10">
                            {/* Time Pills */}
                            <motion.div
                                className="flex items-center justify-center gap-2 mb-6"
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: 1 }}
                            >
                                <span className="px-3 py-1 bg-background border border-border rounded-full text-sm font-medium">30s</span>
                                <span className="text-muted-foreground">+</span>
                                <span className="px-3 py-1 bg-background border border-border rounded-full text-sm font-medium">2m</span>
                                <span className="text-muted-foreground">+</span>
                                <span className="px-3 py-1 bg-background border border-border rounded-full text-sm font-medium">1m</span>
                                <span className="text-muted-foreground">=</span>
                                <motion.span
                                    className="px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-bold"
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    3:30
                                </motion.span>
                            </motion.div>

                            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                                Total time: <span className="text-primary">3 minutes 30 seconds</span>
                            </h3>
                            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                                Faster than making coffee. Our beta users schedule their first post before their espresso is ready.
                            </p>

                            <EarlyAccessForm>
                                <motion.div
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button size="lg" className="h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg hover:shadow-xl transition-all group">
                                        Try It Free
                                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </motion.div>
                            </EarlyAccessForm>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

// Step Content Component
function StepContent({ step, align, isInView, index }: { step: typeof steps[0]; align: 'left' | 'right'; isInView: boolean; index: number }) {
    return (
        <motion.div
            className={`${align === 'right' ? 'text-right' : 'text-left'}`}
            initial={{ opacity: 0, x: align === 'right' ? 30 : -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6 + index * 0.2, duration: 0.5 }}
        >
            <div className={`inline-flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full mb-4 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
                <Clock className="w-3.5 h-3.5 text-primary" />
                <span>{step.time}</span>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">{step.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">{step.description}</p>
            <div className={`flex flex-wrap gap-2 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
                {step.features.map((feature) => (
                    <span key={feature} className="inline-flex items-center gap-1 text-xs font-medium text-foreground bg-muted px-2.5 py-1 rounded-md">
                        <Check className="w-3 h-3 text-primary" />
                        {feature}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}

// Step Visual Component
function StepVisual({ step, isInView, index }: { step: typeof steps[0]; isInView: boolean; index: number }) {
    if (step.visual === "connect") {
        return (
            <motion.div
                className="bg-background border-2 border-border rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.2, duration: 0.5 }}
                whileHover={{ y: -4 }}
            >
                <div className="space-y-3">
                    <motion.div
                        className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl border border-border hover:border-primary/30 transition-colors cursor-pointer"
                        whileHover={{ x: 4 }}
                    >
                        <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold">𝕏</span>
                        </div>
                        <div className="flex-1">
                            <p className="font-medium text-foreground text-sm">X (Twitter)</p>
                            <p className="text-xs text-muted-foreground">Connect your account</p>
                        </div>
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-primary" />
                        </div>
                    </motion.div>
                    <motion.div
                        className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl border border-border hover:border-primary/30 transition-colors cursor-pointer"
                        whileHover={{ x: 4 }}
                    >
                        <div className="w-10 h-10 bg-[#0A66C2] rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">in</span>
                        </div>
                        <div className="flex-1">
                            <p className="font-medium text-foreground text-sm">LinkedIn</p>
                            <p className="text-xs text-muted-foreground">Connect your account</p>
                        </div>
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        );
    }

    if (step.visual === "create") {
        return (
            <motion.div
                className="bg-background border-2 border-border rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.2, duration: 0.5 }}
                whileHover={{ y: -4 }}
            >
                <div className="space-y-4">
                    <div className="p-3 bg-muted/30 rounded-xl border border-border">
                        <p className="text-sm text-muted-foreground">Write about...</p>
                        <p className="text-foreground font-medium mt-1">productivity tips for remote workers</p>
                    </div>
                    <motion.div
                        className="p-3 bg-primary/5 rounded-xl border border-primary/20"
                        animate={{ scale: [1, 1.01, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4 text-primary" />
                            <span className="text-xs font-medium text-primary">AI Generated</span>
                        </div>
                        <p className="text-sm text-foreground leading-relaxed">
                            "The biggest myth about remote work?<br/>
                            That you need a home office to be productive..."
                        </p>
                    </motion.div>
                </div>
            </motion.div>
        );
    }

    if (step.visual === "launch") {
        return (
            <motion.div
                className="bg-background border-2 border-primary rounded-2xl p-6 shadow-lg shadow-primary/10"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.2, duration: 0.5 }}
                whileHover={{ y: -4 }}
            >
                <div className="text-center">
                    <motion.div
                        className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Rocket className="w-8 h-8 text-primary" />
                    </motion.div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-600 rounded-full text-sm font-medium mb-3">
                        <Check className="w-4 h-4" />
                        Scheduled for 9:00 AM
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Your post will go live automatically.
                        <br />Go grab that coffee.
                    </p>
                </div>
            </motion.div>
        );
    }

    return null;
}
