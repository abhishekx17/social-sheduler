import { CalendarDaysIcon, Wand2Icon, Share2Icon, ZapIcon, BarChart3Icon, HashIcon } from "lucide-react";

const features = [
    {
        icon: CalendarDaysIcon,
        title: "Smart Scheduling",
        description: "Queue posts across all platforms with a single click. Set it once and let us handle the rest.",
    },
    {
        icon: Wand2Icon,
        title: "AI Content Generator",
        description: "Generate on-brand captions and stunning images with our built-in AI. Never stare at a blank page again.",
    },
    {
        icon: BarChart3Icon,
        title: "Activity Dashboard",
        description: "Get a bird's eye view of all published posts, scheduled content, and engagement activity in one place.",
    },
    {
        icon: Share2Icon,
        title: "Multi-Platform",
        description: "Connect Twitter, LinkedIn, Facebook, and Instagram. Post everywhere from one unified workspace.",
    },
    {
        icon: ZapIcon,
        title: "Instant Publishing",
        description: "Need to go live now? Publish immediately or schedule for peak engagement times with full timezone support.",
    },
    {
        icon: HashIcon,
        title: "Hashtag Suggestions",
        description: "Get AI-powered hashtag suggestions to reach a wider audience and boost your discoverability.",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-28 relative overflow-hidden">
            <div className="divider-fade absolute top-0 left-0 right-0" />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-16" data-reveal>
                    <div className="section-label mb-6 mx-auto">
                        <ZapIcon className="size-3" />
                        Everything you need
                    </div>
                    <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-white tracking-tight">
                        Automate your entire
                        <br />
                        <span className="text-neutral-500">social media workflow</span>
                    </h2>
                    <p className="mt-5 text-neutral-500 max-w-lg mx-auto leading-relaxed font-light">
                        From content creation to scheduling — Scheduler handles it all so you can focus on what matters most.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {features.map((f, i) => (
                        <div
                            key={f.title}
                            data-reveal
                            data-reveal-delay={String((i % 3) + 1)}
                            className="group card-dark rounded-xl p-6"
                        >
                            <div className="size-10 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-5 group-hover:border-white/[0.12] transition-colors">
                                <f.icon className="size-5 text-neutral-400 group-hover:text-white transition-colors" />
                            </div>

                            <h3 className="text-white font-semibold mb-2 text-[15px]">{f.title}</h3>
                            <p className="text-sm text-neutral-500 leading-relaxed font-light">{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
