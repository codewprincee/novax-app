"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const DASHBOARD_THEME_KEY = "dashboard-theme-initialized";

export function DashboardThemeWrapper({ children }: { children: React.ReactNode }) {
    const { setTheme, theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        // Only set dark theme on first dashboard visit
        // After that, respect user's choice
        const hasInitialized = localStorage.getItem(DASHBOARD_THEME_KEY);

        if (!hasInitialized) {
            setTheme("dark");
            localStorage.setItem(DASHBOARD_THEME_KEY, "true");
        }
    }, [mounted, setTheme]);

    return <>{children}</>;
}
