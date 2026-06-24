import React, { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useReveal } from "../../hooks/useReveal";

const SCHEDULE = {
    morning: {
        timeRange: "5:00 AM – 9:00 AM",
        rows: [
            { day: "Mon", c1: "Strength", c2: "Cardio", c3: "Aerobics" },
            { day: "Tue", c1: "Cardio", c2: "Cross Training", c3: "Strength" },
            { day: "Wed", c1: "Strength", c2: "Aerobics", c3: "Cardio" },
            { day: "Thu", c1: "Cross Training", c2: "Strength", c3: "Cardio" },
            { day: "Fri", c1: "Strength", c2: "Cardio", c3: "Aerobics" },
            { day: "Sat", c1: "Cardio", c2: "Cross Training", c3: "Aerobics" },
            { day: "Sun", c1: "Open Gym", c2: "Cardio", c3: "Strength" },
        ],
        cols: ["5:00 – 6:30 AM", "6:30 – 7:30 AM", "7:30 – 9:00 AM"],
    },
    evening: {
        timeRange: "5:00 PM – 10:00 PM",
        rows: [
            { day: "Mon", c1: "Cross Training", c2: "Dance", c3: "Spa" },
            { day: "Tue", c1: "Strength", c2: "Bhangra", c3: "Spa" },
            { day: "Wed", c1: "Cross Training", c2: "Aerobics", c3: "Spa" },
            { day: "Thu", c1: "Cardio", c2: "Dance", c3: "Spa" },
            { day: "Fri", c1: "Cross Training", c2: "Bhangra", c3: "Spa" },
            { day: "Sat", c1: "Strength", c2: "Dance Party", c3: "Spa" },
            { day: "Sun", c1: "Open Gym", c2: "Aerobics", c3: "Spa" },
        ],
        cols: ["5:00 – 7:00 PM", "7:00 – 8:30 PM", "8:30 – 10:00 PM"],
    },
};

export const Schedule = () => {
    const [tab, setTab] = useState("morning");
    const data = SCHEDULE[tab];
    const head = useReveal();
    const table = useReveal();

    return (
        <section
            id="schedule"
            data-testid="schedule-section"
            className="relative py-24 md:py-32 bg-[#0a0a0a]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={head} className="reveal text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                        Weekly Schedule
                    </span>
                    <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                        TRAIN ON <span className="text-[#e63946]">YOUR TIME</span>
                    </h2>
                </div>

                {/* Toggle */}
                <div className="flex justify-center mb-10">
                    <div className="inline-flex border border-white/10 bg-[#121212] p-1">
                        <button
                            data-testid="schedule-toggle-morning"
                            onClick={() => setTab("morning")}
                            className={`btn-sweep px-6 sm:px-8 py-3 font-heading tracking-[0.2em] text-sm flex items-center gap-2 transition-colors ${
                                tab === "morning"
                                    ? "bg-[#e63946] text-white"
                                    : "text-white/70 hover:text-white"
                            }`}
                        >
                            <Sun className="w-4 h-4" /> MORNING
                        </button>
                        <button
                            data-testid="schedule-toggle-evening"
                            onClick={() => setTab("evening")}
                            className={`btn-sweep px-6 sm:px-8 py-3 font-heading tracking-[0.2em] text-sm flex items-center gap-2 transition-colors ${
                                tab === "evening"
                                    ? "bg-[#e63946] text-white"
                                    : "text-white/70 hover:text-white"
                            }`}
                        >
                            <Moon className="w-4 h-4" /> EVENING
                        </button>
                    </div>
                </div>

                <p className="text-center text-sm text-[#aaaaaa] mb-6">
                    {data.timeRange}
                </p>

                <div ref={table} className="reveal overflow-x-auto border border-white/10">
                    <table className="w-full min-w-[640px] text-left">
                        <thead>
                            <tr className="bg-[#e63946] text-white">
                                <th className="px-4 sm:px-6 py-4 font-heading tracking-[0.18em] text-sm">DAY</th>
                                {data.cols.map((c) => (
                                    <th key={c} className="px-4 sm:px-6 py-4 font-heading tracking-[0.18em] text-sm">
                                        {c}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data.rows.map((row, i) => (
                                <tr
                                    key={row.day}
                                    data-testid={`schedule-row-${row.day.toLowerCase()}`}
                                    className={`${i % 2 === 0 ? "bg-[#121212]" : "bg-[#0f0f0f]"} hover:bg-[#1a1a1a] transition-colors`}
                                >
                                    <td className="px-4 sm:px-6 py-4 font-heading text-lg text-[#f4a261] tracking-wider">
                                        {row.day}
                                    </td>
                                    <td className="px-4 sm:px-6 py-4 text-white/90 font-body text-sm">{row.c1}</td>
                                    <td className="px-4 sm:px-6 py-4 text-white/90 font-body text-sm">{row.c2}</td>
                                    <td className="px-4 sm:px-6 py-4 text-white/90 font-body text-sm">{row.c3}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};
