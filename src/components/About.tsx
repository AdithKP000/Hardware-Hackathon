import Image from "next/image";
import sponsors from "../constants/index";
import { motion } from "framer-motion";
import { scaleIn, slideLeft } from "../utils/animations";

export default function About() {
    const broche = { fontFamily: "'Broche', 'Arial Narrow', Arial, sans-serif" };

    return (
        <>
            <div className=" min-h-screen mr-10 ml-10 mt-10 mb-0" style={broche}>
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
                                <pattern id="about-grid" width="12" height="24" patternUnits="userSpaceOnUse">
                                    <path d="M12 0 L0 0 0 24" fill="none" stroke="#aaaaaa" strokeWidth="0.15" />
                                </pattern>
                            </defs>
                            <rect x="0" y="0" width="100%" height="100%" fill="url(#about-grid)" />
                        </svg>
                    </div>

                    {/* ─── Quote ─────────────────────────────────────────────── */}
                    <div className="relative z-10 flex items-center justify-center py-4 px-4 sm:px-8 gap-2 sm:gap-3 lg:h-20">
                        <span
                            className="text-[#888] leading-none select-none flex-shrink-0"
                            style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginTop: "-6px" }}
                        >
                            &ldquo;
                        </span>
                        <p className="text-[#111] text-[13px] sm:text-[15px] font-semibold tracking-[0.04em] text-center">
                            Encourage yourself to be the next great inventor.
                        </p>
                        <span
                            className="text-[#888] leading-none select-none flex-shrink-0"
                            style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginBottom: "-6px" }}
                        >
                            &rdquo;
                        </span>
                    </div>

                    {/* ─── Sponsored by ─────────────────────────────────────── */}
                    <div className="relative z-10 flex flex-wrap items-center justify-center sm:justify-between gap-4 px-6 sm:px-12 py-4 bg-white border-t border-gray-200">
                        {sponsors.map((item) => (
                            <div
                                key={item.name}
                                className="flex items-center justify-center"
                                style={{ width: "clamp(120px, 20vw, 300px)", height: 80 }}
                            >
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={200}
                                    height={10}
                                    className="object-contain w-full h-full"
                                />
                            </div>
                        ))}
                    </div>

                    {/* ─── Spacer ─────────────────────────────────────── */}
                    <div className="h-8 sm:h-12" />

                    {/* ─── About ─────────────────────────────────────── */}
                    <section id="about" className="m-24">
                        {/* Two-panel header */}
                        <div className="relative z-10 flex flex-col sm:flex-row bg-white items-stretch">

                            {/* Left: "About" heading */}
                            <motion.div
                                variants={slideLeft}
                                initial="hidden"
                                animate="visible"
                                custom={0.3}
                                className="w-full sm:w-1/2 flex items-center justify-center py-8 sm:py-10"
                            >
                                <h2 className="text-5xl sm:text-6xl lg:text-7xl text-center">About</h2>
                            </motion.div>

                            {/* Right: image panel */}
                            <div className="w-full sm:w-1/2 flex justify-center items-center bg-[#ececec] py-6 sm:py-4 px-4">
                                <motion.div
                                    variants={scaleIn}
                                    initial="hidden"
                                    animate="visible"
                                    custom={0.5}
                                    className="flex justify-center"
                                >
                                    <Image
                                        src="/box3.png"
                                        alt="Hardware device"
                                        width={400}
                                        height={320}
                                        className="relative top-[-70] object-contain w-56 h-44 sm:w-72 sm:h-56 lg:w-96 lg:h-60"
                                    />
                                </motion.div>
                            </div>

                        </div>
                        <div className="h-20 sm:h-12 m-24 flex flex-col gap-2 sm:gap-3 lg:gap-4 flex-wrap  " />
                        <p className="font-[Montserrat] text-xl"><strong className="font-bold text-lg ">Hardware Hackathon</strong> is a hands-on, hardware-focused hackathon designed to encourage students to build real-world solutions using embedded systems, sensors, and electronics.</p>
                        <p className="font-[Montserrat] text-xl">Participants will collaborate in teams to design, develop, and demonstrate working hardware prototypes within a fixed time frame. The event emphasizes practical implementation, innovation, and problem-solving skills over theoretical concepts.</p>
                        <p className="font-[Montserrat] text-xl">This hackathon provides mentorship from industry experts and an opportunity to showcase engineering talent and amazing rewards &amp; prizes.</p>
                        <div className="h-8 sm:h-12" />
                        {/* Description text */}

                    </section>

                </div>
                <div className=" w-full flex flex-col gap-6 sm:gap-10 font-[Montserrat] text-base sm:text-lg leading-[1.75] text-[#111] px-6 sm:px-10 lg:px-14 py-8 sm:pb-14 ">

                </div>
            </div>
        </>
    );
}