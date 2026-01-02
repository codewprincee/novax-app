"use strict";
import { Twitter, Linkedin } from "lucide-react";

export function Integrations() {
    return (
        <section className="py-16 bg-background border-b border-border">
            <div className="container mx-auto max-w-7xl px-6 text-center">
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-8 block">
                    Integrated with your platforms
                </span>
                <div className="flex justify-center gap-12">
                    <div className="flex items-center gap-3 group">
                        <div className="p-4 bg-background rounded-lg border-2 border-border group-hover:border-primary transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)]">
                            <Linkedin className="w-8 h-8 text-foreground" />
                        </div>
                        <span className="text-lg font-bold text-foreground">LinkedIn</span>
                    </div>
                    <div className="flex items-center gap-3 group">
                        <div className="p-4 bg-background rounded-lg border-2 border-border group-hover:border-primary transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)]">
                            <Twitter className="w-8 h-8 text-foreground" />
                        </div>
                        <span className="text-lg font-bold text-foreground">Twitter / X</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
