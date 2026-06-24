import React, { useEffect, useState } from "react";
import { waUrl } from "../../lib/brand";

const LINKS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "schedule", label: "Schedule" },
    { id: "membership", label: "Membership" },
    { id: "trainers", label: "Trainers" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        setOpen(false);
    };

    return (
        <nav
            data-testid="main-navbar"
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
                scrolled
                    ? "bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
                {/* Logo */}
                <button
                    data-testid="navbar-logo"
                    onClick={() => scrollTo("home")}
                    className="flex items-center gap-2 group"
                >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-[#e63946] font-heading text-white text-2xl leading-none group-hover:bg-[#f24855] transition-colors">
                        AF
                    </span>
                    <span className="hidden sm:flex flex-col items-start leading-none">
                        <span className="font-heading text-white text-lg tracking-wider">
                            AMAN FITNESS
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-[#aaaaaa]">
                            Gym & Spa
                        </span>
                    </span>
                </button>

                {/* Desktop links */}
                <ul className="hidden lg:flex items-center gap-8">
                    {LINKS.map((l) => (
                        <li key={l.id}>
                            <button
                                data-testid={`nav-link-${l.id}`}
                                onClick={() => scrollTo(l.id)}
                                className="nav-link font-body text-sm uppercase tracking-[0.18em] text-white/90 hover:text-white"
                            >
                                {l.label}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <div className="hidden lg:block">
                    <a
                        data-testid="navbar-join-cta"
                        href={waUrl("Hi! I'd like to join Aman Fitness Gym & Spa.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sweep inline-flex items-center gap-2 bg-[#e63946] hover:bg-[#f24855] text-white font-heading tracking-[0.18em] text-sm px-5 py-2.5 rounded-sm transition-colors"
                    >
                        JOIN NOW
                    </a>
                </div>

                {/* Hamburger */}
                <button
                    data-testid="navbar-hamburger"
                    aria-label="Open menu"
                    onClick={() => setOpen((o) => !o)}
                    className={`lg:hidden hamburger ${open ? "open" : ""} flex flex-col items-center justify-center w-10 h-10 gap-[6px]`}
                >
                    <span className="block w-7 h-[2px] bg-white" />
                    <span className="block w-7 h-[2px] bg-white" />
                    <span className="block w-7 h-[2px] bg-white" />
                </button>
            </div>

            {/* Mobile menu */}
            <div
                data-testid="mobile-menu"
                className={`lg:hidden overflow-hidden transition-[max-height] duration-500 ease-out bg-[#0a0a0a]/98 backdrop-blur-xl border-t border-white/5 ${
                    open ? "max-h-[520px]" : "max-h-0"
                }`}
            >
                <ul className="px-6 py-4 flex flex-col gap-1">
                    {LINKS.map((l) => (
                        <li key={l.id}>
                            <button
                                data-testid={`mobile-nav-link-${l.id}`}
                                onClick={() => scrollTo(l.id)}
                                className="w-full text-left font-heading text-2xl tracking-wider text-white/90 hover:text-[#e63946] py-2 transition-colors"
                            >
                                {l.label}
                            </button>
                        </li>
                    ))}
                    <li className="pt-2">
                        <a
                            data-testid="mobile-join-cta"
                            href={waUrl("Hi! I'd like to join Aman Fitness Gym & Spa.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-sweep inline-flex items-center justify-center w-full bg-[#e63946] hover:bg-[#f24855] text-white font-heading tracking-[0.18em] text-sm px-5 py-3 rounded-sm"
                        >
                            JOIN NOW
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};
