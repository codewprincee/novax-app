"use client";

import { Users, FileText, TrendingUp, CheckCircle2, Zap } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
    {
        icon: Users,
        value: 127,
        displayValue: "127",
        label: "Beta Creators",
        suffix: "+",
        description: "and growing daily",
        isHero: true,
    },
    {
        icon: FileText,
        value: 2400,
        displayValue: "2.4K",
        label: "Posts Scheduled",
        suffix: "",
        description: "and counting",
    },
    {
        icon: Zap,
        value: 2,
        displayValue: "2",
        label: "Platforms",
        suffix: "",
        description: "X + LinkedIn",
        platforms: true,
    },
    {
        icon: TrendingUp,
        value: 0,
        displayValue: "0",
        label: "Missed Posts",
        suffix: "",
        description: "100% reliability",
        isSuccess: true,
    },
];

function useCountUp(end: number, duration: number = 2000, start: boolean = false) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!start) return;

        let startTime: number | null = null;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * end));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, start]);

    return count;
}

function formatNumber(num: number): string {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
};

export function Stats() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

    return (
        <section
            ref={sectionRef}
            className="py-20 bg-muted/30 border-b border-border relative overflow-hidden"
        >
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />

            <div className="container mx-auto max-w-6xl px-6 relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                        Small beta. Big results.
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-md mx-auto">
                        We're keeping the beta intimate so we can actually listen to feedback.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {stats.map((stat, index) => (
                        <StatCard
                            key={stat.label}
                            stat={stat}
                            index={index}
                            isVisible={isInView}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function StatCard({
    stat,
    index,
    isVisible,
}: {
    stat: typeof stats[0];
    index: number;
    isVisible: boolean;
}) {
    const count = useCountUp(stat.value, 2000, isVisible);
    const displayCount = stat.value >= 1000 ? formatNumber(count) : count.toString();

    return (
        <motion.div
            variants={cardVariants}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`group relative p-6 md:p-8 rounded-2xl border-2 transition-all cursor-pointer ${
                stat.isHero
                    ? "bg-primary/5 border-primary col-span-2 lg:col-span-1"
                    : "bg-background border-border hover:border-primary/50 hover:shadow-lg"
            }`}
        >
            {/* Glow effect */}
            <div className={`absolute inset-0 rounded-2xl transition-opacity duration-300 -z-10 ${
                stat.isHero
                    ? "bg-primary/10 opacity-100"
                    : "bg-primary/5 opacity-0 group-hover:opacity-100"
            }`} />

            {/* Icon */}
            <motion.div
                className={`mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ${
                    stat.isHero
                        ? "bg-primary text-primary-foreground"
                        : stat.isSuccess
                        ? "bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white"
                        : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                }`}
                whileHover={{ scale: 1.1, rotate: 5 }}
            >
                <stat.icon className="w-6 h-6" />
            </motion.div>

            {/* Value */}
            <div className="mb-1 flex items-baseline gap-1">
                <motion.span
                    className={`font-extrabold tracking-tight ${
                        stat.isHero
                            ? "text-4xl md:text-5xl text-primary"
                            : "text-3xl md:text-4xl text-foreground"
                    }`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    {stat.platforms ? stat.displayValue : displayCount}
                </motion.span>
                {stat.suffix && (
                    <span className={`font-bold ${
                        stat.isHero ? "text-2xl text-primary" : "text-xl text-primary"
                    }`}>
                        {stat.suffix}
                    </span>
                )}
            </div>

            {/* Label */}
            <p className="text-sm font-semibold text-foreground mb-1">
                {stat.label}
            </p>

            {/* Description */}
            {stat.platforms ? (
                <div className="flex items-center gap-2 mt-2">
                    <motion.div
                        className="w-6 h-6 rounded bg-black flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                    >
                        <span className="text-white text-xs font-bold">𝕏</span>
                    </motion.div>
                    <motion.div
                        className="w-6 h-6 rounded bg-[#0A66C2] flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                    >
                        <span className="text-white text-[10px] font-bold">in</span>
                    </motion.div>
                    <span className="text-xs text-muted-foreground ml-1">More soon</span>
                </div>
            ) : stat.isSuccess ? (
                <div className="flex items-center gap-1.5 mt-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-medium text-green-600">{stat.description}</span>
                </div>
            ) : (
                <p className="text-xs text-muted-foreground">{stat.description}</p>
            )}

            {/* Hero badge */}
            {stat.isHero && (
                <motion.div
                    className="absolute top-4 right-4"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">
                        Growing
                    </span>
                </motion.div>
            )}
        </motion.div>
    );
}
