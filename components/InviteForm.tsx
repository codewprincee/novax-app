"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Loader2, KeyRound, Sparkles, ArrowRight, LogOut } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

interface InviteFormProps {
    userEmail?: string;
}

export function InviteForm({ userEmail }: InviteFormProps) {
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);
    const { signOut } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!code.trim()) {
            toast.error("Please enter an invite code");
            return;
        }

        setLoading(true);
        try {
            const result = await api.verifyInviteCode(code);

            if (result.success) {
                toast.success("Welcome to NovaX!");
                // Use hard redirect to ensure server state is refreshed
                window.location.href = "/dashboard";
            } else {
                toast.error(result.error || "Invalid invite code");
                setLoading(false);
            }
        } catch (error) {
            toast.error("Failed to verify code. Please try again.");
            setLoading(false);
        }
    };

    const handleSignOut = async () => {
        await signOut();
        window.location.href = "/";
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6 relative">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="w-full max-w-md relative z-10">
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="h-12 w-12 bg-primary flex items-center justify-center rounded-sm">
                            <span className="font-bold text-white text-2xl">N</span>
                        </div>
                        <span className="text-2xl font-bold text-foreground">NovaX</span>
                        <span className="px-2 py-0.5 text-xs font-bold bg-primary text-primary-foreground rounded border border-black uppercase">
                            Beta
                        </span>
                    </Link>
                </div>

                <Card className="border-2 border-border shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] bg-background">
                    <CardHeader className="text-center space-y-2 pb-6">
                        <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-2">
                            <KeyRound className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
                            Enter Invite Code
                        </CardTitle>
                        <CardDescription className="text-base text-muted-foreground">
                            NovaX is currently in private beta. Enter your invite code to access the platform.
                        </CardDescription>
                        {userEmail && (
                            <p className="text-sm text-muted-foreground">
                                Signed in as <span className="font-medium text-foreground">{userEmail}</span>
                            </p>
                        )}
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="code" className="font-semibold">
                                    Invite Code
                                </Label>
                                <Input
                                    id="code"
                                    placeholder="Enter your invite code"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                                    className="border-2 border-black focus:ring-primary bg-white placeholder:text-gray-400 text-center text-lg font-mono tracking-widest uppercase"
                                    maxLength={20}
                                    disabled={loading}
                                />
                            </div>
                            <Button
                                type="submit"
                                disabled={loading || !code.trim()}
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    <>
                                        Continue to Dashboard
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </>
                                )}
                            </Button>
                        </form>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background px-3 text-muted-foreground font-semibold">
                                    Don&apos;t have a code?
                                </span>
                            </div>
                        </div>

                        <div className="p-4 rounded-lg border border-border bg-muted/30 text-center">
                            <Sparkles className="w-6 h-6 mx-auto text-primary mb-2" />
                            <p className="text-sm text-muted-foreground">
                                Request early access on our{" "}
                                <Link href="/" className="text-primary font-semibold hover:underline">
                                    homepage
                                </Link>{" "}
                                to get an invite code.
                            </p>
                        </div>

                        <Button
                            variant="ghost"
                            onClick={handleSignOut}
                            className="w-full text-muted-foreground hover:text-foreground"
                            disabled={loading}
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Sign out and try a different account
                        </Button>
                    </CardContent>
                </Card>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Need help?{" "}
                    <a href="mailto:support@hyperbrainlabs.com" className="text-primary font-semibold hover:underline">
                        Contact support
                    </a>
                </p>
            </div>
        </div>
    );
}
