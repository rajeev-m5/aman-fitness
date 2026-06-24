import React, { useState } from "react";
import { Instagram, Award } from "lucide-react";
import { IMAGES } from "../../lib/brand";
import { useReveal } from "../../hooks/useReveal";

const TRAINERS = [
    {
        name: "Aman Panwar",
        specialty: "Founder · Head Coach",
        bio: "8+ years building champions. Specialises in strength, hypertrophy & body recomposition.",
        img: IMAGES.trainers[0],
        testid: "trainer-aman",
    },
    {
        name: "Ravi Kumar",
        specialty: "Cross Training Lead",
        bio: "Certified CrossFit L2 coach. Functional fitness fanatic who loves a 4 AM AMRAP.",
        img: IMAGES.trainers[1],
        testid: "trainer-ravi",
    },
    {
        name: "Neha Reddy",
        specialty: "Aerobics & Dance",
        bio: "Bhangra & Bollywood instructor. Turning sweat into a Saturday night dance floor since 2019.",
        img: IMAGES.trainers[2],
        testid: "trainer-neha",
    },
    {
        name: "Suresh M.",
        specialty: "Spa & Recovery",
        bio: "Trained massage therapist focused on post-workout recovery and deep tissue work.",
        img: IMAGES.trainers[3],
        testid: "trainer-suresh",
    },
];

export const Trainers = () => {
    const head = useReveal();
    return (
        <section
            id="trainers"
            data-testid="trainers-section"
            className="relative py-24 md:py-32 bg-[#0a0a0a]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={head} className="reveal text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                        Coaching Team
                    </span>
                    <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                        MEET YOUR <span className="text-[#e63946]">COACHES</span>
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TRAINERS.map((t, i) => (
                        <TrainerCard key={t.name} {...t} idx={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const TrainerCard = ({ name, specialty, bio, img, testid, idx }) => {
    const [flipped, setFlipped] = useState(false);
    const ref = useReveal();
    return (
        <div
            ref={ref}
            data-testid={testid}
            className="reveal"
            style={{ transitionDelay: `${0.08 * idx}s` }}
        >
            <div
                className={`flip-card ${flipped ? "flipped" : ""} relative aspect-[3/4] cursor-pointer`}
                onClick={() => setFlipped((f) => !f)}
            >
                <div className="flip-inner">
                    {/* Front */}
                    <div className="flip-front border border-white/10 overflow-hidden">
                        <img
                            src={img}
                            alt={name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                            <h3 className="font-heading text-2xl text-white">{name.toUpperCase()}</h3>
                            <p className="text-xs uppercase tracking-[0.25em] text-[#e63946] mt-1">{specialty}</p>
                        </div>
                    </div>
                    {/* Back */}
                    <div className="flip-back bg-[#e63946] p-6 flex flex-col justify-between text-white">
                        <Award className="w-8 h-8" />
                        <div>
                            <h3 className="font-heading text-2xl">{name.toUpperCase()}</h3>
                            <p className="text-xs uppercase tracking-[0.25em] opacity-80 mt-1">{specialty}</p>
                            <p className="mt-4 text-sm leading-relaxed">{bio}</p>
                        </div>
                        <Instagram className="w-5 h-5" />
                    </div>
                </div>
            </div>
        </div>
    );
};
