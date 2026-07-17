import { Link } from "react-router-dom";

const footerLinks = {
    Product: ["Features", "How it works", "Pricing", "Changelog"],
    Company: ["About", "Blog", "Careers", "Press"],
    Legal: ["Privacy", "Terms", "Security", "Cookies"],
};

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#060606]">
            <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-14">
                    <div className="lg:col-span-2" data-reveal>
                        <Link to="/" onClick={() => scrollTo(0, 0)} className="inline-flex items-center gap-2.5 mb-5">
                            <img src="/logo.svg" alt="logo" className="size-5 opacity-90" />
                            <span className="font-display font-semibold text-lg text-white tracking-tight">Scheduler</span>
                        </Link>
                        <p className="text-sm text-neutral-600 leading-relaxed max-w-xs font-light">
                            The AI-powered social media scheduler that helps creators and teams grow faster with less effort.
                        </p>

                        <div className="flex items-center gap-2.5 mt-6">
                            {[
                                {
                                    href: "#",
                                    svg: (
                                        <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                        </svg>
                                    ),
                                },
                                {
                                    href: "#",
                                    svg: (
                                        <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                        </svg>
                                    ),
                                },
                                {
                                    href: "#",
                                    svg: (
                                        <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                                        </svg>
                                    ),
                                },
                                {
                                    href: "#",
                                    svg: (
                                        <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                        </svg>
                                    ),
                                },
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.href}
                                    className="size-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-neutral-600 hover:text-white hover:border-white/[0.12] transition-all duration-300"
                                >
                                    {item.svg}
                                </a>
                            ))}
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([category, links], ci) => (
                        <div key={category} data-reveal data-reveal-delay={String(ci + 1)}>
                            <div className="text-[10px] font-semibold uppercase tracking-[0.15em] mb-5 text-neutral-500">{category}</div>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-sm text-neutral-600 hover:text-white transition-colors duration-300 font-light">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="divider-fade mb-8" />

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-neutral-700">© {new Date().getFullYear()} Scheduler. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-300">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-300">
                            Terms of Service
                        </a>
                        <Link to="/login" className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-300">
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
