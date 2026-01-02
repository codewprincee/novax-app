"use client";

import { Sparkles, Briefcase, Code, Megaphone, Check } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const useCases = [
    {
        icon: Sparkles,
        title: "Solo Creators",
        description: "You're building a personal brand but posting feels like a second job. NovaX lets you batch a week of content in 30 minutes.",
        benefits: [
            "Batch content creation on Sundays",
            "AI writes hooks that sound like you",
            "See which posts actually drive followers",
        ],
        color: "from-pink-500 to-rose-500",
    },
    {
        icon: Code,
        title: "Indie Hackers & Founders",
        description: "You're building in public but struggle to post consistently while shipping. NovaX handles your content while you code.",
        benefits: [
            "Schedule launch announcements in advance",
            "Turn changelogs into engaging threads",
            "Track what resonates with your audience",
        ],
        color: "from-blue-500 to-cyan-500",
    },
    {
        icon: Megaphone,
        title: "Freelancers & Consultants",
        description: "Your LinkedIn presence drives leads, but you're too busy with client work to post. NovaX keeps you visible.",
        benefits: [
            "Stay top-of-mind without daily effort",
            "Repurpose one idea across platforms",
            "Post when your audience is online",
        ],
        color: "from-amber-500 to-orange-500",
    },
    {
        icon: Briefcase,
        title: "Small Agencies",
        description: "You manage social for multiple clients but hate juggling 5 different tools. NovaX keeps everything in one place.",
        benefits: [
            "Manage all clients from one dashboard",
            "Team collaboration (coming soon)",
            "Simple reporting that clients understand",
        ],
        color: "from-purple-500 to-violet-500",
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
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
};

export function UseCases() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-background border-b border-border relative overflow-hidden"
        >
            {/* Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

            <div className="container mx-auto max-w-6xl px-6 relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <motion.p
                        className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                    >
                        Built for people like you
                    </motion.p>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Is NovaX right for you?
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        If you're tired of thinking about social media every day,
                        but know it matters for your growth — you're in the right place.
                    </p>
                </motion.div>

                {/* Use Case Cards */}
                <motion.div
                    className="grid md:grid-cols-2 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {useCases.map((useCase, index) => (
                        <motion.div
                            key={useCase.title}
                            variants={cardVariants}
                            transition={{ duration: 0.5 }}
                            whileHover={{ y: -8, scale: 1.01 }}
                            className="group relative p-8 rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-xl transition-all cursor-pointer overflow-hidden"
                        >
                            {/* Gradient overlay on hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${useCase.color} opacity-0 group-hover:opacity-[0.03] transition-opacity`} />

                            {/* Icon */}
                            <motion.div
                                className={`mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${useCase.color} text-white shadow-lg`}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <useCase.icon className="w-7 h-7" />
                            </motion.div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-foreground mb-3">
                                {useCase.title}
                            </h3>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                {useCase.description}
                            </p>

                            {/* Benefits */}
                            <ul className="space-y-2">
                                {useCase.benefits.map((benefit, i) => (
                                    <motion.li
                                        key={benefit}
                                        className="flex items-start gap-2"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: 0.3 + index * 0.1 + i * 0.05 }}
                                    >
                                        <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Check className="w-3 h-3 text-primary" />
                                        </div>
                                        <span className="text-sm text-foreground">{benefit}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom note */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6, duration: 0.5 }}
                >
                    <p className="text-muted-foreground">
                        Not sure if NovaX is right for you?{" "}
                        <a href="mailto:hello@novax.ai" className="text-primary hover:underline font-medium">
                            Email us
                        </a>{" "}
                        and we'll give you an honest answer.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
