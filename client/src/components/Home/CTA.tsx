import { Link } from "react-router-dom";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div
                    data-reveal
                    className="relative rounded-2xl overflow-hidden p-12 sm:p-16 text-center border border-white/[0.08] bg-[#0c0c0c]"
                >
                    <div className="relative">
                        <div className="mb-6 section-label mx-auto">
                            <SparklesIcon className="size-3.5" />
                            Ready to grow?
                        </div>

                        <h2 className="font-display text-4xl sm:text-5xl leading-tight font-bold text-white tracking-tight">
                            Automate your social
                            <br />
                            <span className="accent-text">media today</span>
                        </h2>

                        <p className="mt-5 text-neutral-500 max-w-md mx-auto text-base leading-relaxed font-light">
                            Join thousands of creators and marketers who trust Scheduler to grow their audience on autopilot.
                        </p>

                        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link
                                to="/login"
                                className="btn-primary rounded-full font-semibold inline-flex items-center gap-2 text-sm px-8 py-3.5 w-full sm:w-auto justify-center"
                            >
                                Get Started Free <ArrowRightIcon className="size-4" />
                            </Link>
                            <a
                                href="#pricing"
                                className="btn-ghost rounded-full font-medium inline-flex items-center gap-2 text-sm px-8 py-3.5 w-full sm:w-auto justify-center"
                            >
                                View Pricing
                            </a>
                        </div>

                        <p className="mt-5 text-xs text-neutral-600 tracking-wide">No credit card required · Cancel anytime</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
