import React, { useState } from "react";
import { Check, Crown, Gem, Trophy } from "lucide-react";
import { waUrl } from "../../lib/brand";
import { useReveal } from "../../hooks/useReveal";

const BILLING = {
    monthly: { label: "Monthly", mult: 1, suffix: "/mo" },
    quarterly: { label: "Quarterly", mult: 2.8, suffix: "/3mo" },
    annual: { label: "Annual", mult: 10, suffix: "/yr" },
};

const PLANS = [
    {
        id: "basic",
        name: "Basic",
        base: 999,
        icon: Trophy,
        accent: "#aaaaaa",
        testid: "pricing-basic",
        features: ["Gym Access", "Cardio Zone", "Locker Room", "Weekend Open Gym"],
    },
    {
        id: "pro",
        name: "Pro",
        base: 1799,
        icon: Crown,
        accent: "#e63946",
        testid: "pricing-pro",
        highlight: true,
        badge: "Most Popular",
        features: [
            "Everything in Basic",
            "All Group Classes",
            "1 Spa Session / month",
            "Diet Consultation",
            "Locker + Towel Service",
        ],
    },
    {
        id: "elite",
        name: "Elite",
        base: 2999,
        icon: Gem,
        accent: "#f4a261",
        testid: "pricing-elite",
        features: [
            "Everything in Pro",
            "Personal Trainer (4 sessions/mo)",
            "Unlimited Spa Access",
            "Priority Class Booking",
            "Custom Workout Plan",
        ],
    },
];

export const Pricing = () => {
    const [billing, setBilling] = useState("monthly");
    const head = useReveal();
    return (
        <section
            id="membership"
            data-testid="pricing-section"
            className="relative py-24 md:py-32 bg-[#0a0a0a]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={head} className="reveal text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                        Membership Plans
                    </span>
                    <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                        PICK YOUR <span className="text-[#e63946]">PLAN</span>
                    </h2>
                    <p className="mt-5 max-w-xl mx-auto text-[#bbbbbb] font-body">
                        No hidden fees. No long contracts. Just real fitness for every budget.
                    </p>
                </div>

                {/* Billing toggle */}
                <div className="flex justify-center mb-12">
                    <div className="inline-flex border border-white/10 bg-[#121212] p-1">
                        {Object.entries(BILLING).map(([k, v]) => (
                            <button
                                key={k}
                                data-testid={`billing-toggle-${k}`}
                                onClick={() => setBilling(k)}
                                className={`px-5 sm:px-7 py-2.5 font-heading tracking-[0.2em] text-xs sm:text-sm transition-colors ${
                                    billing === k
                                        ? "bg-[#e63946] text-white"
                                        : "text-white/70 hover:text-white"
                                }`}
                            >
                                {v.label.toUpperCase()}
                                {k === "annual" && (
                                    <span className="ml-2 text-[10px] text-[#f4a261]">SAVE 16%</span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {PLANS.map((p, i) => (
                        <PlanCard key={p.id} {...p} billing={billing} idx={i} />
                    ))}
                </div>

                <p className="text-center text-xs text-[#888888] mt-10">
                    *Quarterly and annual prices are approximate; final pricing confirmed via WhatsApp.
                </p>
            </div>
        </section>
    );
};

const PlanCard = ({
    id,
    name,
    base,
    icon: Icon,
    accent,
    testid,
    highlight,
    badge,
    features,
    billing,
    idx,
}) => {
    const ref = useReveal();
    const cfg = BILLING[billing];
    const price = Math.round(base * cfg.mult);
    return (
        <div
            ref={ref}
            data-testid={testid}
            className={`reveal pricing-card relative p-8 bg-[#121212] border ${
                highlight ? "border-[#e63946]" : "border-white/10"
            } flex flex-col`}
            style={{
                transitionDelay: `${0.08 * idx}s`,
                transform: highlight ? "scale(1.02)" : undefined,
            }}
        >
            {badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#e63946] text-white text-[10px] font-heading tracking-[0.3em] px-4 py-1.5">
                    {badge.toUpperCase()}
                </span>
            )}
            <div
                className="w-14 h-14 flex items-center justify-center border"
                style={{ borderColor: accent + "55", color: accent, background: accent + "10" }}
            >
                <Icon className="w-7 h-7" />
            </div>
            <h3 className="mt-6 font-heading text-4xl text-white tracking-wide">{name.toUpperCase()}</h3>
            <div className="mt-4 flex items-baseline gap-1">
                <span className="font-heading text-6xl text-white leading-none">₹{price.toLocaleString("en-IN")}</span>
                <span className="text-sm text-[#aaaaaa]">{cfg.suffix}</span>
            </div>
            <div className="divider-red w-16 mt-6" />
            <ul className="mt-6 space-y-3 flex-1">
                {features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#cccccc]">
                        <Check className="w-4 h-4 text-[#e63946] mt-0.5 flex-shrink-0" />
                        <span>{f}</span>
                    </li>
                ))}
            </ul>
            <a
                data-testid={`get-started-${id}`}
                href={waUrl(`Hi! I'd like to start with the ${name} plan at Aman Fitness Gym & Spa.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-sweep mt-8 inline-flex items-center justify-center font-heading tracking-[0.2em] text-sm px-6 py-3.5 transition-colors ${
                    highlight
                        ? "bg-[#e63946] hover:bg-[#f24855] text-white"
                        : "bg-white/5 hover:bg-white/10 text-white border border-white/15"
                }`}
            >
                GET STARTED
            </a>
        </div>
    );
};
