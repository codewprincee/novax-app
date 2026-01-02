import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { SocialProof } from "./SocialProof";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { UseCases } from "./UseCases";
import { Stats } from "./Stats";
import { Testimonials } from "./Testimonials";
import { Pricing } from "./Pricing";
import { FAQ } from "./FAQ";
import { CTA } from "./CTA";
import { Footer } from "./Footer";

export function LandingPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            <Navbar />
            <main className="flex-1">
                {/* 1. Hero - Grab attention, state the problem */}
                <Hero />

                {/* 2. SocialProof - Build trust immediately (why we're different) */}
                <SocialProof />

                {/* 3. Features - Show the solution */}
                <Features />

                {/* 4. HowItWorks - Make it feel easy */}
                <HowItWorks />

                {/* 5. UseCases - Help them self-identify */}
                <UseCases />

                {/* 6. Stats - Social proof with numbers */}
                <Stats />

                {/* 7. Testimonials - Let others sell for you */}
                <Testimonials />

                {/* 8. Pricing - Clear, simple offer */}
                <Pricing />

                {/* 9. FAQ - Handle objections */}
                <FAQ />

                {/* 10. CTA - Final push */}
                <CTA />
            </main>
            <Footer />
        </div>
    );
}
