"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
    }),
};

const fadeRight: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
    }),
};

/* ─── Reusable arrow icon ─────────────────────────────────── */
function ArrowIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <polyline
                points="4,4 16,10 4,16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function HowToParticipate() {
    const broche = {
        fontFamily: "'Broche', 'Arial Narrow', Arial, sans-serif",
    };

    return (
        <div className="min-h-screen p-10 lg:p-14" style={broche}>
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
                            <pattern id="htp-grid" width="12" height="24" patternUnits="userSpaceOnUse">
                                <path d="M12 0 L0 0 0 24" fill="none" stroke="#aaaaaa" strokeWidth="0.15" />
                            </pattern>
                        </defs>
                        <rect x="0" y="0" width="100%" height="100%" fill="url(#htp-grid)" />
                    </svg>
                </div>

                {/* ── Two-column layout ── */}
                <div className="relative z-10 flex flex-col lg:flex-row gap-0">

                    {/* ═══════════════ LEFT COLUMN ═══════════════ */}
                    <div className="w-full lg:w-1/2 flex flex-col">

                        {/* Header panel */}
                        <div className="bg-[#e8e8e8] px-8 py-6">
                            <p className="text-sm font-semibold text-gray-500 tracking-widest uppercase mb-1">How to</p>
                            <span
                                className="font-black uppercase leading-none select-none"
                                style={{
                                    fontSize: "clamp(2rem, 6vw, 4rem)",
                                    backgroundImage: "url('/maks2.png')",
                                    backgroundSize: "cover",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                PARTICIPATE
                            </span>
                        </div>

                        {/* Stage cards */}
                        <div className="flex flex-col gap-0 p-8 lg:p-12">

                            {/* ── Stage I ── */}
                            <motion.div
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0}
                                className="bg-[#E6E7E8] border border-gray-200 p-8 lg:p-10 mb-7 shadow-sm "
                            >
                                <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase mb-1">Stage – I</p>
                                <h3 className="text-3xl lg:text-4xl font-bold mb-3 font-[Montserrat] " style={{

                                    backgroundImage: "url('/mask.png')",
                                    backgroundSize: "cover",
                                    // backgroundPosition: "center",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}>
                                    Idea &amp; Design Review<span style={{ color: "#c87a1a", opacity: 0.5 }}>...</span>
                                </h3>
                                <p className="text-lg text-gray-700 mb-4 font-[Montserrat] leading-relaxed">
                                    Validate your concept and lock the build plan before implementation starts.
                                </p>
                                <ol className="list-decimal list-inside ">
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Problem definition:</strong> Clearly explain the real-world issue you are solving.
                                    </li>
                                    <li className="text-md  text-gray-700 font-[Montserrat] leading-snug inset-0 ">
                                        <strong className="font-bold">Solution approach:</strong> Describe how your system solves the problem.
                                    </li>
                                    <li className="text-md  text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Block diagram:</strong> Show the flow of components, inputs, and outputs.
                                    </li>
                                    <li className="text-md  text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Component plan:</strong> Prepare a list of required parts and modules.
                                    </li>
                                    <li className="text-md  text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Build readiness:</strong> Confirm your team is ready to start implementation.
                                    </li>
                                </ol>
                            </motion.div>

                            <br />

                            {/* ── Stage II ── */}
                            <motion.div
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0.15}
                                className="bg-[#E6E7E8] border border-gray-200 p-8 lg:p-10 mb-7 shadow-sm"
                            >
                                <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase mb-1">Stage – II</p>
                                <h3 className="text-3xl lg:text-4xl font-bold mb-3 font-[Montserrat]" style={{

                                    backgroundImage: "url('/mask.png')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}>
                                    Mid Hack Evaluation<span style={{ color: "#c0392b", opacity: 0.5 }}>...</span>
                                </h3>
                                <p className="text-lg text-gray-700 mb-0 font-[Montserrat] leading-relaxed">
                                    Show real build progress and confirm your prototype is moving in the right direction.
                                </p>
                                <ol className="list-decimal list-inside space-y-1.5">
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Hardware progress check:</strong> Demonstrate partial hardware assembly and wiring.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Core functionality test:</strong> Show that at least one key feature is working.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Power &amp; stability review:</strong> Ensure safe connections and stable power output.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Debugging validation:</strong> Confirm your team is actively troubleshooting issues.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Mentor feedback:</strong> Receive improvements and technical direction to continue.
                                    </li>
                                </ol>
                            </motion.div>
                            <br />

                            {/* ── Stage III ── */}
                            <motion.div
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0.3}
                                className="bg-[#E6E7E8] border border-gray-200 p-8 lg:p-10 mb-7 shadow-sm"
                            >
                                <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase mb-1">Stage – III</p>
                                <h3 className="text-3xl lg:text-4xl font-bold mb-3 font-[Montserrat]" style={{

                                    backgroundImage: "url('/mask.png')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}>
                                    Final Presentation<span style={{ color: "#1a6fc8", opacity: 0.5 }}>...</span>
                                </h3>
                                <p className="text-lg text-gray-700 mb-4 font-[Montserrat] leading-relaxed">
                                    Deliver a polished demo and articulate the impact of your hardware project.
                                </p>
                                <ol className="list-decimal list-inside space-y-1.5">
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Live demo:</strong> Run your hardware prototype in real time for judges.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Problem-solution fit:</strong> Explain how your build addresses the chosen theme.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Technical depth:</strong> Walk judges through circuit design and code logic.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Scalability:</strong> Discuss how the solution can grow beyond the hackathon.
                                    </li>
                                    <li className="text-md text-gray-700 font-[Montserrat] leading-snug">
                                        <strong className="font-bold">Team synergy:</strong> Demonstrate collaboration and clear role distribution.
                                    </li>
                                </ol>
                            </motion.div>

                        </div>
                    </div>

                    {/* Vertical divider */}
                    <div className="hidden lg:block w-px self-stretch" />

                    {/* ═══════════════ RIGHT COLUMN ═══════════════ */}
                    <div className="w-full lg:w-[52%] flex flex-col">

                        {/* Hardware image */}
                        <motion.div
                            variants={fadeRight}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            custom={0.1}
                            className="flex justify-center items-center bg-[#efefef] border-b border-gray-300 py-10 px-8"
                        >
                            <Image
                                src="/box3.png"
                                alt="Hardware device"
                                width={320}
                                height={260}
                                className="object-contain w-48 h-36 sm:w-64 sm:h-52 lg:w-80 lg:h-64 drop-shadow-xl"
                            />
                        </motion.div>

                        {/* THEMES heading */}
                        <div className="px-8 py-5 border-b border-gray-300 bg-[#efefef] m-10">
                            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-center">
                                THEMES
                            </h2>
                        </div>

                        {/* Theme cards */}
                        <div className="flex flex-col items-center  gap-20 p-6 sm:p-8">

                            {/* ── Theme 1 ── */}
                            <motion.div
                                variants={fadeRight}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0.2}
                                className="bg-[#F6F6F6] border rounded-lg border-gray-200 p-1 m-1 w-120 shadow-sm group hover:border-gray-400 transition-all duration-200"
                            >
                                <div className="flex flex-col">
                                    <div className="flex items-center ">
                                        <Image
                                            src="/icon.png"
                                            alt="Smart Systems &amp; IoT"
                                            width={60}
                                            height={60}
                                            className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full flex-shrink-0"
                                        />
                                        <h3 className="text-lg lg:text-3xl font-bold font-[Montserrat] text-gray-900">
                                            Smart Systems &amp; IoT
                                        </h3>
                                    </div>
                                    <p className="text-lg text-gray-600 font-[Montserrat] leading-relaxed">
                                        Smart homes, smart campus solutions, monitoring systems.
                                    </p>
                                </div>
                            </motion.div>

                            {/* ── Theme 2 ── */}
                            <motion.div
                                variants={fadeRight}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0.32}
                                className="bg-[#F6F6F6] border rounded-lg border-gray-200 p-1 m-1 w-120 shadow-sm group hover:border-gray-400 transition-all duration-200"
                            >
                                <div className="flex flex-col">
                                    <div className="flex items-center ">
                                        <Image
                                            src="/icon.png"
                                            alt="Smart Systems &amp; IoT"
                                            width={60}
                                            height={60}
                                            className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full flex-shrink-0"
                                        />
                                        <h3 className="text-lg lg:text-3xl font-bold font-[Montserrat] text-gray-900">
                                            Automation &amp; Robotics
                                        </h3>
                                    </div>
                                    <p className="text-lg text-gray-600 font-[Montserrat] leading-relaxed">
                                        Robotic systems, automation tools, control mechanisms.
                                    </p>
                                </div>

                            </motion.div>

                            {/* ── Theme 3 ── */}
                            <motion.div
                                variants={fadeRight}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0.44}
                                className="bg-[#F6F6F6] border rounded-lg border-gray-200 p-1 m-1 w-120 shadow-sm group hover:border-gray-400 transition-all duration-200"
                            >

                                <div className="flex flex-col">
                                    <div className="flex items-center ">
                                        <Image
                                            src="/icon.png"
                                            alt="Smart Systems &amp; IoT"
                                            width={60}
                                            height={60}
                                            className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full flex-shrink-0"
                                        />
                                        <h3 className="text-lg lg:text-3xl font-bold font-[Montserrat] text-gray-900">
                                            Healthcare &amp; Assistive Technology
                                        </h3>
                                    </div>
                                    <p className="text-lg text-gray-600 font-[Montserrat] leading-relaxed">
                                        Health monitoring devices, safety and assistive solutions.
                                    </p>
                                </div>

                            </motion.div>

                            {/* ── Theme 4 ── */}
                            <motion.div
                                variants={fadeRight}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0.56}
                                className="bg-[#F6F6F6] border rounded-lg border-gray-200 p-1 m-1 w-120 shadow-sm group hover:border-gray-400 transition-all duration-200"
                            >
                                <div className="flex flex-col">
                                    <div className="flex items-center ">
                                        <Image
                                            src="/icon.png"
                                            alt="Smart Systems &amp; IoT"
                                            width={60}
                                            height={60}
                                            className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full flex-shrink-0"
                                        />

                                        <h3 className="text-lg lg:text-3xl font-bold font-[Montserrat] text-gray-900 mb-1">
                                            Sustainable Energy
                                        </h3>

                                    </div>
                                    <p className="text-lg text-gray-600 font-[Montserrat] leading-relaxed">
                                        Renewable energy harvesting, efficiency monitoring, green tech.
                                    </p>
                                </div>
                            </motion.div>

                            {/* ── Theme 5 ── */}
                            <motion.div
                                variants={fadeRight}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={0.68}
                                className="bg-[#F6F6F6] border rounded-lg border-gray-200 p-1 m-1 w-120 shadow-sm group hover:border-gray-400 transition-all duration-200"
                            >
                                <div className="flex flex-col">
                                    <div className="flex items-center ">
                                        <Image
                                            src="/icon.png"
                                            alt="Smart Systems &amp; IoT"
                                            width={60}
                                            height={60}
                                            className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full flex-shrink-0"
                                        />

                                        <h3 className="text-lg lg:text-3xl font-bold font-[Montserrat] text-gray-900 mb-1">
                                            Embedded Systems for Daily Life
                                        </h3>

                                    </div>
                                    <p className="text-lg text-gray-600 font-[Montserrat] leading-relaxed">
                                        Low-cost embedded solutions for real-world problems.
                                    </p>
                                </div>
                            </motion.div>

                        </div>
                    </div>

                </div>
            </div >
        </div >
    );
}
