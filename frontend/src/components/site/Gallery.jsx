import React from "react";
import { Instagram, ZoomIn } from "lucide-react";
import { BRAND, IMAGES } from "../../lib/brand";
import { useReveal } from "../../hooks/useReveal";

export const Gallery = () => {
    const head = useReveal();
    const grid = useReveal();
    return (
        <section
            id="gallery"
            data-testid="gallery-masonry"
            className="relative py-24 md:py-32 bg-[#0a0a0a]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={head} className="reveal text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                        Photo Gallery
                    </span>
                    <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                        INSIDE <span className="text-[#e63946]">AMAN FITNESS</span>
                    </h2>
                </div>

                <div
                    ref={grid}
                    className="reveal columns-2 md:columns-3 gap-4 [&>*]:mb-4"
                >
                    {IMAGES.gallery.map((src, i) => (
                        <div
                            key={i}
                            data-testid={`gallery-item-${i}`}
                            className="gallery-item relative overflow-hidden break-inside-avoid group"
                            style={{
                                aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "1/1" : "4/5",
                            }}
                        >
                            <img
                                src={src}
                                alt={`Aman Fitness gallery ${i + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                            <div className="gallery-overlay absolute inset-0 bg-[#e63946]/45 flex items-center justify-center">
                                <ZoomIn className="w-10 h-10 text-white" />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        data-testid="gallery-instagram-cta"
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sweep inline-flex items-center gap-3 bg-gradient-to-r from-[#e63946] to-[#f4a261] hover:opacity-90 text-white font-heading tracking-[0.2em] text-sm px-7 py-3.5"
                    >
                        <Instagram className="w-5 h-5" />
                        FOLLOW @{BRAND.instagram}
                    </a>
                </div>
            </div>
        </section>
    );
};
