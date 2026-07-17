import { Link } from "react-router-dom";
import { ArrowRightIcon, MenuIcon } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
    const { user } = { user: false };
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={`sticky top-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "bg-[#080808]/80 backdrop-blur-xl border-b border-white/[0.06]"
                    : "bg-transparent border-b border-transparent"
            }`}
        >
            <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between">
                <Link to="/" onClick={() => scrollTo(0, 0)} className="flex items-center gap-1.5 sm:gap-2.5 group">
                    <img src="/logo.svg" alt="logo" className="size-5 sm:size-6 opacity-90" />
                    <span className="text-base sm:text-lg font-display font-semibold text-white tracking-tight">Scheduler</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-500">
                    {["Features", "How it works", "Pricing"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="relative hover:text-white transition-colors duration-300"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                    {user ? (
                        <Link
                            to="/dashboard"
                            className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-medium btn-primary px-3 py-1.5 sm:px-5 sm:py-2 rounded-full whitespace-nowrap"
                        >
                            Dashboard <ArrowRightIcon className="size-3 sm:size-3.5" />
                        </Link>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-sm text-neutral-500 hover:text-white hidden sm:block transition-colors duration-300"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/login"
                                className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-medium btn-primary px-3 py-1.5 sm:px-5 sm:py-2 rounded-full whitespace-nowrap"
                            >
                                Get Started <ArrowRightIcon className="size-3 sm:size-3.5" />
                            </Link>
                        </>
                    )}
                    <button
                        className="md:hidden p-1.5 sm:p-2 rounded-lg text-neutral-500 hover:text-white hover:bg-white/[0.04] transition-colors"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <MenuIcon className="size-4 sm:size-5" />
                    </button>
                </div>
            </div>

            <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-4 pb-4 flex flex-col gap-3 text-sm font-medium text-neutral-400 border-t border-white/[0.06]">
                    {["Features", "How it works", "Pricing"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="py-1.5 hover:text-white transition-colors"
                            onClick={() => setMenuOpen(false)}
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
}
