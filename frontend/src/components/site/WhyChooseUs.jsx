import React from "react";
import { Users, Star, CalendarRange, Clock } from "lucide-react";
import { IMAGES } from "../../lib/brand";
import { Counter } from "./Counter";
import { useReveal } from "../../hooks/useReveal";

const ITEMS = [
    { icon: Users, value: 500, suffix: "+", label: "Members", testid: "why-members" },
    { icon: Star, value: 4.1, suffix: "★", label: "Rating", testid: "why-rating", decimal: true },
    { icon: CalendarRange, value: 4, suffix: "+ Yrs", label: "Experience", testid: "why-years" },
    { icon: Clock, value: 17, suffix: " hrs", label: "Open Daily (5AM–10PM)", testid: "why-hours" },
];

export const WhyChooseUs = () => {
    const head = useReveal();
    return (
        <section
            data-testid="why-choose-us"
            className="relative py-24 md:py-32 overflow-hidden bg-[#0a0a0a]"
        >
            {/* Parallax background */}
            <div
                className="absolute inset-0 bg-cover bg-fixed bg-center"
                style={{ backgroundImage: `url(${IMAGES.whyParallax})` }}
            />
            <div className="absolute inset-0 bg-[#0a0a0a]/85" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={head} className="reveal text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                        Why Choose Us
                    </span>
                    <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                        THE <span className="text-[#e63946]">REAL DEAL</span>
                    </h2>
                    <p className="mt-6 max-w-2xl mx-auto text-[#bbbbbb] font-body">
                        Real members. Real results. Real community. Here&apos;s what makes us
                        Hayathnagar&apos;s most-loved gym.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {ITEMS.map((it, i) => (
                        <Card key={it.label} {...it} idx={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const Card = ({ icon: Icon, value, suffix, label, testid, decimal, idx }) => {
    const ref = useReveal();
    return (
        <div
            ref={ref}
            data-testid={testid}
            className="reveal relative p-6 sm:p-8 bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-[#e63946]/60 transition-colors"
            style={{ transitionDelay: `${0.08 * idx}s` }}
        >
            <Icon className="w-8 h-8 text-[#e63946]" />
            <div className="mt-6 font-heading text-5xl sm:text-6xl text-white leading-none">
                {decimal ? (
                    <span>{value}{suffix}</span>
                ) : (
                    <Counter to={value} suffix={suffix} />
                )}
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-[#aaaaaa]">
                {label}
            </div>
        </div>
    );
};
