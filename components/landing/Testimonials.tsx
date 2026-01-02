"use client";

import { MessageSquare, ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EarlyAccessForm } from "./EarlyAccessForm";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const betaFeedback = [
    {
        quote: "Finally, a scheduling tool that doesn't feel overwhelming. Set up took 5 minutes and I've already scheduled my first week of posts.",
        author: "Sarah M.",
        role: "Content Creator",
        context: "via in-app survey",
        avatar: "S",
        color: "from-pink-500 to-rose-500",
    },
    {
        quote: "The AI suggestions actually sound like something I'd write. Not generic, not robotic. Really impressed with the quality.",
        author: "Marcus J.",
        role: "Indie Hacker",
        context: "via Discord",
        avatar: "M",
        color: "from-blue-500 to-cyan-500",
    },
    {
        quote: "I was manually posting to LinkedIn every day. Now I batch everything on Sunday and forget about it. Game changer.",
        author: "Alex T.",
        role: "Consultant",
        context: "via email",
        avatar: "A",
        color: "from-amber-500 to-orange-500",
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

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
};

export function Testimonials() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-muted/30 border-b border-border relative overflow-hidden"
            id="testimonials"
        >
            {/* Background decorations */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

            <div className="container mx-auto max-w-6xl px-6 relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4"
                        initial={{ scale: 0.9 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: 0.2 }}
                    >
                        <MessageSquare className="w-4 h-4" />
                        <span>Real feedback from beta users</span>
                    </motion.div>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        What our beta testers say
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        We're in private beta. These are real, unedited responses from our early users.
                        <span className="block mt-2 text-base">No fake 5-star reviews. Just honest feedback.</span>
                    </p>
                </motion.div>

                <motion.div
                    className="grid md:grid-cols-3 gap-6 mb-12"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {betaFeedback.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={cardVariants}
                            transition={{ duration: 0.5 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group relative bg-background border border-border p-8 rounded-2xl hover:border-primary/50 hover:shadow-xl transition-all cursor-pointer"
                        >
                            {/* Quote icon */}
                            <motion.div
                                className="absolute -top-3 -left-3 w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg"
                                initial={{ rotate: -12 }}
                                whileHover={{ rotate: 0, scale: 1.1 }}
                            >
                                <Quote className="w-4 h-4 text-primary-foreground" />
                            </motion.div>

                            <p className="text-foreground leading-relaxed mb-6 mt-2">
                                "{item.quote}"
                            </p>

                            <div className="flex items-center gap-3 pt-4 border-t border-border">
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md`}>
                                    <span className="text-white font-bold text-sm">{item.avatar}</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground text-sm">{item.author}</p>
                                    <p className="text-xs text-muted-foreground">{item.role} • {item.context}</p>
                                </div>
                            </div>

                            {/* Hover glow effect */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    className="text-center p-8 rounded-2xl border-2 border-dashed border-border bg-background/50 hover:border-primary/30 transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6, duration: 0.5 }}
                >
                    <motion.p
                        className="text-lg font-semibold text-foreground mb-2"
                        whileHover={{ scale: 1.02 }}
                    >
                        Want to be featured here?
                    </motion.p>
                    <p className="text-muted-foreground mb-6">
                        Join the beta and help shape the product. We actually read every piece of feedback.
                    </p>
                    <EarlyAccessForm>
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                            Join the Beta
                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </EarlyAccessForm>
                </motion.div>
            </div>
        </section>
    );
}
