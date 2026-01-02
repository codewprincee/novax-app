"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

export function LandingThemeWrapper({ children }: { children: React.ReactNode }) {
    const { setTheme, resolvedTheme } = useTheme();

    useEffect(() => {
        // Force light theme on landing page
        if (resolvedTheme !== "light") {
            setTheme("light");
        }
    }, [resolvedTheme, setTheme]);

    return <>{children}</>;
}
