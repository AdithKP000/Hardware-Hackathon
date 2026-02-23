"use client";

import { motion } from "framer-motion";
import { RiTwitterXLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { LuLinkedin } from "react-icons/lu";

export default function Footer() {

    const broche = {
        fontFamily: "'Broche', 'Arial Narrow', Arial, sans-serif",
    };

    return (
        <footer className="bg-white border-t border-gray-200 relative overflow-hidden" style={broche}>
            {/* Background Grid */}
            <div className="  mr-10 ml-10 mt-10 mb-0" style={broche}>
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

                    <div className="max-w-[1400px] mx-auto relative z-10">
                        {/* Top Section: Three Columns */}
                        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-gray-200">

                            {/* Column 1: Quick Links */}
                            <div className="p-12 border-b md:border-b-0 md:border-r border-gray-200 flex flex-col items-center justify-center text-center">
                                <h3 className="font-bold text-lg mb-6 text-black uppercase tracking-tight">Quick Links</h3>
                                <ul className="space-y-3 font-[Montserrat] text-sm text-gray-700">
                                    <li><a href="#" className="hover:text-black transition-colors">How to participate?</a></li>
                                    <li><a href="#" className="hover:text-black transition-colors">Timeline</a></li>
                                    <li><a href="#" className="hover:text-black transition-colors">Guidelines</a></li>
                                    <li><a href="#" className="hover:text-black transition-colors">Rules & Regulations</a></li>
                                </ul>
                            </div>

                            {/* Column 2: Countdown */}
                            <div className="p-12 border-b md:border-b-0 md:border-r border-gray-200 flex flex-col items-center justify-center font-[Montserrat]">
                                <h3 className="font-bold text-lg mb-6 text-black uppercase tracking-tight">Countdown</h3>
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col items-center">
                                        <div className="bg-[#E6E7E8] w-14 h-16 flex items-center justify-center text-2xl font-bold rounded-sm shadow-sm border border-gray-300">22</div>
                                        <span className="text-[10px] font-bold mt-2 text-gray-500 tracking-widest uppercase">Days</span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="bg-[#E6E7E8] w-14 h-16 flex items-center justify-center text-2xl font-bold rounded-sm shadow-sm border border-gray-300">18</div>
                                        <span className="text-[10px] font-bold mt-2 text-gray-500 tracking-widest uppercase">Hrs</span>
                                    </div>
                                    <span className="text-3xl font-black mb-6">:</span>
                                    <div className="flex flex-col items-center">
                                        <div className="bg-[#E6E7E8] w-14 h-16 flex items-center justify-center text-2xl font-bold rounded-sm shadow-sm border border-gray-300">31</div>
                                        <span className="text-[10px] font-bold mt-2 text-gray-500 tracking-widest uppercase">Mins</span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="bg-[#E6E7E8] w-14 h-16 flex items-center justify-center text-2xl font-bold rounded-sm shadow-sm border border-gray-300">48</div>
                                        <span className="text-[10px] font-bold mt-2 text-gray-500 tracking-widest uppercase">Secs</span>
                                    </div>
                                </div>
                            </div>

                            {/* Column 3: Follow Us */}
                            <div className="p-12 flex flex-col items-center justify-center">
                                <h3 className="font-bold text-lg mb-6 text-black uppercase tracking-tight">Follow Us</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="w-12 h-12 bg-[#2D2D2D] rounded-lg flex items-center justify-center text-white hover:bg-black transition-all">
                                        <RiTwitterXLine />
                                    </a>
                                    <a href="#" className="w-12 h-12 bg-[#2D2D2D] rounded-lg flex items-center justify-center text-white hover:bg-black transition-all">
                                        <FaInstagram />
                                    </a>
                                    <a href="#" className="w-12 h-12 bg-[#2D2D2D] rounded-lg flex items-center justify-center text-white hover:bg-black transition-all">
                                        <LuLinkedin />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Section: Credits */}
                        <div className="py-20 flex items-center justify-center">
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="text-lg sm:text-2xl font-black uppercase tracking-widest text-center select-none"

                            >
                                MADE WITH ❤️ FROM LENIENT TREE
                            </motion.p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom black bar */}
        </footer>
    );
}
