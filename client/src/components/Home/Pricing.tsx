import { CheckIcon, CircleCheckBigIcon, SparklesIcon } from "lucide-react";
import { Link } from "react-router-dom";

const pricingPlans = [
    {
        name: "Starter",
        price: "Free",
        period: "",
        description: "Perfect for creators just getting started with social media automation.",
        features: ["2 social accounts", "10 scheduled posts/month", "AI content (5 credits/mo)", "Basic dashboard"],
        cta: "Get Started Free",
        highlight: false,
        badge: null,
    },
    {
        name: "Pro",
        price: "$29",
        period: "/month",
        description: "Everything you need to grow and automate your social presence.",
        features: ["Unlimited accounts", "Unlimited scheduling", "AI content (200 credits/mo)", "Priority support"],
        cta: "Start 14-day Free Trial",
        highlight: true,
        badge: "Most Popular",
    },
    {
        name: "Agency",
        price: "$79",
        period: "/month",
        description: "For teams and agencies managing multiple brands at scale.",
        features: ["Everything in Pro", "5 team members", "Unlimited AI credits", "Custom AI personas", "Dedicated support"],
        cta: "Contact Sales",
        highlight: false,
        badge: null,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-28 relative overflow-hidden bg-[#0a0a0a]">
            <div className="divider-fade absolute top-0 left-0 right-0" />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-16" data-reveal>
                    <div className="section-label mb-6 mx-auto">
                        <CircleCheckBigIcon className="size-3" />
                        Simple pricing
                    </div>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight text-white tracking-tight">
                        Plans for every stage
                        <br />
                        <span className="accent-text">of growth</span>
                    </h2>
                    <p className="mt-5 text-neutral-500 max-w-md mx-auto font-light">
                        Start free, upgrade when you're ready. Cancel anytime — no hidden fees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    {pricingPlans.map((plan, i) => (
                        <div
                            key={plan.name}
                            data-reveal
                            data-reveal-delay={String(i + 1)}
                            className={`relative rounded-xl p-7 flex flex-col gap-6 transition-all duration-300 ${
                                plan.highlight
                                    ? "bg-white text-[#0a0a0a] border border-white scale-[1.02]"
                                    : "card-dark"
                            }`}
                        >
                            {plan.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0a0a0a] text-white text-[10px] font-semibold px-3 py-1 rounded-full border border-white/[0.12] whitespace-nowrap flex items-center gap-1.5 tracking-wide uppercase">
                                    <SparklesIcon className="size-3 text-neutral-400" />
                                    {plan.badge}
                                </div>
                            )}

                            <div>
                                <div className={`text-[10px] font-semibold uppercase tracking-[0.15em] mb-3 ${plan.highlight ? "text-neutral-500" : "text-neutral-600"}`}>
                                    {plan.name}
                                </div>
                                <div className="flex items-end gap-1">
                                    <span className="text-4xl font-display font-bold">{plan.price}</span>
                                    <span className={`text-sm mb-1.5 ${plan.highlight ? "text-neutral-500" : "text-neutral-600"}`}>
                                        {plan.period}
                                    </span>
                                </div>
                                <p className={`text-sm mt-3 leading-relaxed font-light ${plan.highlight ? "text-neutral-600" : "text-neutral-500"}`}>
                                    {plan.description}
                                </p>
                            </div>

                            <div className={`h-px ${plan.highlight ? "bg-neutral-200" : "bg-white/[0.06]"}`} />

                            <ul className="space-y-3 flex-1">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-center gap-3 text-sm">
                                        <div className={`size-4 rounded-full flex items-center justify-center shrink-0 ${plan.highlight ? "bg-neutral-100" : "bg-white/[0.04]"}`}>
                                            <CheckIcon className={`w-2.5 h-2.5 ${plan.highlight ? "text-neutral-800" : "text-neutral-400"}`} />
                                        </div>
                                        <span className={`font-light ${plan.highlight ? "text-neutral-700" : "text-neutral-400"}`}>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                to="/#"
                                className={`mt-auto text-center font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 ${
                                    plan.highlight
                                        ? "bg-[#0a0a0a] text-white hover:bg-neutral-900"
                                        : "btn-primary"
                                }`}
                            >
                                {plan.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
