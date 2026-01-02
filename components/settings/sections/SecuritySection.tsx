"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
    Shield,
    Smartphone,
    Monitor,
    MapPin,
    Clock,
    LogOut,
    Key,
    Lock,
    AlertTriangle,
    Check,
    Chrome,
    Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Session {
    id: string;
    device: string;
    browser: string;
    location: string;
    lastActive: string;
    current: boolean;
    icon: "desktop" | "mobile";
}

const SAMPLE_SESSIONS: Session[] = [
    {
        id: "1",
        device: "MacBook Pro",
        browser: "Chrome",
        location: "San Francisco, CA",
        lastActive: "Active now",
        current: true,
        icon: "desktop",
    },
    {
        id: "2",
        device: "iPhone 15",
        browser: "Safari",
        location: "San Francisco, CA",
        lastActive: "2 hours ago",
        current: false,
        icon: "mobile",
    },
    {
        id: "3",
        device: "Windows PC",
        browser: "Firefox",
        location: "New York, NY",
        lastActive: "3 days ago",
        current: false,
        icon: "desktop",
    },
];

export function SecuritySection() {
    const [sessions, setSessions] = useState<Session[]>(SAMPLE_SESSIONS);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
    const [loginAlerts, setLoginAlerts] = useState(true);
    const [sessionTimeout, setSessionTimeout] = useState(true);

    const handleRevokeSession = (sessionId: string) => {
        setSessions(prev => prev.filter(s => s.id !== sessionId));
        toast.success("Session revoked successfully");
    };

    const handleRevokeAllSessions = () => {
        setSessions(prev => prev.filter(s => s.current));
        toast.success("All other sessions revoked");
    };

    const getDeviceIcon = (type: Session["icon"]) => {
        switch (type) {
            case "mobile":
                return Smartphone;
            case "desktop":
            default:
                return Monitor;
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Security</h1>
                <p className="text-muted-foreground mt-1">
                    Manage your account security and sessions
                </p>
            </div>

            {/* Security Status */}
            <Card className="border-border/50 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-500" />
                <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-green-500/10 flex items-center justify-center">
                            <Shield className="h-7 w-7 text-green-600" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <h3 className="text-xl font-bold">Account Security</h3>
                                <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                                    <Check className="h-3 w-3 mr-1" />
                                    Good
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Your account is protected with Google Sign-In
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3 mt-6 pt-6 border-t border-border/50">
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                            <div className="h-9 w-9 rounded-lg bg-green-500/10 flex items-center justify-center">
                                <Check className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">Google SSO</p>
                                <p className="text-xs text-muted-foreground">Enabled</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                            <div className={cn(
                                "h-9 w-9 rounded-lg flex items-center justify-center",
                                twoFactorEnabled ? "bg-green-500/10" : "bg-yellow-500/10"
                            )}>
                                {twoFactorEnabled ? (
                                    <Check className="h-4 w-4 text-green-600" />
                                ) : (
                                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                                )}
                            </div>
                            <div>
                                <p className="text-sm font-medium">2FA</p>
                                <p className="text-xs text-muted-foreground">
                                    {twoFactorEnabled ? "Enabled" : "Not enabled"}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                            <div className="h-9 w-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                <Monitor className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">Sessions</p>
                                <p className="text-xs text-muted-foreground">{sessions.length} active</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Two-Factor Authentication */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Key className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Two-Factor Authentication</h3>
                            <p className="text-sm text-muted-foreground">
                                Add an extra layer of security to your account
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                <Smartphone className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                                <Label className="font-medium">Authenticator App</Label>
                                <p className="text-xs text-muted-foreground">
                                    Use Google Authenticator or similar apps
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            {twoFactorEnabled ? (
                                <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                                    Enabled
                                </Badge>
                            ) : null}
                            <Button
                                variant={twoFactorEnabled ? "outline" : "default"}
                                size="sm"
                                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                            >
                                {twoFactorEnabled ? "Disable" : "Enable"}
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Lock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Security Settings</h3>
                            <p className="text-sm text-muted-foreground">Configure security preferences</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                    <Globe className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <Label className="font-medium">Login Alerts</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Get notified of new sign-ins
                                    </p>
                                </div>
                            </div>
                            <Switch
                                checked={loginAlerts}
                                onCheckedChange={setLoginAlerts}
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                    <Clock className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <Label className="font-medium">Auto Session Timeout</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Automatically log out after 30 days of inactivity
                                    </p>
                                </div>
                            </div>
                            <Switch
                                checked={sessionTimeout}
                                onCheckedChange={setSessionTimeout}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Active Sessions */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Monitor className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Active Sessions</h3>
                                <p className="text-sm text-muted-foreground">
                                    Manage devices where you're signed in
                                </p>
                            </div>
                        </div>
                        {sessions.filter(s => !s.current).length > 0 && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="text-red-600 hover:text-red-700"
                                onClick={handleRevokeAllSessions}
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Sign out all
                            </Button>
                        )}
                    </div>

                    <div className="space-y-3">
                        {sessions.map((session) => {
                            const DeviceIcon = getDeviceIcon(session.icon);
                            return (
                                <div
                                    key={session.id}
                                    className={cn(
                                        "flex items-center justify-between p-4 rounded-xl border transition-colors",
                                        session.current
                                            ? "border-primary/30 bg-primary/5"
                                            : "border-border/50 bg-muted/20"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "h-10 w-10 rounded-lg flex items-center justify-center",
                                            session.current ? "bg-primary/10" : "bg-muted/50"
                                        )}>
                                            <DeviceIcon className={cn(
                                                "h-5 w-5",
                                                session.current ? "text-primary" : "text-muted-foreground"
                                            )} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="font-medium">{session.device}</p>
                                                {session.current && (
                                                    <Badge variant="secondary" className="text-[10px]">
                                                        This device
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <span>{session.browser}</span>
                                                <span>•</span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    {session.location}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className={cn(
                                            "text-xs",
                                            session.current ? "text-green-600" : "text-muted-foreground"
                                        )}>
                                            {session.lastActive}
                                        </span>
                                        {!session.current && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-red-600 hover:text-red-700"
                                                onClick={() => handleRevokeSession(session.id)}
                                            >
                                                Revoke
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
