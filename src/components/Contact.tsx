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

export default function Contact() {
    const broche = {
        fontFamily: "'Broche', 'Arial Narrow', Arial, sans-serif",
    };

    return (
        <section className="py-20 px-6 sm:px-10 lg:px-20 bg-[#d6d6d6] relative overflow-hidden" style={broche}>
            {/* Grid Background */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                        <pattern id="contact-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#aaaaaa" strokeWidth="0.1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#contact-grid)" />
                </svg>
            </div>

            <div className="max-w-[1400px] mx-auto relative z-10">
                <div className="flex flex-col gap-12">
                    {/* Header Text */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-col"
                    >
                        <h2
                            className="font-black uppercase leading-none select-none tracking-tight mb-4"
                            style={{
                                fontSize: "clamp(2rem, 6vw, 4rem)",
                                backgroundImage: "url('/maks2.png')",
                                backgroundSize: "cover",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            LET'S GET
                        </h2>
                        <h2
                            className="font-black uppercase leading-none select-none tracking-tight"
                            style={{
                                fontSize: "clamp(2rem, 6vw, 4rem)",
                                backgroundImage: "url('/maks2.png')",
                                backgroundSize: "cover",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            IN TOUCH
                        </h2>
                    </motion.div>

                    {/* Main Content: Image/Contact info vs Form */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                        {/* Left side: Image and Phone numbers */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            custom={0.2}
                            className="space-y-12"
                        >
                            <div className="relative group">
                                {/* Visual crop lines (CSS) */}
                                <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[#1E90FF] z-20" />
                                <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-[#1E90FF] z-20" />
                                <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-[#1E90FF] z-20" />
                                <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[#1E90FF] z-20" />
                                <div className="absolute top-1/2 -left-6 w-12 border-t-2 border-[#1E90FF] border-dashed" />
                                <div className="absolute -top-6 left-1/2 h-12 border-l-2 border-[#1E90FF] border-dashed" />

                                <Image
                                    src="/contact.png"
                                    alt="Hardware components"
                                    width={500}
                                    height={350}
                                    className="w-full h-auto object-contain drop-shadow-2xl relative z-10"
                                />

                                {/* Size label */}

                            </div>

                            <div className="pt-12 space-y-4">
                                <p className="text-gray-600 font-bold uppercase tracking-widest text-sm">For Enquiries</p>
                                <div className="space-y-2">
                                    <p className="text-2xl sm:text-3xl font-bold text-gray-900 font-[Montserrat]">+91 1234567890</p>
                                    <p className="text-2xl sm:text-3xl font-bold text-gray-900 font-[Montserrat]">+91 1234567890</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right side: Contact Form */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            custom={0.4}
                            className="bg-white p-8 sm:p-12 shadow-2xl rounded-sm border border-gray-100 flex flex-col gap-8"
                        >
                            <h3 className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-gray-900 border-b border-gray-200 pb-6 mb-2">
                                CONTACT US
                            </h3>

                            <form className="space-y-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div className="space-y-2 group">
                                        <label className="text-xs uppercase font-bold text-gray-400 group-focus-within:text-orange-500 transition-colors">Name</label>
                                        <input type="text" className="w-full border-b border-gray-200 py-2 outline-none focus:border-orange-500 transition-colors bg-transparent" />
                                    </div>
                                    <div className="space-y-2 group">
                                        <label className="text-xs uppercase font-bold text-gray-400 group-focus-within:text-orange-500 transition-colors">Email</label>
                                        <input type="email" className="w-full border-b border-gray-200 py-2 outline-none focus:border-orange-500 transition-colors bg-transparent" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div className="space-y-2 group">
                                        <label className="text-xs uppercase font-bold text-gray-400 group-focus-within:text-orange-500 transition-colors">Phone</label>
                                        <input type="tel" className="w-full border-b border-gray-200 py-2 outline-none focus:border-orange-500 transition-colors bg-transparent" />
                                    </div>
                                    <div className="space-y-2 group">
                                        <label className="text-xs uppercase font-bold text-gray-400 group-focus-within:text-orange-500 transition-colors">Subject</label>
                                        <input type="text" className="w-full border-b border-gray-200 py-2 outline-none focus:border-orange-500 transition-colors bg-transparent" />
                                    </div>
                                </div>

                                <div className="space-y-4 group">
                                    <label className="text-sm font-medium text-gray-600">Tell us about why you are interested to sponsor?</label>
                                    <textarea rows={4} className="w-full border border-gray-200 p-4 outline-none focus:border-orange-500 transition-colors resize-none rounded-sm bg-gray-50" />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#FF8C00] hover:bg-[#FF7F00] text-white py-5 rounded-md text-xl font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
                                >
                                    Send to us
                                </button>
                            </form>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
