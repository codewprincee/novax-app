"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface ConnectAccountButtonProps {
    provider: "twitter" | "linkedin";
}

export function ConnectAccountButton({ provider }: ConnectAccountButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const Icon = provider === "twitter" ? Twitter : Linkedin;
    const providerName = provider === "twitter" ? "Twitter/X" : "LinkedIn";

    const getErrorMessage = (error: any): { title: string; description: string } => {
        const errorMsg = error.message?.toLowerCase() || "";

        if (errorMsg.includes("unauthorized") || errorMsg.includes("token")) {
            return {
                title: "Session expired",
                description: "Please refresh the page and try again."
            };
        }

        if (errorMsg.includes("rate limit") || errorMsg.includes("too many")) {
            return {
                title: "Too many requests",
                description: "Please wait a few minutes and try again."
            };
        }

        if (errorMsg.includes("network") || errorMsg.includes("fetch") || errorMsg.includes("connection")) {
            return {
                title: "Connection failed",
                description: "Check your internet connection and try again."
            };
        }

        if (errorMsg.includes("popup") || errorMsg.includes("blocked")) {
            return {
                title: "Popup blocked",
                description: "Please allow popups for this site and try again."
            };
        }

        return {
            title: `Failed to connect ${providerName}`,
            description: error.message || "Please try again or contact support."
        };
    };

    const handleConnect = async () => {
        setIsLoading(true);
        try {
            if (provider === "twitter") {
                await api.connectTwitter();
            } else {
                await api.connectLinkedIn();
            }
        } catch (error: any) {
            console.error("Connect error:", error);
            const { title, description } = getErrorMessage(error);
            toast.error(title, { description });
            setIsLoading(false);
        }
    };

    return (
        <Button
            type="button"
            onClick={handleConnect}
            className="gap-2"
            disabled={isLoading}
        >
            {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
                <Icon className="h-4 w-4" />
            )}
            {isLoading ? "Connecting..." : "Connect"}
        </Button>
    );
}
