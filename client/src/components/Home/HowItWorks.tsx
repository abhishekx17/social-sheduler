import { CheckCircleIcon } from "lucide-react";

const steps = [
    {
        step: "01",
        title: "Connect Your Accounts",
        description: "Link your social profiles in seconds. We support Twitter, LinkedIn, Facebook, and Instagram.",
    },
    {
        step: "02",
        title: "Create or Generate Content",
        description: "Write your own post or let our AI craft a caption and image based on your prompt.",
    },
    {
        step: "03",
        title: "Schedule & Publish",
        description: "Pick a time, select your platforms, and hit schedule. We handle publishing automatically.",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-28 relative overflow-hidden bg-[#0a0a0a]">
            <div className="divider-fade absolute top-0 left-0 right-0" />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-16" data-reveal>
                    <div className="section-label mb-6 mx-auto">
                        <CheckCircleIcon className="size-3" />
                        Simple setup
                    </div>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight text-white tracking-tight">
                        Up and running in{" "}
                        <span className="accent-text">minutes</span>
                    </h2>
                    <p className="mt-5 text-neutral-500 max-w-md mx-auto leading-relaxed font-light">
                        No complicated onboarding, no steep learning curve. Just connect, create, and grow.
                    </p>
                </div>

                <div className="relative">
                    <div className="absolute left-[1.65rem] top-8 bottom-8 w-px bg-neutral-800 hidden sm:block" />

                    <div className="space-y-5">
                        {steps.map((s, i) => (
                            <div key={s.step} data-reveal data-reveal-delay={String(i + 1)} className="group flex gap-5 items-start">
                                <div className="relative shrink-0 size-14 rounded-xl bg-[#111111] border border-white/[0.08] flex items-center justify-center group-hover:border-white/[0.14] transition-colors">
                                    <span className="text-xs font-bold text-neutral-400 group-hover:text-white transition-colors font-mono">
                                        {s.step}
                                    </span>
                                </div>

                                <div className="flex-1 card-dark rounded-xl p-5 sm:p-6">
                                    <h3 className="text-white font-semibold mb-1.5">{s.title}</h3>
                                    <p className="text-neutral-500 text-sm leading-relaxed font-light">{s.description}</p>
                                    <div className="mt-4 h-px bg-white/[0.04] rounded-full overflow-hidden">
                                        <div className="h-full bg-neutral-600 rounded-full w-0 group-hover:w-full transition-all duration-700" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
