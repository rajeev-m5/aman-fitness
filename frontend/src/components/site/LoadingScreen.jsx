import React, { useEffect, useState } from "react";

export const LoadingScreen = () => {
    const [hidden, setHidden] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setHidden(true), 2700);
        return () => clearTimeout(t);
    }, []);

    if (hidden) return null;

    return (
        <div
            data-testid="loading-screen"
            className="fixed inset-0 z-[200] bg-[#0a0a0a] flex flex-col items-center justify-center curtain-wipe"
        >
            <div className="relative">
                <div className="logo-in font-heading text-[#e63946] text-[140px] sm:text-[180px] leading-none">
                    AF
                </div>
                <div className="absolute -bottom-3 left-0 right-0 h-[3px] bg-gradient-to-r from-[#e63946] via-[#f4a261] to-transparent" />
            </div>
            <p className="mt-8 font-heading text-white text-2xl sm:text-3xl tracking-[0.3em] type-in">
                COMMIT&nbsp;TO&nbsp;BE&nbsp;FIT
            </p>
        </div>
    );
};
