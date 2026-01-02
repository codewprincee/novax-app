import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
    title: "Privacy Policy | NovaX",
    description: "Privacy Policy for NovaX - Social Media Scheduling Platform",
};

export default function PrivacyPolicy() {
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

                <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
                <p className="text-muted-foreground mb-8">
                    Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </p>

                <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Welcome to NovaX (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), a product of HyperBrainLabs. We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our social media scheduling platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>

                        <h3 className="text-lg font-medium mt-4 mb-2">2.1 Information You Provide</h3>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                            <li><strong>Account Information:</strong> Name, email address, and phone number when you request early access or create an account.</li>
                            <li><strong>Social Media Credentials:</strong> OAuth tokens and access credentials for connected social media accounts (Twitter/X, LinkedIn).</li>
                            <li><strong>Content:</strong> Posts, images, and other content you create or schedule through our platform.</li>
                            <li><strong>Communications:</strong> Information you provide when contacting us for support.</li>
                        </ul>

                        <h3 className="text-lg font-medium mt-4 mb-2">2.2 Information Collected Automatically</h3>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                            <li><strong>Usage Data:</strong> How you interact with our platform, features used, and actions taken.</li>
                            <li><strong>Analytics Data:</strong> Social media metrics and performance data from your connected accounts.</li>
                            <li><strong>Device Information:</strong> Browser type, operating system, and device identifiers.</li>
                            <li><strong>Log Data:</strong> IP address, access times, and pages viewed.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
                        <p className="text-muted-foreground mb-4">We use the collected information to:</p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                            <li>Provide, maintain, and improve our services</li>
                            <li>Schedule and publish content to your connected social media accounts</li>
                            <li>Generate analytics and insights about your social media performance</li>
                            <li>Send you updates about our service, including early access notifications</li>
                            <li>Respond to your inquiries and provide customer support</li>
                            <li>Detect, prevent, and address technical issues and security threats</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Data Sharing and Disclosure</h2>
                        <p className="text-muted-foreground mb-4">We do not sell your personal information. We may share your information only in the following circumstances:</p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                            <li><strong>Social Media Platforms:</strong> To publish content and retrieve analytics from your connected accounts (Twitter/X, LinkedIn).</li>
                            <li><strong>Service Providers:</strong> With trusted third-party services that help us operate our platform (hosting, analytics, email services).</li>
                            <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental authority.</li>
                            <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Data Security</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We implement industry-standard security measures to protect your information, including:
                        </p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                            <li>Encryption of data in transit (TLS/SSL) and at rest</li>
                            <li>Secure OAuth 2.0 authentication for social media connections</li>
                            <li>Regular security audits and vulnerability assessments</li>
                            <li>Access controls and authentication requirements for our team</li>
                            <li>Secure cloud infrastructure (Firebase/Google Cloud)</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. Data Retention</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We retain your personal information for as long as your account is active or as needed to provide services. You may request deletion of your data at any time. We will retain and use your information as necessary to comply with legal obligations, resolve disputes, and enforce our agreements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">7. Your Rights and Choices</h2>
                        <p className="text-muted-foreground mb-4">You have the right to:</p>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                            <li><strong>Access:</strong> Request a copy of your personal data</li>
                            <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                            <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                            <li><strong>Portability:</strong> Receive your data in a portable format</li>
                            <li><strong>Disconnect:</strong> Revoke access to connected social media accounts at any time</li>
                            <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">8. Third-Party Services</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our platform integrates with third-party services including Twitter/X and LinkedIn. Your use of these integrations is subject to the respective privacy policies of these platforms. We encourage you to review their privacy policies to understand how they handle your information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">9. Children&apos;s Privacy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            NovaX is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">10. International Data Transfers</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">11. Changes to This Policy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the &quot;Last updated&quot; date. Your continued use of the service after changes constitutes acceptance of the updated policy.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">12. Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have questions about this Privacy Policy or our data practices, please contact us:
                        </p>
                        <div className="mt-4 p-4 bg-muted rounded-lg">
                            <p className="font-semibold">HyperBrainLabs</p>
                            <p className="text-muted-foreground">Email: privacy@hyperbrainlabs.com</p>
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
