import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
    title: "Terms of Service | NovaX",
    description: "Terms of Service for NovaX - Social Media Scheduling Platform",
};

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto max-w-4xl px-6 py-16">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </Link>

                <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
                <p className="text-muted-foreground mb-8">
                    Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </p>

                <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            By accessing or using NovaX (&quot;Service&quot;), a product of HyperBrainLabs (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not access or use the Service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            NovaX is a social media management platform that allows users to:
                        </p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                            <li>Connect and manage multiple social media accounts (Twitter/X, LinkedIn)</li>
                            <li>Create, schedule, and publish content across platforms</li>
                            <li>View analytics and performance metrics</li>
                            <li>Generate content using AI-powered tools</li>
                            <li>Manage posting schedules and automation</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. Eligibility</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            You must be at least 13 years old to use the Service. By using the Service, you represent and warrant that you:
                        </p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                            <li>Are at least 13 years of age</li>
                            <li>Have the legal capacity to enter into these Terms</li>
                            <li>Are not prohibited from using the Service under applicable laws</li>
                            <li>Will comply with these Terms and all applicable laws and regulations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Account Registration</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            To use certain features of the Service, you must create an account. You agree to:
                        </p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                            <li>Provide accurate, current, and complete information</li>
                            <li>Maintain and update your information as needed</li>
                            <li>Keep your account credentials secure and confidential</li>
                            <li>Notify us immediately of any unauthorized access</li>
                            <li>Accept responsibility for all activities under your account</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Acceptable Use</h2>
                        <p className="text-muted-foreground mb-4">You agree NOT to use the Service to:</p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                            <li>Violate any applicable laws, regulations, or third-party rights</li>
                            <li>Post content that is illegal, harmful, threatening, abusive, defamatory, or otherwise objectionable</li>
                            <li>Spam, harass, or send unsolicited communications</li>
                            <li>Impersonate any person or entity</li>
                            <li>Interfere with or disrupt the Service or servers</li>
                            <li>Attempt to gain unauthorized access to any systems or networks</li>
                            <li>Use automated means to access the Service without permission</li>
                            <li>Violate the terms of service of connected social media platforms</li>
                            <li>Engage in any activity that could damage, disable, or impair the Service</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. Social Media Platform Compliance</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            When connecting your social media accounts, you agree to comply with the terms of service and policies of each platform, including but not limited to:
                        </p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                            <li>Twitter/X Terms of Service and Developer Agreement</li>
                            <li>LinkedIn User Agreement and API Terms of Use</li>
                        </ul>
                        <p className="text-muted-foreground leading-relaxed mt-4">
                            We are not responsible for any actions taken by social media platforms against your accounts due to violations of their policies.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">7. Content Ownership and Rights</h2>

                        <h3 className="text-lg font-medium mt-4 mb-2">7.1 Your Content</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            You retain ownership of all content you create, upload, or post through the Service. By using the Service, you grant us a limited, non-exclusive license to use, store, and process your content solely for the purpose of providing the Service.
                        </p>

                        <h3 className="text-lg font-medium mt-4 mb-2">7.2 AI-Generated Content</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Content generated using our AI tools is provided for your use. You are responsible for reviewing and editing AI-generated content before publishing. We do not guarantee the accuracy, appropriateness, or originality of AI-generated content.
                        </p>

                        <h3 className="text-lg font-medium mt-4 mb-2">7.3 Our Content</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            The Service, including its design, features, and functionality, is owned by HyperBrainLabs and is protected by intellectual property laws. You may not copy, modify, distribute, or create derivative works without our written permission.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">8. Beta Service</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            NovaX is currently in beta. During this period:
                        </p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                            <li>The Service is provided &quot;as is&quot; and may contain bugs or errors</li>
                            <li>Features may be added, modified, or removed without notice</li>
                            <li>Service availability may be limited or interrupted</li>
                            <li>We may reset or delete data during the beta period</li>
                            <li>Your feedback helps us improve the Service</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">9. Fees and Payment</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            The Service is currently free during the beta period. We reserve the right to introduce paid features or subscription plans in the future. You will be notified of any pricing changes before they take effect.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">10. Limitation of Liability</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            TO THE MAXIMUM EXTENT PERMITTED BY LAW, HYPERBRAINLABS AND ITS AFFILIATES SHALL NOT BE LIABLE FOR:
                        </p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                            <li>Any indirect, incidental, special, consequential, or punitive damages</li>
                            <li>Loss of profits, data, use, or goodwill</li>
                            <li>Service interruptions or failures</li>
                            <li>Actions taken by social media platforms</li>
                            <li>Content posted by users or third parties</li>
                            <li>Any damages resulting from your use of the Service</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">11. Disclaimer of Warranties</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE. WE DISCLAIM ALL WARRANTIES INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">12. Indemnification</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            You agree to indemnify, defend, and hold harmless HyperBrainLabs and its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including legal fees) arising from your use of the Service, violation of these Terms, or infringement of any third-party rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">13. Termination</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We may suspend or terminate your access to the Service at any time, with or without cause, and with or without notice. You may also terminate your account at any time by disconnecting your social media accounts and contacting us. Upon termination, your right to use the Service ceases immediately.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">14. Changes to Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms and changing the &quot;Last updated&quot; date. Your continued use of the Service after changes constitutes acceptance of the modified Terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">15. Governing Law</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles. Any disputes arising from these Terms or the Service shall be resolved through binding arbitration or in courts of competent jurisdiction.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">16. Severability</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">17. Entire Agreement</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            These Terms, together with our Privacy Policy, constitute the entire agreement between you and HyperBrainLabs regarding the Service and supersede all prior agreements and understandings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">18. Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have questions about these Terms, please contact us:
                        </p>
                        <div className="mt-4 p-4 bg-muted rounded-lg">
                            <p className="font-semibold">HyperBrainLabs</p>
                            <p className="text-muted-foreground">Email: legal@hyperbrainlabs.com</p>
                            <p className="text-muted-foreground">Website: hyperbrainlabs.com</p>
                        </div>
                    </section>
                </div>

                <div className="mt-12 pt-8 border-t border-border">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
