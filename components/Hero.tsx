"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import Navbar from "./Navbar"
// Animation variants
import { fadeUp, fadeIn, slideLeft, slideRight, scaleIn } from "../utils/animations";

const broche = { fontFamily: "'Broche', 'Arial Narrow', Arial, sans-serif" };

export default function Hero() {
    return (
        <>
            <div className="w-full" style={broche}>
                {/* Card Container */}
                <div className="w-full max-w-[2000px] mx-auto bg-[#d6d6d6] overflow-hidden border border-white/50 relative">

                    {/* Grid Background */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                        <svg
                            className="absolute inset-0 w-full h-full opacity-50"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                        >

                            <defs>
                                <pattern id="hero-grid" width="12" height="24" patternUnits="userSpaceOnUse">
                                    <path d="M12 0 L0 0 0 24" fill="none" stroke="#aaaaaa" strokeWidth="0.15" />
                                </pattern>
                            </defs>
                            <rect x="0" y="0" width="100%" height="100%" fill="url(#hero-grid)" />
                        </svg>
                    </div>

                    {/* ─── NAVBAR ─────────────────────────────────────────────── */}
                    <Navbar />


                    {/* ─── HERO BODY ──────────────────────────────────────────── */}
                    <div className="relative z-10 flex  items-start min-h-70">

                        {/* Main Hardware Image (left) */}
                        <motion.div
                            variants={slideLeft}
                            initial="hidden"
                            animate="visible"
                            custom={0.3}
                            className="flex-none w-1/2 relative"
                        >
                            <Image
                                src="/box.png"
                                alt="Hardware breadboard"
                                width={520}
                                height={380}
                                priority
                                className="w-full h-auto object-contain block"
                            />
                        </motion.div>

                        {/* Right side content */}
                        <div className="flex-1 flex relative justify-center top-40 flex-col items-start pt-6 pr-6 pl-4 gap-4">

                            {/* Small hardware image (upper right) */}
                            <motion.div
                                variants={scaleIn}
                                initial="hidden"
                                animate="visible"
                                custom={0.5}
                                className="self-end"
                            >
                                <Image
                                    src="/box2.png"
                                    alt="Hardware device"
                                    width={110}
                                    height={90}
                                    className="relative w-40 h-30 left-[-10vw] top-10 object-contain block drop-shadow-md"
                                />
                            </motion.div>

                            {/* Tagline text */}
                            <motion.p
                                variants={fadeUp}
                                initial="hidden"
                                animate="visible"
                                custom={0.45}
                                className="font-semibold flex justify-center content-center text-[18px] tracking-[0.04em] leading-[1.35] text-[#111] uppercase w-150"
                            >
                                A Hackathon for all Engineering and Polytechnic Students
                            </motion.p>
                        </div>
                    </div>
                    <div className="relative z-100 top-[-120px] ">
                        {/* "Hackathon" small label */}
                        <motion.p
                            variants={fadeIn}
                            initial="hidden"
                            animate="visible"
                            custom={0.55}
                            className="text-[22px] font-normal text-[#222] tracking-[0.05em] text-right pr-1"
                            style={{ marginBottom: "-8px" }}
                        >
                            Hackathon
                        </motion.p>

                        {/* "HARDWARE" giant text */}
                        <motion.h1
                            variants={slideLeft}
                            initial="hidden"
                            animate="visible"
                            custom={0.6}
                            className="font-black text-[#0a0a0a] tracking-[-0.03em] leading-[0.88] uppercase m-0 text-center select-none"
                            style={{ fontSize: "clamp(68px, 12vw, 130px)" }}
                        >
                            HARDWARE
                        </motion.h1>
                    </div>

                </div>
            </div>
        </>
    );
}
