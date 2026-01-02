"use client";
import { useState, useRef } from "react";
import { Sparkles, BarChart3, Clock, Calendar, MessageSquare, Target, Check, TrendingUp, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EarlyAccessForm } from "./EarlyAccessForm";
import { motion, AnimatePresence, useInView } from "framer-motion";

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

const features = [
    {
        id: "ai",
        number: 1,
        icon: Sparkles,
        label: "AI Writing",
        title: "Writer's block?",
        highlight: "Gone.",
        description: "Tell NovaX what you want to say, and watch it craft scroll-stopping hooks that sound like you. Not a robot. Not a template. You.",
        benefits: [
            { text: "Learns your unique voice over time", icon: MessageSquare, highlight: true },
            { text: "Generates hooks, threads, and full posts", icon: Sparkles },
            { text: "One click to refine or try a new angle", icon: Zap },
        ],
    },
    {
        id: "schedule",
        number: 2,
        icon: Clock,
        label: "Smart Scheduling",
        title: "Post when your",
        highlight: "audience is awake.",
        description: "NovaX analyzes your audience's behavior and suggests the perfect posting times. No more posting into the void at 2 AM.",
        benefits: [
            { text: "AI-powered optimal time suggestions", icon: Target, highlight: true },
            { text: "Visual calendar to plan your week", icon: Calendar },
            { text: "Auto-publish so you can sleep in", icon: Clock },
        ],
    },
    {
        id: "analytics",
        number: 3,
        icon: BarChart3,
        label: "Analytics",
        title: "Know exactly what's",
        highlight: "working.",
        description: "No more guessing why that post flopped. See your real metrics, understand what your audience loves, and double down on what works.",
        benefits: [
            { text: "Track followers, engagement, and reach", icon: BarChart3, highlight: true },
            { text: "See your top performing posts", icon: Target },
            { text: "Understand your audience demographics", icon: MessageSquare },
        ],
    },
];

