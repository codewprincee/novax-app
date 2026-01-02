"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
    Bell,
    Mail,
    Smartphone,
    CheckCircle,
    AlertCircle,
    BarChart3,
    MessageCircle,
    Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface NotificationSetting {
    id: string;
    label: string;
    description: string;
    icon: any;
    enabled: boolean;
    category: "posts" | "engagement" | "system";
}

export function NotificationsSection() {
    const [notifications, setNotifications] = useState<NotificationSetting[]>([
        {
            id: "post_published",
            label: "Post Published",
            description: "When your scheduled post is published",
            icon: CheckCircle,
            enabled: true,
            category: "posts",
        },
        {
            id: "post_failed",
            label: "Post Failed",
            description: "When a post fails to publish",
            icon: AlertCircle,
            enabled: true,
            category: "posts",
        },
        {
            id: "post_scheduled",
            label: "Post Scheduled",
            description: "Confirmation when you schedule a post",
            icon: Zap,
            enabled: false,
            category: "posts",
        },
        {
            id: "weekly_summary",
            label: "Weekly Summary",
            description: "Weekly analytics and performance report",
            icon: BarChart3,
            enabled: true,
            category: "engagement",
        },
        {
            id: "new_mentions",
            label: "New Mentions",
            description: "When someone mentions you",
            icon: MessageCircle,
            enabled: true,
            category: "engagement",
        },
        {
            id: "product_updates",
            label: "Product Updates",
            description: "New features and improvements",
            icon: Bell,
            enabled: false,
            category: "system",
        },
    ]);

    const [emailEnabled, setEmailEnabled] = useState(true);
    const [pushEnabled, setPushEnabled] = useState(false);

    const toggleNotification = (id: string) => {
        setNotifications(prev =>
            prev.map(n =>
                n.id === id ? { ...n, enabled: !n.enabled } : n
            )
        );
        toast.success("Notification preference updated");
    };

    const groupedNotifications = {
        posts: notifications.filter(n => n.category === "posts"),
        engagement: notifications.filter(n => n.category === "engagement"),
        system: notifications.filter(n => n.category === "system"),
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
                <p className="text-muted-foreground mt-1">
                    Choose what you want to be notified about
                </p>
            </div>

            {/* Delivery Methods */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Bell className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Delivery Methods</h3>
                            <p className="text-sm text-muted-foreground">How you want to receive notifications</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                    <Mail className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <Label className="font-medium">Email</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Receive notifications via email
                                    </p>
                                </div>
                            </div>
                            <Switch
                                checked={emailEnabled}
                                onCheckedChange={setEmailEnabled}
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                                    <Smartphone className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <Label className="font-medium">Push Notifications</Label>
                                    <p className="text-xs text-muted-foreground">
                                        Browser push notifications
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-[10px]">Coming Soon</Badge>
                                <Switch
                                    checked={pushEnabled}
                                    onCheckedChange={setPushEnabled}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Post Notifications */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <h3 className="font-semibold mb-1">Post Activity</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Notifications about your scheduled posts
                    </p>

                    <div className="space-y-1">
                        {groupedNotifications.posts.map((notification) => {
                            const Icon = notification.icon;
                            return (
                                <div
                                    key={notification.id}
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "h-9 w-9 rounded-lg flex items-center justify-center",
                                            notification.enabled ? "bg-primary/10" : "bg-muted/50"
                                        )}>
                                            <Icon className={cn(
                                                "h-4 w-4",
                                                notification.enabled ? "text-primary" : "text-muted-foreground"
                                            )} />
                                        </div>
                                        <div>
                                            <Label className="font-medium cursor-pointer">
                                                {notification.label}
                                            </Label>
                                            <p className="text-xs text-muted-foreground">
                                                {notification.description}
                                            </p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={notification.enabled}
                                        onCheckedChange={() => toggleNotification(notification.id)}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Engagement Notifications */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <h3 className="font-semibold mb-1">Engagement</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Stay updated on your social performance
                    </p>

                    <div className="space-y-1">
                        {groupedNotifications.engagement.map((notification) => {
                            const Icon = notification.icon;
                            return (
                                <div
                                    key={notification.id}
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "h-9 w-9 rounded-lg flex items-center justify-center",
                                            notification.enabled ? "bg-primary/10" : "bg-muted/50"
                                        )}>
                                            <Icon className={cn(
                                                "h-4 w-4",
                                                notification.enabled ? "text-primary" : "text-muted-foreground"
                                            )} />
                                        </div>
                                        <div>
                                            <Label className="font-medium cursor-pointer">
                                                {notification.label}
                                            </Label>
                                            <p className="text-xs text-muted-foreground">
                                                {notification.description}
                                            </p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={notification.enabled}
                                        onCheckedChange={() => toggleNotification(notification.id)}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* System Notifications */}
            <Card className="border-border/50">
                <CardContent className="pt-6">
                    <h3 className="font-semibold mb-1">System</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Updates about NovaX
                    </p>

                    <div className="space-y-1">
                        {groupedNotifications.system.map((notification) => {
                            const Icon = notification.icon;
                            return (
                                <div
                                    key={notification.id}
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "h-9 w-9 rounded-lg flex items-center justify-center",
                                            notification.enabled ? "bg-primary/10" : "bg-muted/50"
                                        )}>
                                            <Icon className={cn(
                                                "h-4 w-4",
                                                notification.enabled ? "text-primary" : "text-muted-foreground"
                                            )} />
                                        </div>
                                        <div>
                                            <Label className="font-medium cursor-pointer">
                                                {notification.label}
                                            </Label>
                                            <p className="text-xs text-muted-foreground">
                                                {notification.description}
                                            </p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={notification.enabled}
                                        onCheckedChange={() => toggleNotification(notification.id)}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
