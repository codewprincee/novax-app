"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { RefreshCw, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface SyncButtonProps {
    hasConnectedAccounts?: boolean;
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "sm" | "lg" | "icon";
    showText?: boolean;
}

export function SyncButton({
    hasConnectedAccounts = false,
    variant = "outline",
    size = "default",
    showText = true
}: SyncButtonProps) {
    const router = useRouter();
    const [syncing, setSyncing] = useState(false);

    const handleSync = async () => {
        if (!hasConnectedAccounts) {
            toast.error("Connect an account first to sync analytics");
            return;
        }

        setSyncing(true);
        try {
            const result = await api.triggerAnalyticsSync();
            if (result.success) {
                const data = result.data as { twitterConnected?: boolean; tweetsCount?: number; followers?: number } | undefined;
                if (data?.twitterConnected && data.tweetsCount && data.tweetsCount > 0) {
                    toast.success(`Synced ${data.tweetsCount} tweets & ${(data.followers || 0).toLocaleString()} followers`);
                } else if (data?.twitterConnected) {
                    toast.success(`Synced analytics - ${(data.followers || 0).toLocaleString()} followers`);
                } else {
                    toast.success("Analytics synced successfully");
                }
                router.refresh();
            } else {
                toast.error(result.error || "Failed to sync analytics");
            }
        } catch (error) {
            toast.error("Failed to sync analytics");
        } finally {
            setSyncing(false);
        }
    };

    return (
        <Button
            variant={variant}
            size={size}
            onClick={handleSync}
            disabled={syncing || !hasConnectedAccounts}
            title={!hasConnectedAccounts ? "Connect an account to sync" : "Sync analytics"}
        >
            {syncing ? (
                <>
                    <Loader2 className={`h-4 w-4 animate-spin ${showText ? "mr-2" : ""}`} />
                    {showText && "Syncing..."}
                </>
            ) : (
                <>
                    <RefreshCw className={`h-4 w-4 ${showText ? "mr-2" : ""}`} />
                    {showText && "Sync"}
                </>
            )}
        </Button>
    );
}
