"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Users, Sparkles } from "lucide-react";
import { EarlyAccessForm } from "./EarlyAccessForm";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function CTA() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-muted/30 relative overflow-hidden"
        >
            {/* Animated gradient orbs */}
            <motion.div
                className="absolute top-0 left-1/4 w-64 h-64 bg-primary/15 rounded-full blur-3xl pointer-events-none"
                animate={{
                    y: [0, -20, 0],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none"
                animate={{
                    y: [0, 20, 0],
                    opacity: [0.5, 0.7, 0.5],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            <div className="container mx-auto max-w-4xl px-6 relative z-10">
                <motion.div
                    className="relative rounded-2xl text-center p-10 md:p-16 border-2 border-primary/30 bg-background overflow-hidden"
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    {/* Subtle grid background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />

                    {/* Floating sparkles */}
                    <motion.div
                        className="absolute top-8 left-8"
                        animate={{ rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <Sparkles className="w-6 h-6 text-primary/30" />
                    </motion.div>
                    <motion.div
                        className="absolute bottom-8 right-8"
                        animate={{ rotate: [0, -15, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                    >
                        <Sparkles className="w-8 h-8 text-primary/20" />
                    </motion.div>

                    <div className="relative z-10">
                        {/* Headline */}
                        <motion.h2
                            className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            Ready to stop <br className="hidden md:block" />
                            <span className="text-primary">overthinking social media?</span>
                        </motion.h2>

                        {/* Subheadline */}
                        <motion.p
                            className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            Join 127 creators who batch their content in 30 minutes
                            and forget about social media for the rest of the week.
                        </motion.p>

                        {/* CTA Button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        >
                            <EarlyAccessForm>
                                <motion.div
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button
                                        size="lg"
                                        className="h-14 px-10 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-primary/25 transition-all text-base group"
                                    >
                                        Get Free Beta Access
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </motion.div>
                            </EarlyAccessForm>
                        </motion.div>

                        {/* Trust elements */}
                        <motion.div
                            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.5, duration: 0.5 }}
                        >
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-primary" />
                                <span>No credit card required</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-primary" />
                                <span>127 creators in beta</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
