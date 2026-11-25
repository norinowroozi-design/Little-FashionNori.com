"use client";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="flex justify-between p-10 ml-15 mr-15">
      {/* logo */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="font-black text-3xl">Lobe</h1>
      </motion.div>
      {/* Main list */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <ul className="flex gap-12 text-lg mt-4 ml-30">
          <li className="group relative cursor-pointer text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:text-blue-500">
            Overview
          </li>
          <li className="group relative cursor-pointer text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:text-blue-500">
            Examples
          </li>
          <li className="group relative cursor-pointer text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:text-blue-500">
            Tour
          </li>
          <li className="group relative cursor-pointer text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:text-blue-500">
            Blog
          </li>
          <li className="group relative cursor-pointer text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:text-blue-500">
            Help
          </li>
        </ul>
      </motion.div>
      {/* Button of header */}
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.button
          whileHover={{
            scale: 1.08,
            y: -4,
            boxShadow: "0px 12px 30px rgba(59, 130, 246, 0.4)",
          }}
          whileTap={{
            scale: 0.94,
            y: 0,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 15,
          }}
          className="group relative overflow-hidden rounded-3xl bg-blue-500 px-6 py-4 font-bold text-white shadow-lg shadow-blue-500/20"
        >
          <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-cyan-400 to-blue-600 transition-transform duration-500 group-hover:translate-x-0" />

          <span className="relative z-10 flex items-center gap-2">
            Download
            <motion.span
              className="inline-block"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.span>
          </span>
        </motion.button>
      </motion.div>
    </header>
  );
}
