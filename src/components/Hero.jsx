import { motion } from "framer-motion";
import heroBg from "../assets/hero-bg.svg";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center relative text-white"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.h1
        className="text-5xl md:text-7xl font-bold mb-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        We Design. We Build. We Innovate.
      </motion.h1>

      <motion.p
        className="text-lg md:text-2xl max-w-2xl mb-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        A creative digital studio crafting world-class experiences for your
        brand.
      </motion.p>

      <motion.div
        className="flex gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <a
          href="#services"
          className="px-6 py-3 rounded-full bg-white text-indigo-600 font-semibold shadow-md hover:scale-105 transition"
        >
          Get Started
        </a>
        <a
          href="#work"
          className="px-6 py-3 rounded-full border-2 border-white font-semibold hover:bg-white hover:text-indigo-600 transition"
        >
          Our Work
        </a>
      </motion.div>
    </section>
  );
}
