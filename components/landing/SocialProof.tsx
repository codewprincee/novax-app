"use client";

import { Shield, Zap, Heart } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const benefits = [
    {
        icon: Zap,
        title: "No bloat",
        description: "Just the features you need. Schedule, write with AI, track what works. That's it.",
    },
    {
        icon: Shield,
        title: "No shady tactics",
        description: "We use official APIs only. No password storage. No automation that could get you banned.",
    },
    {
        icon: Heart,
        title: "No enterprise pricing",
        description: "Built for solo creators and small teams. Not Fortune 500 marketing departments.",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export function SocialProof() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

    return (
        <section
            ref={sectionRef}
            id="why-novax"
            className="py-20 border-y border-border bg-muted/30 relative overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

            <div className="container px-4 md:px-6 mx-auto max-w-5xl relative z-10">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                        Why we're building NovaX
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Most social media tools are bloated, expensive, and built for enterprise teams.
                        We're building something different.
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={benefit.title}
                            variants={itemVariants}
                            transition={{ duration: 0.5 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group p-6 rounded-xl bg-background border border-border text-center hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer"
                        >
                            <motion.div
                                className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all"
                                whileHover={{ rotate: 5 }}
                            >
                                <benefit.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                            </motion.div>
                            <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
                            <p className="text-sm text-muted-foreground">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6, duration: 0.5 }}
                >
                    <p className="text-sm text-muted-foreground">
                        Currently in private beta with{" "}
                        <motion.span
                            className="font-semibold text-foreground"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.8 }}
                        >
                            127 creators
                        </motion.span>.
                        We're shipping fast and listening to every piece of feedback.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
