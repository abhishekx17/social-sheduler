import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MailIcon, LockIcon, ArrowRightIcon, User2Icon, SparklesIcon, StarIcon, ArrowLeftIcon } from "lucide-react";

export default function Login() {
    const [loginState, setLoginState] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigate("/dashboard");
        }, 1000);
    };

    return (
        <div className="min-h-screen flex relative overflow-hidden bg-[#080808]">
            <div className="hidden lg:flex flex-1 relative flex-col justify-between p-12 overflow-hidden border-r border-white/[0.06]">
                <Link to="/" className="relative flex items-center gap-2.5 animate-fade-in">
                    <img src="/logo.svg" alt="Logo" className="size-6 opacity-90" />
                    <span className="text-white font-display font-semibold text-lg tracking-tight">Scheduler</span>
                </Link>

                <div className="relative animate-fade-in-up delay-200">
                    <div className="section-label mb-6">
                        <SparklesIcon className="size-3" />
                        AI-Powered
                    </div>
                    <h2 className="text-4xl font-display font-bold text-white leading-tight mb-4 tracking-tight">
                        Grow your audience
                        <br />
                        <span className="accent-text">on autopilot</span>
                    </h2>
                    <p className="text-neutral-500 text-sm leading-relaxed max-w-sm font-light">
                        Schedule posts across all platforms, generate AI-powered captions, and engage your audience automatically.
                    </p>

                    <div className="mt-8 space-y-3">
                        {[
                            "Connect all your social accounts",
                            "AI writes captions for you",
                            "Smart scheduling at peak times",
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-3">
                                <div className="size-4 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center shrink-0">
                                    <svg className="size-2.5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-neutral-500 text-sm font-light">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative grid grid-cols-3 gap-3 animate-fade-in-up delay-400">
                    {[
                        { val: "10k+", label: "Creators" },
                        { val: "2M+", label: "Posts sent" },
                        { val: "4.9", label: "Rating", showStar: true },
                    ].map((stat) => (
                        <div key={stat.label} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                            <div className="text-lg font-display font-bold text-white flex items-center gap-1">
                                {stat.val}
                                {stat.showStar && <StarIcon className="size-3.5 fill-neutral-400 text-neutral-400 inline" />}
                            </div>
                            <div className="text-[11px] text-neutral-600 mt-0.5">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 lg:max-w-lg flex items-center justify-center p-6 sm:p-10 relative">
                <div className="relative w-full max-w-md animate-fade-in-up">
                    <Link to="/" className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
                        <img src="/logo.svg" alt="logo" className="size-6" />
                        <span className="text-lg font-display font-semibold text-white tracking-tight">Scheduler</span>
                    </Link>

                    <div className="mb-8">
                        <h1 className="text-2xl font-display font-bold text-white tracking-tight">
                            {loginState ? "Welcome back" : "Create your account"}
                        </h1>
                        <p className="text-neutral-500 text-sm mt-1.5 font-light">
                            {loginState ? "Sign in to your dashboard and start scheduling." : "Join thousands of creators automating their social media."}
                        </p>
                    </div>

                    <div className="flex bg-white/[0.03] rounded-full p-1 mb-8 border border-white/[0.06]">
                        <button
                            type="button"
                            onClick={() => setLoginState(true)}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                                loginState ? "bg-white text-[#0a0a0a]" : "text-neutral-500 hover:text-white"
                            }`}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => setLoginState(false)}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                                !loginState ? "bg-white text-[#0a0a0a]" : "text-neutral-500 hover:text-white"
                            }`}
                        >
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                        <div className={`overflow-hidden transition-all duration-500 ${!loginState ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
                            <label className="block mb-1.5 font-medium text-neutral-400">Name</label>
                            <div className="relative">
                                <User2Icon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600" />
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full pl-10 pr-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-neutral-700 outline-none focus:border-white/[0.18] transition-all duration-200"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required={!loginState}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block mb-1.5 font-medium text-neutral-400">Email</label>
                            <div className="relative">
                                <MailIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600" />
                                <input
                                    type="email"
                                    required
                                    placeholder="you@company.com"
                                    className="w-full pl-10 pr-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-neutral-700 outline-none focus:border-white/[0.18] transition-all duration-200"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block mb-1.5 font-medium text-neutral-400">Password</label>
                            <div className="relative">
                                <LockIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-neutral-700 outline-none focus:border-white/[0.18] transition-all duration-200"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            {loginState && (
                                <div className="text-right mt-1.5">
                                    <a href="#" className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors">
                                        Forgot password?
                                    </a>
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 px-4 btn-primary rounded-xl text-sm font-semibold transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2.5 mt-2"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Signing in...
                                </span>
                            ) : (
                                <>
                                    {loginState ? "Sign In" : "Create Account"} <ArrowRightIcon className="size-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <Link to="/" className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors duration-300 inline-flex items-center gap-1">
                            <ArrowLeftIcon className="size-3.5" /> Back to home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
