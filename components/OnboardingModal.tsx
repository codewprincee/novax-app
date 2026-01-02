"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Twitter, Linkedin, Check, ArrowRight, ArrowLeft, Zap, Clock, Sparkles, Loader2, X } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

interface OnboardingModalProps {
    isNewUser: boolean;
    hasTwitter: boolean;
    hasLinkedIn: boolean;
    userId?: string;
}

export function OnboardingModal({ isNewUser, hasTwitter, hasLinkedIn, userId }: OnboardingModalProps) {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [connectingTwitter, setConnectingTwitter] = useState(false);
    const [connectingLinkedIn, setConnectingLinkedIn] = useState(false);

    const totalSteps = 3;
    const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

    const handleConnectTwitter = async () => {
        setConnectingTwitter(true);
        try {
            await api.connectTwitter();
        } catch (error: any) {
            toast.error(error.message || "Failed to connect Twitter");
            setConnectingTwitter(false);
        }
    };

    const handleConnectLinkedIn = async () => {
        setConnectingLinkedIn(true);
        try {
            await api.connectLinkedIn();
        } catch (error: any) {
            toast.error(error.message || "Failed to connect LinkedIn");
            setConnectingLinkedIn(false);
        }
    };

    useEffect(() => {
        // Use user-specific key for onboarding status
        const onboardingKey = userId ? `onboarding_completed_${userId}` : "onboarding_completed";
        const hasSeenOnboarding = localStorage.getItem(onboardingKey);

        // Show onboarding if:
        // 1. User is new (no connected accounts)
        // 2. This specific user hasn't seen onboarding
        if (isNewUser && !hasSeenOnboarding) {
            // Small delay to avoid flash
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isNewUser, hasTwitter, hasLinkedIn, userId]);

    const completeOnboarding = (redirectToCreate: boolean = false) => {
        const onboardingKey = userId ? `onboarding_completed_${userId}` : "onboarding_completed";
        localStorage.setItem(onboardingKey, "true");
        setIsOpen(false);

        if (redirectToCreate) {
            // Redirect to create page to start first post
            router.push("/dashboard/create");
        }
    };

    const skipOnboarding = () => {
        completeOnboarding(false);
        toast("You can connect accounts anytime from Settings", {
            icon: "💡",
        });
    };

    const steps = [
        {
            title: "Welcome to NovaX!",
            description: "Let's get you set up in just a few steps",
            icon: Zap,
            content: (
                <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg border border-orange-200 dark:border-orange-800">
                        <Sparkles className="h-8 w-8 text-orange-500" />
                        <div>
                            <p className="font-medium">AI-Powered Content</p>
                            <p className="text-sm text-muted-foreground">Generate engaging posts with Claude or Gemini</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700">
                        <Clock className="h-8 w-8 text-slate-600 dark:text-slate-400" />
                        <div>
                            <p className="font-medium">Schedule Posts</p>
                            <p className="text-sm text-muted-foreground">Plan your content for optimal engagement</p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "Connect Your Accounts",
            description: "Link your social media accounts to start posting",
            icon: Twitter,
            content: (
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                                <Twitter className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                            </div>
                            <div>
                                <p className="font-medium">Twitter (X)</p>
                                <p className="text-sm text-muted-foreground">Connect to post tweets</p>
                            </div>
                        </div>
                        {hasTwitter ? (
                            <div className="flex items-center gap-2 text-orange-600">
                                <Check className="h-4 w-4" />
                                <span className="text-sm font-medium">Connected</span>
                            </div>
                        ) : (
                            <Button size="sm" onClick={handleConnectTwitter} disabled={connectingTwitter}>
                                {connectingTwitter ? <Loader2 className="h-4 w-4 animate-spin" /> : "Connect"}
                            </Button>
                        )}
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                                <Linkedin className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                            </div>
                            <div>
                                <p className="font-medium">LinkedIn</p>
                                <p className="text-sm text-muted-foreground">Connect to post updates</p>
                            </div>
                        </div>
                        {hasLinkedIn ? (
                            <div className="flex items-center gap-2 text-orange-600">
                                <Check className="h-4 w-4" />
                                <span className="text-sm font-medium">Connected</span>
                            </div>
                        ) : (
                            <Button size="sm" onClick={handleConnectLinkedIn} disabled={connectingLinkedIn}>
                                {connectingLinkedIn ? <Loader2 className="h-4 w-4 animate-spin" /> : "Connect"}
                            </Button>
                        )}
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                        You can also connect accounts later from Settings
                    </p>
                </div>
            ),
        },
        {
            title: "You're All Set!",
            description: "Start creating amazing content",
            icon: Check,
            content: (
                <div className="space-y-4 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30">
                        <Check className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                        <p className="font-medium text-lg">Ready to go!</p>
                        <p className="text-sm text-muted-foreground mt-1">
                            Let's create your first post with AI
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 pt-2">
                        <Button onClick={() => completeOnboarding(true)} size="lg" className="w-full">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Create Your First Post
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="ghost" onClick={() => completeOnboarding(false)} className="text-muted-foreground">
                            I'll explore first
                        </Button>
                    </div>
                </div>
            ),
        },
    ];

    if (!isOpen) return null;

    const currentStepData = steps[currentStep];
    const StepIcon = currentStepData.icon;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <Card className="w-full max-w-md mx-4 shadow-xl">
                {/* Progress indicator at top */}
                <div className="px-6 pt-6 pb-2">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                            Step {currentStep + 1} of {totalSteps}
                        </span>
                        <span className="text-sm text-muted-foreground">
                            {Math.round(progressPercentage)}%
                        </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                </div>

                <CardHeader className="text-center pb-2 pt-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10">
                        <StepIcon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{currentStepData.title}</CardTitle>
                    <CardDescription>{currentStepData.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {currentStepData.content}

                    {/* Step indicators */}
                    <div className="flex items-center justify-center gap-2 pt-2">
                        {steps.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentStep(index)}
                                className={`h-2 rounded-full transition-all ${index === currentStep
                                    ? "w-6 bg-primary"
                                    : "w-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600"
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Navigation */}
                    {currentStep < steps.length - 1 && (
                        <div className="flex justify-between">
                            <div className="flex gap-2">
                                {currentStep > 0 && (
                                    <Button
                                        variant="outline"
                                        onClick={() => setCurrentStep(currentStep - 1)}
                                    >
                                        <ArrowLeft className="mr-2 h-4 w-4" />
                                        Back
                                    </Button>
                                )}
                                <Button
                                    variant="ghost"
                                    onClick={skipOnboarding}
                                    className="text-muted-foreground"
                                >
                                    Skip
                                </Button>
                            </div>
                            <Button onClick={() => setCurrentStep(currentStep + 1)}>
                                Next
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
