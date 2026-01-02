import { Play, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
    "AI-powered content scheduling",
    "Multi-platform publishing",
    "Real-time analytics dashboard",
    "Team collaboration tools",
];

export function VideoDemo() {
    return (
        <section className="py-24 bg-muted/30 border-b border-border">
            <div className="container mx-auto max-w-7xl px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Video Player Mockup */}
                    <div className="relative group">
                        <div className="relative rounded-2xl overflow-hidden border-2 border-border bg-background shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] group-hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.15)] transition-all duration-300">
                            {/* Video Thumbnail */}
                            <div className="aspect-video bg-orange-500/50 flex items-center justify-center relative">
                                {/* Grid background */}
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

                                {/* Play Button */}
                                <button className="relative z-10 w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all duration-200 border-2 border-black group-hover:scale-110">
                                    <Play className="w-8 h-8 ml-1" fill="currentColor" />
                                </button>

                                {/* Mockup UI Elements */}
                                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                                    <div className="h-1.5 flex-1 bg-primary/20 rounded-full overflow-hidden">
                                        <div className="h-full w-1/3 bg-primary rounded-full" />
                                    </div>
                                    <div className="text-xs font-mono text-muted-foreground">1:24 / 3:45</div>
                                </div>
                            </div>

                            {/* Video Controls Bar */}
                            <div className="h-12 bg-background border-t border-border flex items-center justify-between px-4">
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded bg-muted/50 border border-border" />
                                    <div className="w-8 h-8 rounded bg-muted/50 border border-border" />
                                </div>
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded bg-muted/50 border border-border" />
                                    <div className="w-8 h-8 rounded bg-muted/50 border border-border" />
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-sm shadow-lg border-2 border-black rotate-3">
                            2 min demo
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="space-y-6">
                        <div className="inline-block">
                            <span className="text-sm font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                                Product Demo
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                            See NovaX in action
                        </h2>

                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Watch how easy it is to schedule, manage, and analyze your content across all platforms.
                            Our intuitive interface makes social media management effortless.
                        </p>

                        <ul className="space-y-4">
                            {highlights.map((highlight) => (
                                <li key={highlight} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                                        <Check className="w-4 h-4" />
                                    </div>
                                    <span className="text-foreground font-medium">{highlight}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="pt-4">
                            <Button
                                size="lg"
                                className="h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all border border-black font-semibold"
                            >
                                Start free trial
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
