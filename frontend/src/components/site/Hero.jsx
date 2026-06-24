import React from "react";
import { ChevronDown, Flame, ArrowRight } from "lucide-react";
import { BRAND, IMAGES, waUrl } from "../../lib/brand";
import { useReveal } from "../../hooks/useReveal";
import { Counter } from "./Counter";

const HEADLINE = "COMMIT TO BE FIT";

export const Hero = () => {
    const subRef = useReveal();

    return (
        <section
            id="home"
            data-testid="hero-section"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grain"
        >
            {/* BG image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${IMAGES.hero})` }}
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/85 via-[#0a0a0a]/70 to-[#0a0a0a]" />

            {/* Smoke / particles */}
            <div className="absolute inset-0 pointer-events-none">
                <span className="smoke-particle" style={{ left: "10%", top: "70%", "--dx": "120px", "--dy": "-200px", animationDelay: "0s" }} />
                <span className="smoke-particle" style={{ left: "70%", top: "60%", "--dx": "-140px", "--dy": "-260px", animationDelay: "2s" }} />
                <span className="smoke-particle" style={{ left: "40%", top: "80%", "--dx": "60px", "--dy": "-220px", animationDelay: "4s" }} />
                <span className="smoke-particle" style={{ left: "85%", top: "30%", "--dx": "-80px", "--dy": "-140px", animationDelay: "1s" }} />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p
                    data-testid="hero-eyebrow"
                    className="font-body text-xs sm:text-sm tracking-[0.4em] text-[#f4a261] uppercase mb-6"
                    style={{ opacity: 0, animation: "slam-in 0.8s 2.6s forwards cubic-bezier(0.25,1,0.5,1)" }}
                >
                    Hayathnagar · Rangareddy · Telangana
                </p>

                <h1
                    data-testid="hero-headline"
                    className="font-heading text-white text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-tight"
                >
                    {HEADLINE.split("").map((ch, i) => (
                        <span
                            key={i}
                            className="slam-letter"
                            style={{
                                animationDelay: `${1.8 + i * 0.045}s`,
                                color: ch === " " ? "transparent" : i === 11 ? "#e63946" : undefined,
                            }}
                        >
                            {ch === " " ? "\u00A0" : ch}
                        </span>
                    ))}
                </h1>

                <p
                    ref={subRef}
                    data-testid="hero-subheadline"
                    className="reveal mt-8 font-body text-base sm:text-lg md:text-xl text-[#cccccc] max-w-2xl mx-auto"
                    style={{ transitionDelay: "0.2s" }}
                >
                    Hyderabad&apos;s Most Energetic Gym & Spa Experience.
                    <br className="hidden sm:block" />
                    Train hard. Recover harder.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        data-testid="hero-cta-join"
                        href={waUrl("Hi! I want to JOIN Aman Fitness Gym & Spa. Please share details.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sweep pulse-red group inline-flex items-center gap-2 bg-[#e63946] hover:bg-[#f24855] text-white font-heading tracking-[0.2em] text-base sm:text-lg px-8 py-4 rounded-sm border border-[#e63946]"
                    >
                        <Flame className="w-5 h-5" />
                        JOIN NOW
                    </a>
                    <button
                        data-testid="hero-cta-classes"
                        onClick={() =>
                            document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="btn-sweep group inline-flex items-center gap-2 bg-transparent hover:bg-white/5 text-white font-heading tracking-[0.2em] text-base sm:text-lg px-8 py-4 rounded-sm border border-white/30 hover:border-white"
                    >
                        EXPLORE CLASSES
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Stats bar */}
            <StatsBar />

            {/* Scroll arrow */}
            <button
                data-testid="hero-scroll-arrow"
                onClick={() =>
                    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                }
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white bounce-down"
                aria-label="Scroll down"
            >
                <ChevronDown className="w-8 h-8" />
            </button>
        </section>
    );
};

const StatsBar = () => {
    const ref = useReveal();
    const stats = [
        { label: "Years of Excellence", value: BRAND.yearsInBusiness, suffix: "+", testid: "stat-years" },
        { label: "Happy Members", value: BRAND.membersCount, suffix: "+", testid: "stat-members" },
        { label: "Expert Trainers", value: BRAND.trainersCount, suffix: "+", testid: "stat-trainers" },
        { label: "Programs Offered", value: BRAND.programsCount, suffix: "+", testid: "stat-programs" },
    ];
    return (
        <div
            ref={ref}
            data-testid="stats-bar"
            className="reveal relative z-10 mt-16 sm:mt-20 w-full"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 border-y border-white/10 divide-x divide-white/10">
                    {stats.map((s) => (
                        <div
                            key={s.label}
                            data-testid={s.testid}
                            className="px-4 py-6 sm:py-8 flex flex-col items-center text-center"
                        >
                            <div className="font-heading text-4xl sm:text-5xl md:text-6xl text-white leading-none">
                                <Counter to={s.value} suffix={s.suffix} />
                            </div>
                            <div className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#aaaaaa]">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
