import { StarIcon } from "lucide-react";

const testimonials = [
    {
        name: "Sarah K.",
        role: "Marketing Manager",
        avatar: "S",
        text: "Scheduler has saved our team 10+ hours a week. The AI composer is genuinely impressive — it writes content that sounds like us.",
        stars: 5,
        tag: "Marketing",
    },
    {
        name: "Marcus L.",
        role: "Indie Creator",
        avatar: "M",
        text: "I used to dread posting. Now I queue up a whole week of content in 20 minutes. The smart scheduling feature alone is worth it.",
        stars: 5,
        tag: "Creator",
    },
    {
        name: "Priya D.",
        role: "Startup Founder",
        avatar: "P",
        text: "Finally a scheduler that's beautiful AND powerful. The clean dashboard makes it easy to see exactly what's going out and when.",
        stars: 5,
        tag: "Startup",
    },
];

export default function Testimonials() {
    return (
        <section className="py-28 relative overflow-hidden">
            <div className="divider-fade absolute top-0 left-0 right-0" />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-14" data-reveal>
                    <div className="section-label mb-6 mx-auto">
                        <StarIcon className="size-3" />
                        Testimonials
                    </div>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight text-white tracking-tight">
                        Loved by{" "}
                        <span className="text-neutral-500">creators & teams</span>
                    </h2>
                    <p className="mt-5 text-neutral-500 max-w-md mx-auto font-light">
                        Join thousands of people who automate their social media with Scheduler.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            data-reveal
                            data-reveal-delay={String(i + 1)}
                            className="group card-dark rounded-xl p-6 flex flex-col gap-5"
                        >
                            <div className="flex gap-0.5 mb-1">
                                {Array.from({ length: t.stars }).map((_, si) => (
                                    <StarIcon key={si} className="size-3.5 text-neutral-500 fill-neutral-500" />
                                ))}
                            </div>

                            <p className="text-neutral-400 text-sm leading-relaxed flex-1 font-light">"{t.text}"</p>

                            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-600">
                                {t.tag}
                            </span>

                            <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                                <div className="size-9 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-neutral-300 text-xs font-semibold shrink-0">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-white">{t.name}</div>
                                    <div className="text-xs text-neutral-600">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
