"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    AlertTriangle,
    Trash2,
    Download,
    FileArchive,
    Loader2,
    CheckCircle,
    XCircle,
    AlertCircle,
} from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface DangerZoneSectionProps {
    user: {
        id?: string;
        name?: string | null;
        email?: string | null;
    };
}

export function DangerZoneSection({ user }: DangerZoneSectionProps) {
    const [isExporting, setIsExporting] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteConfirmation, setDeleteConfirmation] = useState("");
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const handleExportData = async () => {
        setIsExporting(true);
        try {
            // Simulate export
            await new Promise(resolve => setTimeout(resolve, 2000));
            toast.success("Export started! You'll receive an email with your data.");
        } catch (error) {
            toast.error("Failed to start export");
        } finally {
            setIsExporting(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (deleteConfirmation !== "DELETE") {
            toast.error("Please type DELETE to confirm");
            return;
        }

        setIsDeleting(true);
        try {
            // Simulate deletion
            await new Promise(resolve => setTimeout(resolve, 2000));
            toast.success("Account deleted. Redirecting...");
            // Would redirect to logout/goodbye page
        } catch (error) {
            toast.error("Failed to delete account");
        } finally {
            setIsDeleting(false);
            setShowDeleteDialog(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-red-600">Danger Zone</h1>
                <p className="text-muted-foreground mt-1">
                    Irreversible actions for your account
                </p>
            </div>

            {/* Warning */}
            <Card className="border-red-500/30 bg-red-500/5">
                <CardContent className="pt-6">
                    <div className="flex gap-3">
                        <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-medium text-red-600">Warning</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Actions in this section are permanent and cannot be undone.
                                Please proceed with caution.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Export Data */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                                <Download className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Export Your Data</h3>
                                <p className="text-sm text-muted-foreground">
                                    Download a copy of all your data including posts, analytics, and settings
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            onClick={handleExportData}
                            disabled={isExporting}
                            className="shrink-0"
                        >
                            {isExporting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Exporting...
                                </>
                            ) : (
                                <>
                                    <FileArchive className="h-4 w-4 mr-2" />
                                    Export Data
                                </>
                            )}
                        </Button>
                    </div>

                    {/* Export includes */}
                    <div className="mt-6 pt-6 border-t border-border/50">
                        <p className="text-sm font-medium mb-3">Export includes:</p>
                        <div className="grid gap-2 sm:grid-cols-2">
                            {[
                                "All scheduled and published posts",
                                "Analytics and performance data",
                                "Account settings and preferences",
                                "Connected social accounts info",
                                "AI training data and brand voice",
                                "Automation rules and templates",
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <CheckCircle className="h-4 w-4 text-green-600" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Clear All Data */}
            <Card className="border-yellow-500/30">
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
                                <AlertCircle className="h-6 w-6 text-yellow-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Clear All Posts</h3>
                                <p className="text-sm text-muted-foreground">
                                    Remove all scheduled and draft posts. Your account and settings will remain.
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            className="text-yellow-600 border-yellow-500/30 hover:bg-yellow-500/10 shrink-0"
                        >
                            Clear Posts
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Delete Account */}
            <Card className="border-red-500/50">
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-red-500/10 flex items-center justify-center">
                                <Trash2 className="h-6 w-6 text-red-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-red-600">Delete Account</h3>
                                <p className="text-sm text-muted-foreground">
                                    Permanently delete your account and all associated data
                                </p>
                            </div>
                        </div>
                        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                            <DialogTrigger asChild>
                                <Button
                                    variant="destructive"
                                    className="shrink-0"
                                >
                                    Delete Account
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2 text-red-600">
                                        <AlertTriangle className="h-5 w-5" />
                                        Delete Account
                                    </DialogTitle>
                                    <DialogDescription className="text-left">
                                        This action is permanent and cannot be undone. All your data will be deleted:
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-4 py-4">
                                    <div className="grid gap-2">
                                        {[
                                            "All posts (scheduled, published, and drafts)",
                                            "Analytics and performance history",
                                            "Connected social media accounts",
                                            "AI training data and preferences",
                                            "Subscription and billing information",
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm">
                                                <XCircle className="h-4 w-4 text-red-600" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="confirm" className="text-sm font-medium">
                                            Type <span className="font-mono text-red-600">DELETE</span> to confirm
                                        </Label>
                                        <Input
                                            id="confirm"
                                            value={deleteConfirmation}
                                            onChange={(e) => setDeleteConfirmation(e.target.value)}
                                            placeholder="Type DELETE"
                                            className="font-mono"
                                        />
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            setShowDeleteDialog(false);
                                            setDeleteConfirmation("");
                                        }}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        onClick={handleDeleteAccount}
                                        disabled={deleteConfirmation !== "DELETE" || isDeleting}
                                    >
                                        {isDeleting ? (
                                            <>
                                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                                Deleting...
                                            </>
                                        ) : (
                                            <>
                                                <Trash2 className="h-4 w-4 mr-2" />
                                                Delete Forever
                                            </>
                                        )}
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>

                    {/* What happens */}
                    <div className="mt-6 pt-6 border-t border-red-500/20">
                        <p className="text-sm font-medium mb-3">What happens when you delete:</p>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-start gap-2">
                                <span className="text-red-500 mt-0.5">•</span>
                                Your account will be immediately deactivated
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-red-500 mt-0.5">•</span>
                                All data will be permanently deleted within 30 days
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-red-500 mt-0.5">•</span>
                                Social media connections will be revoked
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-red-500 mt-0.5">•</span>
                                Any active subscription will be cancelled
                            </li>
                        </ul>
                    </div>
                </CardContent>
            </Card>

            {/* Account Info Footer */}
            <div className="text-center text-xs text-muted-foreground py-4">
                <p>
                    Account: {user.email}
                </p>
                <p className="mt-1">
                    Need help? Contact support at support@novax.app
                </p>
            </div>
        </div>
    );
}
