"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight, Play, Zap, Sparkles, Calendar, BarChart3, Clock, Check, ArrowRight, MousePointer2 } from "lucide-react";
import { EarlyAccessForm } from "./EarlyAccessForm";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Animation variants
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
};

const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
};

const slideInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
};

const slideInRight = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0 }
};

// Stagger container
const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

export function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const dashboardRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    // Parallax effect
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"]
    });

    const dashboardY = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const orb1Y = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const orb2Y = useTransform(scrollYProgress, [0, 1], [0, 80]);

    // Animated counter for stats
    const [postCount, setPostCount] = useState(0);
    const [streakCount, setStreakCount] = useState(0);

    useEffect(() => {
        if (isInView) {
            // Animate post count
            const postInterval = setInterval(() => {
                setPostCount(prev => {
                    if (prev >= 8) {
                        clearInterval(postInterval);
                        return 8;
                    }
                    return prev + 1;
                });
            }, 150);

            // Animate streak count
            const streakInterval = setInterval(() => {
                setStreakCount(prev => {
                    if (prev >= 7) {
                        clearInterval(streakInterval);
                        return 7;
                    }
                    return prev + 1;
                });
            }, 200);

            return () => {
                clearInterval(postInterval);
                clearInterval(streakInterval);
            };
        }
    }, [isInView]);

    return (
        <section
            ref={sectionRef}
            className="relative pt-28 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-background"
        >
            {/* Animated Gradient Orbs */}
            <motion.div
                style={{ y: orb1Y }}
                className="absolute top-20 left-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"
            />
            <motion.div
                style={{ y: orb2Y }}
                className="absolute bottom-0 right-[5%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[200px] pointer-events-none" />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

            <div className="container relative z-10 px-4 md:px-6 mx-auto max-w-7xl">
                {/* Content */}
                <motion.div
                    className="text-center max-w-4xl mx-auto"
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {/* Announcement Badge */}
                    <motion.div
                        variants={fadeInUp}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 group cursor-pointer hover:bg-primary/15 transition-colors"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                            Private Beta — 127 creators already inside
                        </span>
                        <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        variants={fadeInUp}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-foreground leading-[1.1]"
                    >
                        Stop posting{" "}
                        <span className="relative">
                            <span className="relative z-10 text-primary">into the void.</span>
                            <motion.span
                                className="absolute -bottom-2 left-0 right-0 h-4 bg-primary/20 rounded-full -z-0"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                            />
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        variants={fadeInUp}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
                    >
                        Schedule smarter. Write faster with AI. Know what actually works.
                        <br className="hidden md:block" />
                        <span className="text-foreground font-medium">The social media tool that doesn't cost $99/month.</span>
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={fadeInUp}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4"
                    >
                        <EarlyAccessForm>
                            <Button
                                size="lg"
                                className="h-14 px-8 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl transition-all shadow-lg hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 group"
                            >
                                Get Early Access
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </EarlyAccessForm>
                        <Link href="#how-it-works">
                            <Button
                                variant="outline"
                                size="lg"
                                className="h-14 px-8 text-base font-semibold bg-background text-foreground border-2 border-border hover:border-primary/50 hover:bg-muted rounded-xl transition-all group"
                            >
                                <Play className="mr-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                                See How It Works
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Trust Line */}
                    <motion.p
                        variants={fadeIn}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-sm text-muted-foreground mb-16"
                    >
                        Free during beta • No credit card required
                    </motion.p>
                </motion.div>

                {/* Dashboard Mockup */}
                <motion.div
                    ref={dashboardRef}
                    style={{ y: dashboardY }}
                    variants={scaleIn}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="relative mx-auto max-w-5xl"
                >
                    {/* Glow Effect Behind Dashboard */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20 rounded-3xl blur-2xl opacity-60" />

                    {/* Main Dashboard */}
                    <div className="relative rounded-2xl border border-border/50 bg-card shadow-2xl overflow-hidden">
                        {/* Modern Top Bar */}
                        <div className="h-12 border-b border-border flex items-center justify-between px-4 bg-muted/30">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-400/80 hover:bg-red-500 transition-colors cursor-pointer" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400/80 hover:bg-yellow-500 transition-colors cursor-pointer" />
                                    <div className="w-3 h-3 rounded-full bg-green-400/80 hover:bg-green-500 transition-colors cursor-pointer" />
                                </div>
                                <div className="hidden sm:flex items-center gap-2 ml-4">
                                    <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                                        <Sparkles className="w-4 h-4 text-primary-foreground" />
                                    </div>
                                    <span className="font-semibold text-foreground text-sm">NovaX</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="px-3 py-1.5 rounded-lg bg-muted text-xs text-muted-foreground font-medium">
                                    app.novax.ai
                                </div>
                            </div>
                        </div>

                        {/* Dashboard Content */}
                        <div className="grid grid-cols-12 min-h-[450px] md:min-h-[500px]">
                            {/* Sidebar - Hidden on mobile */}
                            <motion.div
                                variants={slideInLeft}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="hidden md:flex md:flex-col col-span-3 lg:col-span-2 border-r border-border p-4 bg-muted/20"
                            >
                                {/* New Post Button */}
                                <motion.div
                                    className="h-10 w-full bg-primary rounded-lg flex items-center justify-center gap-2 mb-6 cursor-pointer hover:bg-primary/90 transition-colors shadow-md"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Zap className="w-4 h-4 text-primary-foreground" />
                                    <span className="text-primary-foreground text-sm font-medium">New Post</span>
                                </motion.div>

                                {/* Menu Items */}
                                <div className="space-y-1">
                                    {[
                                        { icon: BarChart3, label: "Dashboard", active: true },
                                        { icon: Calendar, label: "Calendar", active: false },
                                        { icon: Clock, label: "Scheduled", active: false },
                                        { icon: Sparkles, label: "AI Writer", active: false },
                                    ].map((item, i) => (
                                        <motion.div
                                            key={item.label}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.8 + i * 0.1 }}
                                            className={`h-10 w-full rounded-lg px-3 flex items-center gap-2 cursor-pointer transition-colors ${
                                                item.active
                                                    ? "bg-primary/10 text-primary"
                                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                            }`}
                                        >
                                            <item.icon className="w-4 h-4" />
                                            <span className="text-sm font-medium">{item.label}</span>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="flex-1" />

                                {/* User */}
                                <div className="pt-4 border-t border-border flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                                        <span className="text-primary font-semibold text-xs">A</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium text-foreground truncate">Alex</div>
                                        <div className="text-xs text-muted-foreground">Pro Plan</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Main Content */}
                            <motion.div
                                variants={slideInRight}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="col-span-12 md:col-span-9 lg:col-span-10 p-4 md:p-6 bg-background/50"
                            >
                                {/* Header */}
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg md:text-xl font-bold text-foreground">Good morning, Alex</h3>
                                            <motion.div
                                                className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/10"
                                                animate={{ scale: [1, 1.05, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            >
                                                <span className="text-orange-500 text-xs font-bold">🔥 {streakCount}</span>
                                            </motion.div>
                                        </div>
                                        <p className="text-muted-foreground text-sm mt-0.5">Let's create something great today</p>
                                    </div>
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="h-10 px-4 bg-primary rounded-lg flex items-center gap-2 cursor-pointer hover:bg-primary/90 transition-colors shadow-md self-start"
                                    >
                                        <Zap className="w-4 h-4 text-primary-foreground" />
                                        <span className="text-primary-foreground text-sm font-medium">Create Post</span>
                                    </motion.div>
                                </div>

                                {/* Stats Cards */}
                                <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6">
                                    {[
                                        { title: "Drafts", count: "3", subtitle: "waiting", color: "bg-muted/50", delay: 0.9 },
                                        { title: "Today", count: "2", subtitle: "to post", color: "bg-primary/10", delay: 1.0 },
                                        { title: "This Week", count: postCount.toString(), subtitle: "scheduled", color: "bg-green-500/10", delay: 1.1 },
                                    ].map((card) => (
                                        <motion.div
                                            key={card.title}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: card.delay }}
                                            whileHover={{ scale: 1.02, y: -2 }}
                                            className={`p-3 md:p-4 rounded-xl ${card.color} border border-border cursor-pointer transition-shadow hover:shadow-md`}
                                        >
                                            <p className="text-2xl md:text-3xl font-bold text-foreground">{card.count}</p>
                                            <p className="text-muted-foreground text-xs md:text-sm">
                                                <span className="text-foreground/80 font-medium">{card.title}</span> {card.subtitle}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Two Column Layout */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    {/* Next Up */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1.2 }}
                                        className="p-4 rounded-xl bg-muted/30 border border-border"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <p className="text-foreground font-semibold text-sm">Next Up</p>
                                            <span className="text-xs text-muted-foreground">Today</span>
                                        </div>
                                        <div className="space-y-2">
                                            {[
                                                { time: "9:00 AM", platform: "X", color: "bg-black" },
                                                { time: "2:00 PM", platform: "in", color: "bg-[#0A66C2]" },
                                            ].map((post, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 1.3 + i * 0.1 }}
                                                    whileHover={{ x: 4 }}
                                                    className="flex items-center gap-3 p-2.5 rounded-lg bg-background border border-border cursor-pointer hover:border-primary/30 transition-colors"
                                                >
                                                    <div className={`w-8 h-8 rounded-lg ${post.color} flex items-center justify-center`}>
                                                        <span className="text-white text-xs font-bold">{post.platform}</span>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="h-2.5 w-32 bg-muted rounded" />
                                                        <div className="h-2 w-20 bg-muted/50 rounded mt-1.5" />
                                                    </div>
                                                    <span className="text-xs text-muted-foreground font-medium">{post.time}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>

                                    {/* Activity Chart */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1.3 }}
                                        className="p-4 rounded-xl bg-muted/30 border border-border"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <p className="text-foreground font-semibold text-sm">This Week</p>
                                            <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
                                                <Check className="w-3 h-3" />
                                                On track
                                            </div>
                                        </div>
                                        <div className="h-24 flex items-end justify-between gap-1.5">
                                            {[40, 65, 45, 80, 60, 90, 30].map((h, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ height: 0 }}
                                                    animate={{ height: `${h}%` }}
                                                    transition={{ delay: 1.4 + i * 0.05, duration: 0.5 }}
                                                    className={`flex-1 rounded-t-md transition-colors cursor-pointer ${
                                                        i === 5 ? "bg-primary" : "bg-primary/30 hover:bg-primary/50"
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                        <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-medium">
                                            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                                                <span key={day} className={i === 5 ? "text-primary" : ""}>{day}</span>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                        initial={{ opacity: 0, x: 20, y: -20 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.5 }}
                        className="absolute -top-4 -right-4 md:top-8 md:-right-8 z-20"
                    >
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-background border border-border rounded-xl p-3 shadow-xl"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                                    <Check className="w-4 h-4 text-green-500" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-foreground">Posted!</p>
                                    <p className="text-[10px] text-muted-foreground">Just now</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20, y: 20 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 1.7, duration: 0.5 }}
                        className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 z-20"
                    >
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="bg-background border border-border rounded-xl p-3 shadow-xl"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Sparkles className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-foreground">AI generated 3 hooks</p>
                                    <p className="text-[10px] text-muted-foreground">Click to view</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Cursor Animation */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2 }}
                        className="absolute top-1/3 right-1/4 hidden lg:block z-30 pointer-events-none"
                    >
                        <motion.div
                            animate={{
                                x: [0, 30, 60, 60, 0],
                                y: [0, 20, 20, 50, 0]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                                times: [0, 0.25, 0.5, 0.75, 1]
                            }}
                        >
                            <MousePointer2 className="w-5 h-5 text-primary fill-primary" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Founder Note */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.8, duration: 0.6 }}
                    className="mt-20 pt-10 border-t border-border"
                >
                    <div className="max-w-xl mx-auto text-center">
                        <p className="text-muted-foreground mb-4 italic leading-relaxed">
                            "I built NovaX because I was tired of paying Buffer $99/month for features I didn't use.
                            This is the tool I wished existed."
                        </p>
                        <div className="flex items-center justify-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <span className="text-primary font-bold text-sm">P</span>
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-semibold text-foreground">Prince</p>
                                <p className="text-xs text-muted-foreground">Founder, NovaX</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
