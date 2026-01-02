"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";

interface UpgradeModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    requiredTier?: string;
}

declare global {
    interface Window {
        Razorpay: any;
    }
}

export function UpgradeModal({ open, onOpenChange, requiredTier }: UpgradeModalProps) {
    const { user, refreshUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [plans, setPlans] = useState<any>(null);
    const [processingPlan, setProcessingPlan] = useState<string | null>(null);

    useEffect(() => {
        if (open && !plans) {
            loadPlans();
        }
    }, [open]);

    const loadPlans = async () => {
        try {
            setLoading(true);
            const res = await api.getPlans();
            if (res.success) {
                setPlans(res.data);
            }
        } catch (error) {
            console.error("Failed to load plans", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpgrade = async (planName: string, billingCycle: "monthly" | "yearly" = "monthly") => {
        try {
            setProcessingPlan(planName);

            // 1. Create Order
            const orderRes = await api.createPaymentOrder(planName, billingCycle);

            if (!orderRes.success || !orderRes.data) {
                toast.error(orderRes.error || "Failed to create order");
                setProcessingPlan(null);
                return;
            }

            const { orderId, amount, currency, keyId } = orderRes.data as any;

            // 2. Open Razorpay
            const options = {
                key: keyId,
                amount: amount,
                currency: currency,
                name: "NovaX",
                description: `Upgrade to ${planName} Plan`,
                order_id: orderId,
                handler: async function (response: any) {
                    try {
                        // 3. Verify Payment
                        const verifyRes = await api.verifyPayment({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                        });

                        if (verifyRes.success) {
                            toast.success("Upgrade successful!");
                            await refreshUser();
                            onOpenChange(false);
                        } else {
                            toast.error("Payment verification failed");
                        }
                    } catch (error) {
                        toast.error("Payment verification failed");
                    }
                },
                prefill: {
                    name: user?.name,
                    email: user?.email,
                },
                theme: {
                    color: "#000000",
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

            rzp.on('payment.failed', function (response: any) {
                toast.error("Payment failed: " + response.error.description);
            });

        } catch (error) {
            console.error("Upgrade error:", error);
            toast.error("Something went wrong");
        } finally {
            setProcessingPlan(null);
        }
    };

    const getPlanFeatures = (tier: string) => {
        switch (tier) {
            case 'starter': return ['50 posts/mo', 'Smart scheduling', 'Basic analytics'];
            case 'creator': return ['100 posts/mo', 'Advanced analytics', 'Content templates'];
            case 'pro': return ['500 posts/mo', 'Full AI Suite', 'Priority support'];
            case 'agency': return ['Unlimited posts', 'White-label', '24/7 Support'];
            default: return [];
        }
    };

    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-center">Upgrade Your Plan</DialogTitle>
                        <DialogDescription className="text-center">
                            {requiredTier
                                ? `This feature requires the ${requiredTier} plan or higher.`
                                : "Unlock higher limits and advanced AI features."}
                        </DialogDescription>
                    </DialogHeader>

                    {loading ? (
                        <div className="flex justify-center p-8">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-3 gap-4 mt-4">
                            {/* Manual mapping for now to ensure UI consistency, relying on fetched data for pricing/ids */}
                            {['starter', 'creator', 'pro'].map((tier) => {
                                const planData = plans?.[tier];
                                const price = planData?.pricing?.monthly?.amount || 0;

                                return (
                                    <div key={tier} className={`border rounded-xl p-4 flex flex-col ${tier === 'pro' ? 'border-primary bg-primary/5 ring-1 ring-primary' : ''}`}>
                                        {tier === 'pro' && (
                                            <div className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider text-center">Most Popular</div>
                                        )}
                                        <h3 className="text-xl font-bold capitalize">{tier}</h3>
                                        <div className="mt-2 mb-4">
                                            <span className="text-3xl font-bold">₹{price}</span>
                                            <span className="text-muted-foreground">/mo</span>
                                        </div>

                                        <ul className="space-y-2 mb-6 flex-1 text-sm">
                                            {getPlanFeatures(tier).map((feature, i) => (
                                                <li key={i} className="flex gap-2 items-start">
                                                    <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <Button
                                            className="w-full"
                                            variant={tier === 'pro' ? 'default' : 'outline'}
                                            disabled={!!processingPlan}
                                            onClick={() => handleUpgrade(tier)}
                                        >
                                            {processingPlan === tier ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Upgrade'}
                                        </Button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
