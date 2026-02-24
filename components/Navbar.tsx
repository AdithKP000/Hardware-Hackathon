import Image from "next/image";
import { motion, type Variants } from "framer-motion";
// Animation variants
import { fadeUp, fadeIn, slideLeft, slideRight, scaleIn } from "../utils/animations";

const broche = { fontFamily: "'Broche', 'Arial Narrow', Arial, sans-serif" };

export default function Navbar() {
    return (
        <motion.nav
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            custom={0}
            className="relative z-10 flex items-center justify-center  px-9 h-20 "
        >
            <div className="flex items-center center gap-8 justify-between w-[95%] shadow-lg border border-white rounded-xl">


                {/* Logo */}
                <motion.div
                    variants={slideLeft}
                    initial="hidden"
                    animate="visible"
                    custom={0.1}
                    className="flex items-center gap-2"
                    style={{ padding: "0.5vw", margin: "0.5vw" }}
                >
                    <img src="/logofull.png" alt="Logo" />
                </motion.div>

                {/* Nav Links */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.15}
                    className="flex items-center gap-8"
                >
                    {["Home", "About", "Timeline", "Guidelines"].map((link, i) => (
                        <motion.a
                            key={link}
                            href="#"
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={0.2 + i * 0.05}
                            className={`text-[13px] tracking-[0.12em] uppercase text-[#111] no-underline pb-0.5 cursor-pointer
                  ${link === "Home" ? "font-bold border-b-2 border-[#111]" : "font-medium"}`}
                            whileHover={{ opacity: 0.6 }}
                            transition={{ duration: 0.15 }}
                        >
                            {link}
                        </motion.a>
                    ))}
                </motion.div>

                {/* Register Button */}
                <motion.button
                    variants={slideRight}
                    initial="hidden"
                    animate="visible"
                    custom={0.2}
                    whileHover={{ scale: 1.04, filter: "brightness(1.1)" }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-[#f57c00] text-white font-bold text-lg tracking-[0.15em] uppercase  border-none rounded-[6px] cursor-pointer"
                    style={{ padding: "0.5vw", margin: "0.5vw" }}
                >
                    Register
                </motion.button>
            </div>
        </motion.nav>
    )
}