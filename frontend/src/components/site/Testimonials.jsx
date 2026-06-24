import React from "react";
import { Star, Quote } from "lucide-react";
import { useReveal } from "../../hooks/useReveal";

const TESTIMONIALS = [
    {
        name: "Rahul M.",
        text: "Best gym in Hayathnagar! The trainers are super motivating and the equipment is top-notch.",
        rating: 5,
    },
    {
        name: "Priya S.",
        text: "The spa after workouts is an absolute game changer. I leave feeling like a new person every time.",
        rating: 5,
    },
    {
        name: "Vikram R.",
        text: "Amazing CrossFit classes and very affordable plans. Coaches push you without judgement.",
        rating: 4,
    },
    {
        name: "Sneha K.",
        text: "Bhangra classes are so fun — lost 8 kgs in 3 months! Honestly the best decision I've made.",
        rating: 5,
    },
    {
        name: "Arjun T.",
        text: "Clean, well-maintained and open early. The 5 AM crew here is something else.",
        rating: 5,
    },
    {
        name: "Divya N.",
        text: "Aman sir's diet plan + workouts changed my whole lifestyle. Forever grateful.",
        rating: 5,
    },
];

export const Testimonials = () => {
    const head = useReveal();
    // Duplicate list for seamless marquee
    const loop = [...TESTIMONIALS, ...TESTIMONIALS];
    return (
        <section
            data-testid="testimonials-carousel"
            className="relative py-24 md:py-32 bg-[#0a0a0a] overflow-hidden"
        >
            <div ref={head} className="reveal text-center mb-16 max-w-7xl mx-auto px-4">
                <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                    Member Stories
                </span>
                <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                    WHAT OUR <span className="text-[#e63946]">MEMBERS SAY</span>
                </h2>
            </div>

            <div className="relative">
                {/* Edge fades */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />

                <div className="overflow-hidden">
                    <div className="flex gap-6 w-max marquee-track">
                        {loop.map((t, i) => (
                            <TestimonialCard key={i} {...t} idx={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const TestimonialCard = ({ name, text, rating, idx }) => (
    <div
        data-testid={`testimonial-card-${idx}`}
        className="relative w-[300px] sm:w-[380px] flex-shrink-0 bg-[#121212] border border-white/10 p-7 hover:border-[#e63946]/60 transition-colors"
    >
        <Quote className="absolute top-4 right-4 w-10 h-10 text-[#e63946]/15" />
        <div className="flex gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    className={`w-4 h-4 ${i < rating ? "fill-[#f4a261] text-[#f4a261]" : "text-white/15"}`}
                />
            ))}
        </div>
        <p className="font-body text-sm sm:text-base text-white/85 leading-relaxed">&ldquo;{text}&rdquo;</p>
        <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#e63946] flex items-center justify-center font-heading text-white">
                {name[0]}
            </div>
            <span className="font-heading text-sm tracking-[0.2em] text-white">{name}</span>
        </div>
    </div>
);
