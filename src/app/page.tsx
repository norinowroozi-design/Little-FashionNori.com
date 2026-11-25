"use client";
import React from "react";
import Header from "./Components/Header";
import VideoSection from "./Components/video";
import { motion } from "framer-motion";
import Footer from "./Components/footer";


export default function page() {
  return (
    <div>
      {/* Header link */}
      <Header />
      {/* main page start */}
      <div className="text-center pt-15">
        <motion.h1
          initial={{ y: -30 , opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl font-black"
        >
          Lobe <span className="text-blue-500">Tour</span>
        </motion.h1>
        <motion.p
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-5 text-2xl ml-110 mr-110"
        >
          Build your first machine learning model in ten minutes. No code or
          experience required.
        </motion.p>
      </div>
      {/* Video part */}
      <VideoSection />
      {/* Mian page center */}
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
          className="font-black text-6xl ml-120 mr-120 leading-20"
        >
          Train your app with Lobe
        </motion.h1>
        <motion.div
          initial={{ x: 800, opacity: 0 }}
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
            className="group relative overflow-hidden rounded-3xl bg-blue-500 px-6 py-4 font-bold text-white shadow-lg shadow-blue-500/20 mt-10"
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
      </div>
      {/* Main page part end  */}

      {/* footer */}
      <Footer />
    </div>
  );
}
