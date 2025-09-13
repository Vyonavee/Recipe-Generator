import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-4">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold text-gray-800 mb-6"
      >
        Cook Smarter, Not Harder 🍲
      </motion.h2>
      <p className="max-w-xl text-lg text-gray-600 mb-8">
        Enter your ingredients and let AI suggest delicious recipes from around
        the world. Save your favorites and upgrade for endless options!
      </p>
      <motion.button
        whileHover={{ scale: 1.1 }}
        className="px-6 py-3 bg-red-500 text-white text-lg rounded-lg shadow-md hover:bg-red-600 transition"
      >
        Try it Now
      </motion.button>
    </section>
  );
}

export default Hero;
