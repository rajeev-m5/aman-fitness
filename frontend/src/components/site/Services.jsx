import React from "react";
import {
    Dumbbell,
    HeartPulse,
    Sparkles,
    Repeat,
    Music,
    Waves,
    ArrowUpRight,
} from "lucide-react";
import { useReveal } from "../../hooks/useReveal";

const SERVICES = [
    {
        icon: Dumbbell,
        title: "Strength Training",
        desc: "Build raw power with free weights, machines, and guided lifting programs.",
        testid: "service-strength",
    },
    {
        icon: HeartPulse,
        title: "Cardio",
        desc: "Burn fat and boost endurance with our state-of-the-art cardio zone.",
        testid: "service-cardio",
    },
    {
        icon: Sparkles,
        title: "Aerobics",
        desc: "High-energy group aerobics sessions for all fitness levels.",
        testid: "service-aerobics",
    },
    {
        icon: Repeat,
        title: "Cross Training",
        desc: "Functional full-body workouts designed to push your limits.",
        testid: "service-cross",
    },
    {
        icon: Music,
        title: "Dance & Bhangra",
        desc: "Lose weight while having fun — Bollywood, Bhangra & more.",
        testid: "service-dance",
    },
    {
        icon: Waves,
        title: "Spa & Massage",
        desc: "Recover and rejuvenate with our professional spa and massage services.",
        testid: "service-spa",
    },
];

export const Services = () => {
    const head = useReveal();
    return (
        <section
            id="services"
            data-testid="services-grid"
            className="relative py-24 md:py-32 bg-[#0a0a0a]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={head} className="reveal text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                        Our Programs
                    </span>
                    <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                        WHAT WE <span className="text-[#e63946]">OFFER</span>
                    </h2>
                    <div className="divider-red w-40 mt-6 mx-auto" />
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICES.map((s, i) => (
                        <ServiceCard key={s.title} {...s} idx={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ServiceCard = ({ icon: Icon, title, desc, testid, idx }) => {
    const ref = useReveal();
    return (
        <div
            ref={ref}
            data-testid={testid}
            className="reveal service-card group relative p-8 bg-[#121212] border border-white/10 overflow-hidden"
            style={{ transitionDelay: `${0.06 * idx}s` }}
        >
            <div className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-[#e63946] transition-[width] duration-500" />
            <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 flex items-center justify-center bg-[#e63946]/10 border border-[#e63946]/30 text-[#e63946] group-hover:bg-[#e63946] group-hover:text-white transition-colors">
                    <Icon className="w-7 h-7" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-[#e63946] group-hover:rotate-45 transition-all" />
            </div>
            <h3 className="font-heading text-3xl text-white tracking-wide">{title}</h3>
            <p className="mt-3 font-body text-sm text-[#aaaaaa] leading-relaxed">{desc}</p>

            {/* Number tag */}
            <span className="absolute bottom-3 right-4 font-heading text-7xl text-white/[0.04] leading-none select-none">
                0{idx + 1}
            </span>
        </div>
    );
};
