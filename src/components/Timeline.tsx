"use client";

import { motion } from "framer-motion";

/* ─── Timeline data ──────────────────────────────────────────────────────── */
interface TimelineEvent {
    time: string;   // e.g. "2 pm"
    label: string;
    description: string;
    position: "above" | "below";
}

const events: TimelineEvent[] = [
    {
        time: "4 pm",
        label: "Registration starts",
        description: "Participants need to register before 4:00 pm.",
        position: "below",
    },
    {
        time: "8 pm",
        label: "Hackathon starts",
        description: "Participants are given a brief about the event.",
        position: "above",
    },
    {
        time: "12 am",
        label: "Midnight check-in",
        description: "Teams submit their progress update.",
        position: "above",
    },
    {
        time: "8 am",
        label: "Final submissions",
        description: "All projects must be submitted by 8 am.",
        position: "below",
    },
    {
        time: "12 am",
        label: "Results announced",
        description: "Winners are declared and awarded.",
        position: "above",
    },
];

const timeMarkers = [
    "2 pm", "4 pm", "6 pm", "8 pm", "10 pm",
    "12 am", "2 am", "4 am", "6 am", "8 am", "10 am",
];

/* ─── Event card ─────────────────────────────────────────────────────────── */
function EventCard({ event }: { event: TimelineEvent }) {
    return (
        <div
            className={`absolute left-1/2 -translate-x-1/2 w-44 ${event.position === "above" ? "bottom-8" : "top-8"
                }`}
        >
            <div className="bg-white border border-gray-200 shadow-sm rounded-sm px-3 py-2">
                <p className="text-[11px] font-semibold text-[#111] flex items-center gap-1">
                    <span className="text-[#444]">{">"}</span>
                    {event.label}
                </p>
                <p className="text-[10px] text-[#555] mt-0.5 leading-snug">
                    {event.description}
                </p>
            </div>
        </div>
    );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export default function Timeline() {
    const broche = { fontFamily: "'Broche', 'Arial Narrow', Arial, sans-serif" };

    return (
        <div className="w-full" style={broche}>
            <div className="w-full max-w-[2000px] mx-auto bg-[#d6d6d6] border border-white/50 relative">

                {/* ── Grid background ──────────────────────────────────── */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                    <svg
                        className="absolute inset-0 w-full h-full opacity-50"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <pattern id="tl-grid" width="12" height="24" patternUnits="userSpaceOnUse">
                                <path d="M12 0 L0 0 0 24" fill="none" stroke="#aaaaaa" strokeWidth="0.15" />
                            </pattern>
                        </defs>
                        <rect x="0" y="0" width="100%" height="100%" fill="url(#tl-grid)" />
                    </svg>
                </div>

                {/* ── Top spacer row (gray grid) ────────────────────────── */}5
                <div className="relative z-10 h-10 sm:h-14" />

                {/* ── Header bar ───────────────────────────────────────── */}
                <div className="relative z-10 flex items-stretch  border-t border-b border-gray-200 mx-0">

                    {/* Left: FEB 14–15 with image clip */}
                    <div className=" relative left-60  flex items-center  px-4 sm:px-6 py-3 border-r border-gray-200  bg-[#ececec]">
                        {/* Textured "FEB" using background-clip trick */}
                        <div className=" m-10 relative flex justify-end text-center w-60 ">
                            <span
                                className="font-black  uppercase leading-none select-none"
                                style={{
                                    fontSize: "clamp(2.5rem, 8vw, 5rem)",
                                    backgroundImage: "url('/mask.png')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                FEB
                            </span>

                        </div>
                    </div>

                    {/* Right: TIMELINE */}
                    <div className=" relative left-60  w-180 flex bg-white items-center justify-center px-6 sm:px-10">
                        <motion.h2
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="font-black uppercase tracking-widest text-[#111]"
                            style={{ fontSize: "clamp(1.8rem, 6vw, 4rem)", letterSpacing: "0.12em" }}
                        >
                            TIMELINE
                        </motion.h2>
                    </div>
                </div>

                {/* ── Mid spacer ───────────────────────────────────────── */}
                <div className="relative z-10 h-15 sm:h-14" />

                {/* ── Horizontal timeline ───────────────────────────────── */}
                <div className="relative z-10 w-full h-140 overflow-x-auto bg-white object-contain pb-2">
                    {/*
                        Fixed-width inner so we can scroll on mobile.
                        Each column is ~80px wide; 12 columns = 960px min.
                    */}
                    <div className="relative min-w-[720px]  top-10 sm:min-w-full p-6 m-3 sm:px-10">

                        {/* ── Event cards (above the line) ── */}
                        <div className="relative flex" style={{ height: "130px" }}>
                            {timeMarkers.map((t, i) => {
                                const ev = events.find(
                                    (e) => e.time === t && e.position === "above"
                                );
                                return (
                                    <div
                                        key={`above-${i}`}
                                        className="flex-1 relative border-l-1 border-r-1 border-[#aaaaaa]"
                                    >
                                        {ev && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.5, delay: i * 0.05 }}
                                                className="absolute bottom-2 z-10 bg-white left-14 -translate-x-1/2 w-60"
                                            >
                                                <div className="bg-white border border-gray-200 shadow-sm rounded-sm px-3 py-2">
                                                    <p className="text-[11px] font-semibold text-[#111] flex items-center gap-1">
                                                        <span className="text-[#444]">{">"}</span>
                                                        {ev.label}
                                                    </p>
                                                    <p className="text-[10px] text-[#555] mt-0.5 leading-snug">
                                                        {ev.description}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* ── The horizontal line + dots ── */}

                        <div className=" left-[10px] relative flex items-center " style={{ height: "24px" }}>
                            {/* Full-width horizontal rule */}
                            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-[#333]" />

                            {/* Dots at each marker */}
                            {timeMarkers.map((_, i) => (
                                <div key={`dot-${i}`} className="flex-1 flex justify-center relative z-10">
                                    <div className="w-3 h-3 rounded-full border-2 border-[#333] bg-[#d6d6d6]" />
                                </div>
                            ))}
                        </div>

                        {/* ── Time labels ── */}
                        <div className="flex mt-1">
                            {timeMarkers.map((t, i) => (
                                <div
                                    key={`label-${i}`}
                                    className="flex-1 flex justify-center"
                                >
                                    <span className="text-[11px] sm:text-[12px] text-[#333] font-medium  font-[Montserrat] whitespace-nowrap">
                                        {t}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* ── Event cards (below the line) ── */}
                        <div className="relative flex" style={{ height: "130px" }}>
                            {timeMarkers.map((t, i) => {
                                const ev = events.find(
                                    (e) => e.time === t && e.position === "below"
                                );
                                return (
                                    <div
                                        key={`below-${i}`}
                                        className="flex-1 relative border-l-1 border-r-1 border-[#aaaaaa]"
                                    >
                                        {ev && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.5, delay: i * 0.05 }}
                                                className="absolute top-2 left-1/2 -translate-x-1/2 w-60 z-10 bg-white"
                                            >
                                                <div className="bg-white border border-gray-200 shadow-sm rounded-sm px-3 py-2">
                                                    <p className="text-[11px] font-semibold text-[#111] flex items-start gap-1">
                                                        <span className="mt-px text-[#444]">{">"}</span>
                                                        {ev.label}
                                                    </p>
                                                    <p className="text-[10px] text-[#555] mt-0.5 leading-snug">
                                                        {ev.description}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                    </div>
                </div>

                {/* ── Bottom spacer ─────────────────────────────────────── */}
                <div className="h-15 sm:h-16" />
                <div className="h-8 " />
            </div>
        </div>
    );
}
