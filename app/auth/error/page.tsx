"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, ArrowLeft, RefreshCw, Loader2 } from "lucide-react";

const errorMessages: Record<string, { title: string; description: string }> = {
    Configuration: {
        title: "Configuration Error",
        description: "There's an issue with the server configuration. Please try again or contact support.",
    },
    AccessDenied: {
        title: "Access Denied",
        description: "You do not have permission to access this resource.",
    },
    Verification: {
        title: "Verification Error",
        description: "The verification link may have expired or already been used.",
    },
    OAuthSignin: {
        title: "OAuth Sign In Error",
        description: "Could not start the sign in process. Please try again.",
    },
    OAuthCallback: {
        title: "OAuth Callback Error",
        description: "Could not complete the sign in process. The session may have expired.",
    },
    OAuthCreateAccount: {
        title: "Account Creation Error",
        description: "Could not create your account. Please try again.",
    },
    EmailCreateAccount: {
        title: "Email Account Error",
        description: "Could not create account with this email.",
    },
    Callback: {
        title: "Callback Error",
        description: "There was an error during the authentication callback.",
    },
    OAuthAccountNotLinked: {
        title: "Account Not Linked",
        description: "This account is already linked to another user.",
    },
    Default: {
        title: "Authentication Error",
        description: "An unexpected error occurred during authentication.",
    },
};

function ErrorContent() {
    const searchParams = useSearchParams();
    const error = searchParams.get("error") || "Default";
    const errorInfo = errorMessages[error] || errorMessages.Default;

    return (
        <Card className="max-w-md w-full border-2 border-border shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
            <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
                    <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <CardTitle className="text-xl font-bold">{errorInfo.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                    {errorInfo.description}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {error === "Configuration" && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
                        <strong>Tip:</strong> This often happens when the OAuth session expires.
                        Please clear your browser cookies for this site and try again.
                    </div>
                )}

                <div className="flex flex-col gap-2">
                    <Button
                        onClick={() => window.location.reload()}
                        className="w-full"
                        variant="outline"
                    >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Try Again
                    </Button>

                    <Link href="/dashboard/settings" className="w-full">
                        <Button className="w-full bg-primary text-primary-foreground">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Settings
                        </Button>
                    </Link>
                </div>

                <p className="text-xs text-center text-muted-foreground pt-4 border-t">
                    Error code: {error}
                </p>
            </CardContent>
        </Card>
    );
}

function LoadingFallback() {
    return (
        <Card className="max-w-md w-full border-2 border-border shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
            <CardContent className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </CardContent>
        </Card>
    );
}

export default function AuthErrorPage() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
            <Suspense fallback={<LoadingFallback />}>
                <ErrorContent />
            </Suspense>
        </div>
    );
}
