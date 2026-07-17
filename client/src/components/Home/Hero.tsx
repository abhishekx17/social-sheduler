import { Link } from "react-router-dom";
import { ArrowRightIcon, DotIcon } from "lucide-react";
import SideRays from "./SideRays";

export default function Hero() {
    return (
        <section className="relative overflow-hidden min-h-[92vh] flex flex-col">
            <div className="absolute inset-0 bg-[#080808]" />

            <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none">
                <SideRays
                    speed={2.5}
                    rayColor1="#525252"
                    rayColor2="#a3a3a3"
                    intensity={1.8}
                    spread={2}
                    origin="top-right"
                    tilt={0}
                    saturation={0.6}
                    blend={0.75}
                    falloff={1.6}
                    opacity={1}
                />
            </div>

            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#080808_72%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,#080808_100%)] pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 text-center flex-1 flex flex-col justify-center">
                <div className="animate-fade-in-up section-label mb-8 mx-auto">
                    <span className="relative flex size-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-500 opacity-60" />
                        <span className="relative inline-flex rounded-full size-1.5 bg-neutral-400" />
                    </span>
                    AI-Powered Social Media Automation
                </div>

                <h1 className="animate-fade-in-up delay-100 font-display text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-bold leading-[1.05] tracking-tight text-white">
                    Schedule smarter.
                    <br />
                    <span className="accent-text">Grow faster.</span>
                </h1>

                <p className="animate-fade-in-up delay-200 mt-7 text-neutral-400 text-lg max-w-xl mx-auto leading-relaxed font-light">
                    Create, schedule, and auto-engage across every platform — with AI that writes captions and replies for you.
                </p>

                <div className="animate-fade-in-up delay-300 mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link
                        to="/login"
                        className="btn-primary rounded-full font-semibold inline-flex items-center gap-2 text-sm px-7 py-3.5 w-full sm:w-auto justify-center"
                    >
                        Start for free <ArrowRightIcon className="size-4" />
                    </Link>
                    <a
                        href="#how-it-works"
                        className="btn-ghost rounded-full font-medium inline-flex items-center gap-2 text-sm px-7 py-3.5 w-full sm:w-auto justify-center"
                    >
                        See how it works
                    </a>
                </div>

                <p className="animate-fade-in-up delay-400 mt-5 text-xs text-neutral-600 tracking-wide">
                    No credit card required · Free forever plan
                </p>
            </div>

            <div className="animate-fade-in-up delay-500 relative max-w-4xl mx-auto px-5 sm:px-8 pb-0 w-full">
                <div className="rounded-t-xl overflow-hidden border border-white/[0.08] border-b-0 bg-[#0c0c0c]">
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#111111]">
                        <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                        <div className="flex-1 mx-3 rounded-md h-5 max-w-xs bg-white/[0.03] border border-white/[0.05] flex items-center px-3">
                            <span className="text-[10px] text-neutral-600 font-mono">app.scheduler.io/dashboard</span>
                        </div>
                    </div>

                    <div className="p-5 sm:p-6">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                            {[
                                { val: "12", label: "Scheduled" },
                                { val: "48", label: "Published" },
                                { val: "4", label: "Accounts" },
                                { val: "3", label: "AI Rules" },
                            ].map((s, i) => (
                                <div
                                    key={s.label}
                                    className="rounded-lg p-3.5 bg-white/[0.02] border border-white/[0.05] card-dark"
                                    style={{ animationDelay: `${600 + i * 80}ms` }}
                                >
                                    <div className="text-xl font-semibold tabular-nums text-white">{s.val}</div>
                                    <div className="text-[11px] text-neutral-500 mt-0.5">{s.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-lg p-4 space-y-2.5 bg-white/[0.02] border border-white/[0.05]">
                            <div className="text-[10px] font-medium text-neutral-500 uppercase tracking-[0.15em] mb-2">
                                Recent Activity
                            </div>
                            {[
                                { text: "Post published to LinkedIn & Twitter", time: "2m ago", dot: "text-neutral-500" },
                                { text: "AI replied to 3 comments", time: "15m ago", dot: "text-neutral-400" },
                                { text: "New post scheduled for tomorrow 9am", time: "1h ago", dot: "text-neutral-400" },
                            ].map((item, i) => (
                                <div
                                    key={item.text}
                                    className="flex items-center gap-3 animate-slide-in-left"
                                    style={{ animationDelay: `${800 + i * 100}ms` }}
                                >
                                    <DotIcon className={`size-5 ${item.dot}`} />
                                    <span className="text-sm text-neutral-400 flex-1">{item.text}</span>
                                    <span className="text-[11px] text-neutral-600 shrink-0 tabular-nums">{item.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
