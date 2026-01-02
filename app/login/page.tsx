import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { ArrowLeft, Check, Shield, Zap, BarChart3, Calendar, MessageSquare, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
    const session = await getSession();
    if (session.user) {
        if (session.user.inviteVerified) {
            redirect("/dashboard");
        } else {
            redirect("/invite");
        }
    }

    return (
        <div className="flex min-h-screen bg-background">
            {/* Left Side - Visual Showcase */}
            <div className="hidden lg:flex lg:w-[55%] bg-muted/20 p-8 flex-col relative overflow-hidden">
                {/* Animated Gradient Orbs */}
                <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.02)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

                {/* Logo */}
                <div className="relative z-10">
                    <Link href="/" className="inline-flex items-center gap-2.5 hover:opacity-90 transition-opacity">
                        <Image
                            src="/favicon.svg"
                            alt="NovaX"
                            width={40}
                            height={40}
                            className="shadow-lg"
                        />
                        <span className="text-2xl font-bold text-foreground">NovaX</span>
                    </Link>
                </div>

                {/* Center Content - Dashboard Mockup */}
                <div className="flex-1 flex items-center justify-center relative z-10 py-8">
                    <div className="w-full max-w-2xl">
                        {/* Floating Dashboard Preview */}
                        <div className="relative">
                            {/* Main Dashboard Card */}
                            <div className="bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl p-6 transform hover:scale-[1.02] transition-transform duration-500">
                                {/* Dashboard Header */}
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Welcome back</p>
                                        <h3 className="text-xl font-bold text-foreground">Your Dashboard</h3>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                        <span className="text-sm text-muted-foreground">3 posts scheduled</span>
                                    </div>
                                </div>

                                {/* Stats Row */}
                                <div className="grid grid-cols-3 gap-4 mb-6">
                                    <div className="p-4 rounded-xl bg-muted/50">
                                        <div className="flex items-center gap-2 mb-2">
                                            <BarChart3 className="w-4 h-4 text-primary" />
                                            <span className="text-xs text-muted-foreground">Followers</span>
                                        </div>
                                        <p className="text-2xl font-bold text-foreground">2.4K</p>
                                        <p className="text-xs text-green-500">+12% this week</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-muted/50">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Calendar className="w-4 h-4 text-primary" />
                                            <span className="text-xs text-muted-foreground">Scheduled</span>
                                        </div>
                                        <p className="text-2xl font-bold text-foreground">14</p>
                                        <p className="text-xs text-muted-foreground">posts this week</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-muted/50">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Zap className="w-4 h-4 text-primary" />
                                            <span className="text-xs text-muted-foreground">Engagement</span>
                                        </div>
                                        <p className="text-2xl font-bold text-foreground">4.8%</p>
                                        <p className="text-xs text-green-500">Above average</p>
                                    </div>
                                </div>

                                {/* AI Writing Preview */}
                                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Sparkles className="w-4 h-4 text-primary" />
                                        <span className="text-sm font-medium text-foreground">AI Writing Assistant</span>
                                    </div>
                                    <div className="bg-background rounded-lg p-3 border border-border">
                                        <p className="text-sm text-foreground leading-relaxed">
                                            "The biggest mistake I see founders make?
                                            <br />
                                            <span className="text-muted-foreground">Thinking they need to post every day...</span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 -right-4 bg-background border border-border rounded-xl p-3 shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-green-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-foreground">Posted!</p>
                                        <p className="text-[10px] text-muted-foreground">2 min ago</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -left-4 bg-background border border-border rounded-xl p-3 shadow-lg transform -rotate-2 hover:rotate-0 transition-transform">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <MessageSquare className="w-4 h-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-foreground">47 new comments</p>
                                        <p className="text-[10px] text-muted-foreground">Across 3 posts</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Quote */}
                <div className="relative z-10">
                    <div className="flex items-start gap-4">
                        <div className="flex -space-x-2">
                            {[...Array(3)].map((_, i) => (
                                <div
                                    key={i}
                                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-background flex items-center justify-center shadow-sm"
                                >
                                    <span className="text-sm font-semibold text-primary">
                                        {["S", "M", "J"][i]}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="text-sm text-foreground font-medium leading-relaxed">
                                "Finally, a tool that doesn't overcomplicate things."
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                — Sarah, Content Creator
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
                {/* Back Link */}
                <Link
                    href="/"
                    className="absolute top-6 left-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Home</span>
                </Link>

                <div className="w-full max-w-sm">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex justify-center mb-10">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <Image
                                src="/favicon.svg"
                                alt="NovaX"
                                width={48}
                                height={48}
                                className="shadow-lg"
                            />
                            <span className="text-2xl font-bold text-foreground">NovaX</span>
                        </Link>
                    </div>

                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-600 text-sm font-medium mb-4">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            Free during beta
                        </div>
                        <h1 className="text-3xl font-bold text-foreground mb-2">
                            Welcome to NovaX
                        </h1>
                        <p className="text-muted-foreground">
                            Start scheduling smarter in 2 minutes
                        </p>
                    </div>

                    {/* Google Sign In - Primary CTA */}
                    <div className="space-y-4">
                        <GoogleSignInButton />

                        {/* Trust Signal */}
                        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                            <Shield className="w-3.5 h-3.5" />
                            <span>Secure sign-in with Google OAuth</span>
                        </div>
                    </div>

                    {/* What's Included - Minimal */}
                    <div className="mt-10 pt-8 border-t border-border">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4 text-center">
                            Everything included
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                                <Check className="w-4 h-4 text-green-500 shrink-0" />
                                <span className="text-sm text-foreground">AI Writer</span>
                            </div>
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                                <Check className="w-4 h-4 text-green-500 shrink-0" />
                                <span className="text-sm text-foreground">Scheduling</span>
                            </div>
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                                <Check className="w-4 h-4 text-green-500 shrink-0" />
                                <span className="text-sm text-foreground">Analytics</span>
                            </div>
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                                <Check className="w-4 h-4 text-green-500 shrink-0" />
                                <span className="text-sm text-foreground">X + LinkedIn</span>
                            </div>
                        </div>
                    </div>

                    {/* Beta Incentive */}
                    <div className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 text-center">
                        <p className="text-sm font-semibold text-foreground">
                            Beta users lock in 50% off forever
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            127 creators already joined
                        </p>
                    </div>

                    {/* Legal */}
                    <p className="text-center text-xs text-muted-foreground mt-6">
                        By continuing, you agree to our{" "}
                        <Link href="/terms" className="text-foreground hover:underline">Terms</Link>
                        {" & "}
                        <Link href="/privacy" className="text-foreground hover:underline">Privacy</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
