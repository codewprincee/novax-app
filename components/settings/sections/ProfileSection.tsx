"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    User,
    Mail,
    Camera,
    Check,
    Loader2,
    Calendar,
    Shield,
} from "lucide-react";
import { toast } from "sonner";

interface ProfileSectionProps {
    user: {
        id?: string;
        name?: string | null;
        email?: string | null;
        avatar?: string | null;
        createdAt?: string;
    };
}

export function ProfileSection({ user }: ProfileSectionProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [name, setName] = useState(user.name || "");

    const handleSave = async () => {
        setIsSaving(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            toast.success("Profile updated successfully");
            setIsEditing(false);
        } catch (error) {
            toast.error("Failed to update profile");
        } finally {
            setIsSaving(false);
        }
    };

    const memberSince = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
        })
        : "Unknown";

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
                <p className="text-muted-foreground mt-1">
                    Manage your personal information
                </p>
            </div>

            {/* Profile Card */}
            <Card className="border-border/50 overflow-hidden">
                <div className="h-24 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent" />
                <CardContent className="relative pt-0 pb-6">
                    {/* Avatar */}
                    <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 sm:-mt-10">
                        <div className="relative group">
                            {user.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={user.name || "User"}
                                    className="h-24 w-24 rounded-2xl border-4 border-background shadow-lg object-cover"
                                />
                            ) : (
                                <div className="h-24 w-24 rounded-2xl border-4 border-background shadow-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white text-3xl font-bold">
                                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>
                            )}
                            <button className="absolute inset-0 rounded-2xl bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Camera className="h-6 w-6 text-white" />
                            </button>
                        </div>

                        <div className="flex-1 pb-1">
                            <div className="flex items-center gap-2">
                                <h2 className="text-xl font-bold">{user.name || "User"}</h2>
                                <Badge variant="secondary" className="text-xs">Free Plan</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>

                        <Button
                            variant={isEditing ? "default" : "outline"}
                            size="sm"
                            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                            disabled={isSaving}
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Saving...
                                </>
                            ) : isEditing ? (
                                <>
                                    <Check className="h-4 w-4 mr-2" />
                                    Save Changes
                                </>
                            ) : (
                                "Edit Profile"
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Edit Form */}
            {isEditing && (
                <Card className="border-border/50 animate-in slide-in-from-top-4 duration-300">
                    <CardContent className="pt-6 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-medium">
                                Display Name
                            </Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="pl-10"
                                    placeholder="Your name"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm font-medium">
                                Email Address
                            </Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    value={user.email || ""}
                                    disabled
                                    className="pl-10 bg-muted/50"
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Email cannot be changed as it's linked to your Google account
                            </p>
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <Button
                                variant="ghost"
                                onClick={() => {
                                    setIsEditing(false);
                                    setName(user.name || "");
                                }}
                            >
                                Cancel
                            </Button>
                            <Button onClick={handleSave} disabled={isSaving}>
                                {isSaving ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    "Save Changes"
                                )}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Account Info */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <h3 className="text-sm font-semibold mb-4">Account Information</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between py-3 border-b border-border/50">
                            <div className="flex items-center gap-3">
                                <div className="h-9 w-9 rounded-lg bg-muted/50 flex items-center justify-center">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Member Since</p>
                                    <p className="text-xs text-muted-foreground">{memberSince}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-3">
                            <div className="flex items-center gap-3">
                                <div className="h-9 w-9 rounded-lg bg-muted/50 flex items-center justify-center">
                                    <Shield className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Account Status</p>
                                    <p className="text-xs text-muted-foreground">Verified via Google</p>
                                </div>
                            </div>
                            <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                                Active
                            </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
