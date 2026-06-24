import React, { useEffect, useState } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";
import { waUrl } from "../../lib/brand";

export const FloatingButtons = () => {
    const [showTop, setShowTop] = useState(false);
    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 300);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            <a
                data-testid="fab-whatsapp"
                href={waUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="pulse-green fixed bottom-5 right-5 z-[90] w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#1eb557] text-white flex items-center justify-center shadow-lg shadow-black/40 transition-colors"
            >
                <MessageCircle className="w-7 h-7" />
            </a>

            <button
                data-testid="fab-scroll-top"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Scroll to top"
                className={`fixed bottom-24 right-5 z-[90] w-12 h-12 rounded-full bg-[#e63946] hover:bg-[#f24855] text-white flex items-center justify-center shadow-lg shadow-black/40 transition-all duration-300 ${
                    showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                }`}
            >
                <ArrowUp className="w-6 h-6" />
            </button>
        </>
    );
};
