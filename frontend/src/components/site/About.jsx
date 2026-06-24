import React from "react";
import { Dumbbell, Trophy, Heart } from "lucide-react";
import { IMAGES } from "../../lib/brand";
import { useReveal } from "../../hooks/useReveal";

export const About = () => {
    const left = useReveal();
    const right = useReveal();
    return (
        <section
            id="about"
            data-testid="about-section"
            className="relative py-24 md:py-32 bg-[#0a0a0a] overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div ref={left} className="reveal">
                        <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                            About Us
                        </span>
                        <h2
                            data-testid="about-heading"
                            className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl leading-none text-white"
                        >
                            WE BUILD <span className="text-[#e63946]">CHAMPIONS</span>
                        </h2>
                        <div className="divider-red w-32 mt-6" />
                        <p className="mt-6 font-body text-base sm:text-lg text-[#bbbbbb] leading-relaxed">
                            Aman Fitness Gym & Spa has been Hayathnagar&apos;s go-to destination for
                            fitness transformation since 2020. Founded by{" "}
                            <span className="text-white font-semibold">Aman Panwar</span>, we
                            combine world-class training with a premium spa experience under
                            one roof.
                        </p>
                        <p className="mt-4 font-body text-base text-[#999999] leading-relaxed">
                            From first-time lifters to seasoned athletes — we&apos;ve helped over
                            500 members rewrite what they thought their bodies were capable of.
                        </p>

                        <div className="mt-10 grid sm:grid-cols-3 gap-4">
                            <Badge icon={<Dumbbell className="w-5 h-5" />} label="Expert Coaches" testid="badge-coaches" />
                            <Badge icon={<Trophy className="w-5 h-5" />} label="Proven Results" testid="badge-results" />
                            <Badge icon={<Heart className="w-5 h-5" />} label="Community Driven" testid="badge-community" />
                        </div>
                    </div>

                    <div ref={right} className="reveal relative" style={{ transitionDelay: "0.2s" }}>
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <img
                                src={IMAGES.about}
                                alt="Trainer at Aman Fitness Gym & Spa"
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                        </div>
                        {/* Red accent block */}
                        <div className="hidden md:block absolute -bottom-6 -left-6 w-40 h-40 border-4 border-[#e63946]" />
                        <div className="hidden md:flex absolute -top-6 -right-6 bg-[#e63946] text-white px-6 py-4 font-heading text-3xl tracking-wider">
                            EST. 2020
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Badge = ({ icon, label, testid }) => (
    <div
        data-testid={testid}
        className="flex items-center gap-3 border border-white/10 bg-[#121212] px-4 py-3 hover:border-[#e63946]/60 hover:bg-[#1a1a1a] transition-colors"
    >
        <span className="text-[#e63946]">{icon}</span>
        <span className="font-heading text-sm tracking-[0.18em] text-white">{label}</span>
    </div>
);