export function Features() {
    const [activeFeature, setActiveFeature] = useState(0);
    const feature = features[activeFeature];
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    // Handle tab change
    const handleTabChange = (index: number) => {
        if (index === activeFeature) return;
        setActiveFeature(index);
    };

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            handleTabChange((index + 1) % features.length);
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            handleTabChange((index - 1 + features.length) % features.length);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTabChange(index);
        }
    };

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-background border-b border-border relative overflow-hidden"
            id="features"
        >
            {/* Animated decorative elements */}
            <motion.div
                className="absolute top-40 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"
                animate={{
                    x: [0, 30, 0],
                    y: [0, -20, 0],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-40 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"
                animate={{
                    x: [0, -40, 0],
                    y: [0, 30, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <div className="container mx-auto max-w-6xl px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                >
                    <motion.div
                        variants={fadeInUp}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span>Three things. Done right.</span>
                    </motion.div>
                    <motion.h2
                        variants={fadeInUp}
                        className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6"
                    >
                        Write. Schedule. Grow.
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-lg text-muted-foreground max-w-xl mx-auto"
                    >
                        No 47 features you'll never use. Just the tools that actually move the needle.
                    </motion.p>
                </motion.div>

                {/* Feature Tabs - Desktop */}
                <motion.div
                    className="hidden md:flex items-center justify-center gap-4 mb-12"
                    role="tablist"
                    aria-label="Feature tabs"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    {features.map((f, index) => (
                        <motion.button
                            key={f.id}
                            onClick={() => handleTabChange(index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            role="tab"
                            aria-selected={activeFeature === index}
                            aria-controls={`panel-${f.id}`}
                            tabIndex={activeFeature === index ? 0 : -1}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`group relative flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                                activeFeature === index
                                    ? "bg-primary/5 border-primary shadow-lg shadow-primary/10"
                                    : "bg-background border-border hover:border-primary/50"
                            }`}
                        >
                            {/* Number badge */}
                            <motion.div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                                    activeFeature === index
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-muted text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
                                }`}
                                animate={activeFeature === index ? { scale: [1, 1.1, 1] } : {}}
                                transition={{ duration: 0.3 }}
                            >
                                {f.number}
                            </motion.div>
                            <div className="text-left">
                                <p className={`font-semibold transition-colors ${
                                    activeFeature === index ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                                }`}>
                                    {f.label}
                                </p>
                            </div>
                            {/* Active indicator with layoutId animation */}
                            {activeFeature === index && (
                                <motion.div
                                    layoutId="activeFeatureTab"
                                    className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Feature Tabs - Mobile */}
                <motion.div
                    className="md:hidden flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide"
                    role="tablist"
                    aria-label="Feature tabs"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    {features.map((f, index) => (
                        <motion.button
                            key={f.id}
                            onClick={() => handleTabChange(index)}
                            role="tab"
                            aria-selected={activeFeature === index}
                            aria-controls={`panel-${f.id}`}
                            whileTap={{ scale: 0.95 }}
                            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full border-2 whitespace-nowrap transition-all ${
                                activeFeature === index
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-background border-border text-muted-foreground"
                            }`}
                        >
                            <f.icon className="w-4 h-4" />
                            <span className="text-sm font-medium">{f.label}</span>
                        </motion.button>
                    ))}
                </motion.div>

                {/* Active Feature Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={feature.id}
                        id={`panel-${feature.id}`}
                        role="tabpanel"
                        aria-labelledby={`tab-${feature.id}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
                    >
                        {/* Visual Side - First on mobile */}
                        <motion.div
                            className="relative order-first lg:order-last"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                        >
                            <FeatureVisual featureId={feature.id} />
                        </motion.div>

                        {/* Content Side */}
                        <motion.div
                            className="space-y-6"
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                        >
                            {/* Feature badge */}
                            <motion.div
                                variants={fadeInUp}
                                className="inline-flex items-center gap-3"
                            >
                                <motion.div
                                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <feature.icon className="w-6 h-6 text-primary" />
                                </motion.div>
                                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-sm">
                                    <span className="font-bold text-primary">0{feature.number}</span>
                                    <span className="text-muted-foreground">/</span>
                                    <span className="text-muted-foreground">03</span>
                                </div>
                            </motion.div>

                            {/* Title */}
                            <motion.h3
                                variants={fadeInUp}
                                className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight"
                            >
                                {feature.title} <br />
                                <span className="text-primary">{feature.highlight}</span>
                            </motion.h3>

                            {/* Description */}
                            <motion.p
                                variants={fadeInUp}
                                className="text-lg text-muted-foreground leading-relaxed"
                            >
                                {feature.description}
                            </motion.p>

                            {/* Benefits */}
                            <motion.ul
                                variants={staggerContainer}
                                className="space-y-4 pt-2"
                            >
                                {feature.benefits.map((item, i) => (
                                    <motion.li
                                        key={i}
                                        variants={fadeInUp}
                                        whileHover={{ x: 5 }}
                                        className={`flex items-center gap-3 ${
                                            item.highlight ? "text-foreground" : "text-foreground/80"
                                        }`}
                                    >
                                        <motion.div
                                            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                                item.highlight
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-primary/10 text-primary"
                                            }`}
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            <item.icon className="w-5 h-5" />
                                        </motion.div>
                                        <span className={item.highlight ? "font-semibold" : "font-medium"}>
                                            {item.text}
                                        </span>
                                        {item.highlight && (
                                            <motion.span
                                                className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", delay: 0.3 }}
                                            >
                                                Key feature
                                            </motion.span>
                                        )}
                                    </motion.li>
                                ))}
                            </motion.ul>

                            {/* CTA - Consistent text */}
                            <motion.div
                                variants={fadeInUp}
                                className="pt-4"
                            >
                                <EarlyAccessForm>
                                    <Button className="h-12 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold group">
                                        Get Started Free
                                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </EarlyAccessForm>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>

                {/* Progress Dots - Replaces redundant bottom navigation */}
                <motion.div
                    className="flex items-center justify-center gap-2 mt-12"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 }}
                >
                    {features.map((f, index) => (
                        <motion.button
                            key={f.id}
                            onClick={() => handleTabChange(index)}
                            aria-label={`Go to ${f.label}`}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            className="relative"
                        >
                            <motion.div
                                className={`rounded-full transition-colors ${
                                    activeFeature === index
                                        ? "bg-primary"
                                        : "bg-border hover:bg-primary/50"
                                }`}
                                animate={{
                                    width: activeFeature === index ? 32 : 8,
                                    height: 8,
                                }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        </motion.button>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// Feature Visual Components
function FeatureVisual({ featureId }: { featureId: string }) {
    // Get current month dynamically
    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const currentDay = new Date().getDate();

    if (featureId === "ai") {
        return (
            <motion.div
                className="bg-card border-2 border-border rounded-2xl shadow-xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                {/* Header */}
                <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-muted/30">
                    <motion.div
                        className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                        <Sparkles className="w-4 h-4 text-primary" />
                    </motion.div>
                    <span className="font-semibold text-foreground">NovaX AI</span>
                    <div className="ml-auto flex items-center gap-1.5">
                        <motion.div
                            className="w-2 h-2 rounded-full bg-green-500"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <span className="text-xs text-muted-foreground">Ready</span>
                    </div>
                </div>

                {/* Chat */}
                <div className="p-6 space-y-4">
                    {/* User message */}
                    <motion.div
                        className="flex justify-end"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="bg-primary/10 border border-primary/20 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
                            <p className="text-sm text-foreground">Write a hook about productivity tips for remote workers</p>
                        </div>
                    </motion.div>

                    {/* AI response */}
                    <motion.div
                        className="flex justify-start"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="bg-muted border border-border rounded-2xl rounded-tl-sm px-4 py-4 max-w-[90%]">
                            <div className="flex items-center gap-2 mb-3">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                >
                                    <Sparkles className="w-4 h-4 text-primary" />
                                </motion.div>
                                <span className="text-xs font-semibold text-primary">3 options generated</span>
                            </div>

                            {/* Generated hooks */}
                            <div className="space-y-3">
                                <motion.div
                                    className="p-3 bg-background border-2 border-primary/30 rounded-xl shadow-sm"
                                    whileHover={{ borderColor: "hsl(var(--primary))" }}
                                >
                                    <p className="text-sm text-foreground leading-relaxed">
                                        "The biggest lie about remote work?
                                        <br /><br />
                                        That you need a home office to be productive.
                                        <br /><br />
                                        Here's what actually matters 👇"
                                    </p>
                                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-1 px-2 py-0.5 bg-green-500/10 rounded-full">
                                                <Check className="w-3 h-3 text-green-500" />
                                                <span className="text-xs text-green-600 font-medium">8.5/10</span>
                                            </div>
                                        </div>
                                        <motion.button
                                            className="text-xs px-3 py-1.5 bg-primary text-primary-foreground rounded-lg font-medium"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            Use this
                                        </motion.button>
                                    </div>
                                </motion.div>

                                {/* Collapsed options */}
                                <div className="flex gap-2">
                                    <motion.div
                                        className="flex-1 p-2.5 bg-muted/50 border border-border rounded-lg text-center cursor-pointer transition-colors"
                                        whileHover={{ scale: 1.02, borderColor: "hsl(var(--primary) / 0.3)" }}
                                    >
                                        <span className="text-xs text-muted-foreground">Option 2</span>
                                    </motion.div>
                                    <motion.div
                                        className="flex-1 p-2.5 bg-muted/50 border border-border rounded-lg text-center cursor-pointer transition-colors"
                                        whileHover={{ scale: 1.02, borderColor: "hsl(var(--primary) / 0.3)" }}
                                    >
                                        <span className="text-xs text-muted-foreground">Option 3</span>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        );
    }

    if (featureId === "schedule") {
        // Generate dynamic week days
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + 1); // Monday

        const weekDays = Array.from({ length: 7 }, (_, i) => {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + i);
            return date.getDate();
        });

        const postsOnDays = [weekDays[0], weekDays[2], weekDays[4]]; // Mon, Wed, Fri

        return (
            <motion.div
                className="bg-card border-2 border-border rounded-2xl shadow-xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
                    <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-foreground">{currentMonth}</span>
                    </div>
                    <motion.div
                        className="flex items-center gap-2 text-sm"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <span className="text-muted-foreground">3 posts</span>
                        <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-medium">This week</span>
                    </motion.div>
                </div>

                {/* Calendar */}
                <div className="p-6">
                    {/* Day headers */}
                    <div className="grid grid-cols-7 gap-2 mb-3">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                            <motion.div
                                key={day}
                                className="text-center text-xs font-medium text-muted-foreground py-2"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                {day}
                            </motion.div>
                        ))}
                    </div>

                    {/* Calendar grid */}
                    <div className="grid grid-cols-7 gap-2">
                        {weekDays.map((day, index) => {
                            const hasPost = postsOnDays.includes(day);
                            const isToday = day === currentDay;
                            return (
                                <motion.div
                                    key={day}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.1 + index * 0.05 }}
                                    whileHover={{ scale: 1.1 }}
                                    className={`relative p-3 rounded-xl text-center cursor-pointer ${
                                        isToday
                                            ? "bg-primary text-primary-foreground font-bold shadow-lg"
                                            : hasPost
                                            ? "bg-primary/10 border-2 border-primary text-primary font-semibold"
                                            : "bg-muted/30 text-foreground hover:bg-muted/50"
                                    }`}
                                >
                                    {day}
                                    {hasPost && !isToday && (
                                        <motion.div
                                            className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        />
                                    )}
                                    {isToday && hasPost && (
                                        <motion.div
                                            className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center shadow-sm"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", delay: 0.5 }}
                                        >
                                            <Check className="w-2.5 h-2.5 text-white" />
                                        </motion.div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Best time suggestion */}
                    <motion.div
                        className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="flex items-start gap-3">
                            <motion.div
                                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                            >
                                <Target className="w-5 h-5 text-primary" />
                            </motion.div>
                            <div>
                                <p className="font-semibold text-foreground text-sm">Optimal posting time</p>
                                <p className="text-muted-foreground text-sm">
                                    <span className="text-primary font-bold">9:00 AM</span> — 47% more engagement
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        );
    }

    if (featureId === "analytics") {
        return (
            <motion.div
                className="bg-card border-2 border-border rounded-2xl shadow-xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
                    <div className="flex items-center gap-3">
                        <BarChart3 className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-foreground">Analytics</span>
                    </div>
                    <motion.div
                        className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-sm font-medium"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <TrendingUp className="w-4 h-4" />
                        +23% this month
                    </motion.div>
                </div>

                {/* Stats */}
                <div className="p-6">
                    {/* Metric cards */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        {[
                            { label: "Followers", value: "12.4K", change: "+847", positive: true },
                            { label: "Impressions", value: "234K", change: "+18%", positive: true },
                            { label: "Engagement", value: "4.2%", change: "+0.8%", positive: true },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="p-4 bg-muted/30 rounded-xl text-center cursor-pointer"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--muted) / 0.5)" }}
                            >
                                <motion.p
                                    className="text-2xl font-bold text-foreground"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                >
                                    {stat.value}
                                </motion.p>
                                <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                                <motion.p
                                    className={`text-xs font-semibold ${stat.positive ? "text-green-500" : "text-red-500"}`}
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                                >
                                    {stat.change}
                                </motion.p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Chart */}
                    <div className="mb-4">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-foreground">Growth over time</span>
                            <span className="text-xs text-muted-foreground">Last 30 days</span>
                        </div>
                        <div className="h-32 flex items-end gap-1">
                            {[30, 45, 35, 50, 40, 55, 65, 55, 70, 60, 75, 85, 80, 90].map((h, i) => (
                                <motion.div
                                    key={i}
                                    className="flex-1 bg-primary/20 hover:bg-primary/50 rounded-t cursor-pointer"
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 0.5, delay: i * 0.03, ease: "easeOut" }}
                                    whileHover={{ backgroundColor: "hsl(var(--primary) / 0.5)" }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Top post */}
                    <motion.div
                        className="p-4 bg-primary/5 border border-primary/20 rounded-xl cursor-pointer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        whileHover={{ scale: 1.02, borderColor: "hsl(var(--primary) / 0.4)" }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-semibold text-primary">Top performing post</span>
                            <motion.span
                                className="text-xs px-1.5 py-0.5 bg-primary/10 text-primary rounded font-medium"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                This week
                            </motion.span>
                        </div>
                        <p className="text-sm text-foreground line-clamp-2">
                            "Just shipped our biggest update yet. Here's what changed..."
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>2.3K likes</span>
                            <span>847 comments</span>
                            <span>12K impressions</span>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        );
    }

    return null;
}
