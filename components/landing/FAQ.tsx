"use client";

import { useState, useRef } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "Is NovaX really free during beta?",
        answer: "Yes, 100% free. No credit card required, no hidden fees, no surprise charges. You get full access to all features while we're in beta. When we launch paid plans, beta users lock in 50% off for life as a thank-you.",
    },
    {
        question: "How does the AI writing assistant work?",
        answer: "You tell NovaX what you want to post about, and our AI generates multiple hook options and full post drafts. It learns your writing style over time, so the suggestions sound like you — not a robot. You always have full control to edit or regenerate.",
    },
    {
        question: "Is my account safe? Will I get banned?",
        answer: "We use official APIs from X (Twitter) and LinkedIn. We never ask for your password, and we don't do any sketchy automation that could flag your account. Your credentials are handled via OAuth, the same secure method used by major apps.",
    },
    {
        question: "Who's behind NovaX?",
        answer: "NovaX is built by Prince, a solo founder who was frustrated with paying $99/month for bloated enterprise tools. This is an indie product built with care, not a VC-backed startup chasing growth at all costs. You can reach me directly on Discord or via email.",
    },
    {
        question: "What happens to my scheduled posts if I cancel?",
        answer: "If you decide to leave, all your scheduled posts will still be published as planned until the end of your current period. We don't hold your content hostage. You can also export all your data anytime.",
    },
    {
        question: "Can I schedule threads on X (Twitter)?",
        answer: "Yes! NovaX fully supports thread scheduling. You can preview the entire thread, add images to each tweet, and we handle the posting automatically at your chosen time.",
    },
    {
        question: "Which platforms do you support?",
        answer: "We're launching with X (Twitter) and LinkedIn — the two platforms that matter most for personal brand building. We're adding Instagram, Threads, and Bluesky based on beta user feedback.",
    },
    {
        question: "How do I get help if something breaks?",
        answer: "Join our Discord community for real-time support. As a beta user, you also have direct access to the founder. We typically respond within a few hours, not days.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-background border-b border-border relative overflow-hidden"
            id="faq"
        >
            {/* Background */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

            <div className="container mx-auto max-w-4xl px-6 relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Questions? We've got answers.
                    </h2>
                    <p className="text-muted-foreground">
                        Can't find what you're looking for?{" "}
                        <a href="mailto:hello@novax.ai" className="text-primary hover:underline font-medium">
                            Email us
                        </a>{" "}
                        or{" "}
                        <a href="#" className="text-primary hover:underline font-medium">
                            join our Discord
                        </a>.
                    </p>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                            className={`bg-background border-2 rounded-xl overflow-hidden transition-all duration-300 ${
                                openIndex === i
                                    ? "border-primary shadow-lg shadow-primary/10"
                                    : "border-border hover:border-primary/50"
                            }`}
                        >
                            <motion.button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-6 text-left group"
                                whileTap={{ scale: 0.99 }}
                            >
                                <span className="text-lg font-semibold text-foreground pr-4 group-hover:text-primary transition-colors">
                                    {faq.question}
                                </span>
                                <motion.span
                                    className={`p-2 rounded-full flex-shrink-0 transition-colors ${
                                        openIndex === i
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted text-foreground"
                                    }`}
                                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {openIndex === i ? (
                                        <Minus className="w-4 h-4" />
                                    ) : (
                                        <Plus className="w-4 h-4" />
                                    )}
                                </motion.span>
                            </motion.button>
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6">
                                            <p className="text-muted-foreground leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
