import React from "react";
import { Instagram, MessageCircle, Youtube, MapPin, Heart } from "lucide-react";
import { BRAND, waUrl } from "../../lib/brand";

const LINKS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "schedule", label: "Schedule" },
    { id: "membership", label: "Membership" },
    { id: "contact", label: "Contact" },
];

export const Footer = () => {
    const scrollTo = (id) =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    return (
        <footer data-testid="site-footer" className="relative bg-[#080808] border-t border-white/5 pt-16 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3">
                            <span className="inline-flex items-center justify-center w-12 h-12 bg-[#e63946] font-heading text-white text-2xl leading-none">
                                AF
                            </span>
                            <div>
                                <div className="font-heading text-2xl text-white tracking-wider">AMAN FITNESS</div>
                                <div className="text-[10px] uppercase tracking-[0.3em] text-[#aaaaaa]">Gym & Spa</div>
                            </div>
                        </div>
                        <p className="mt-5 max-w-md text-sm text-[#aaaaaa] leading-relaxed">
                            Hayathnagar&apos;s premium gym & spa. <span className="text-[#e63946] font-medium">Commit to Be Fit.</span>{" "}
                            Founded by Aman Panwar to make world-class fitness accessible to every body, every budget.
                        </p>
                        <div className="mt-5 flex items-center gap-2 text-sm text-[#aaaaaa]">
                            <MapPin className="w-4 h-4 text-[#e63946]" />
                            {BRAND.addressShort}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="font-heading text-base text-white tracking-[0.25em] mb-4">QUICK LINKS</h4>
                        <ul className="space-y-2">
                            {LINKS.map((l) => (
                                <li key={l.id}>
                                    <button
                                        data-testid={`footer-link-${l.id}`}
                                        onClick={() => scrollTo(l.id)}
                                        className="text-sm text-[#aaaaaa] hover:text-[#e63946] transition-colors"
                                    >
                                        {l.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="font-heading text-base text-white tracking-[0.25em] mb-4">CONNECT</h4>
                        <ul className="space-y-2 text-sm text-[#aaaaaa]">
                            <li>Mon–Sun</li>
                            <li>5:00 AM – 10:00 PM</li>
                            <li className="text-white pt-1">{BRAND.whatsappDisplay}</li>
                        </ul>
                        <div className="mt-5 flex items-center gap-3">
                            <a
                                data-testid="footer-instagram"
                                href={BRAND.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-[#e63946] text-white transition-colors"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a
                                data-testid="footer-whatsapp"
                                href={waUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-[#25d366] text-white transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                            </a>
                            <a
                                data-testid="footer-youtube"
                                href="#"
                                aria-label="YouTube"
                                className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-[#e63946] text-white transition-colors"
                            >
                                <Youtube className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-[#888888]">
                        © {new Date().getFullYear()} Aman Fitness Gym & Spa. All rights reserved.
                    </p>
                    <p className="text-xs text-[#888888] flex items-center gap-1.5">
                        Designed with <Heart className="w-3 h-3 text-[#e63946] fill-[#e63946]" /> for Hayathnagar
                    </p>
                </div>
            </div>
        </footer>
    );
};
