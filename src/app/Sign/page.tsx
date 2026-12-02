"use client";
import { motion } from "framer-motion";
import React from "react";

export default function Sign() {
  return (
    <motion.div
      initial={{ y: 150, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className=" grid items-center justify-center mt-5"
    >
      <h1 className="  text-5xl sm:text-7xl text-center mt-15 font-black">
        Sign In{" "}
      </h1>
      <div>
        <input
          className="border-2 mt-15 border-gray-300 rounded-2xl pl-5 w-100 sm:w-150 h-15"
          type="email"
          placeholder="Email address"
        />
        <br />
        <input
          className="border-2 mt-5 border-gray-300 rounded-2xl pl-5 w-100 sm:w-150 h-15"
          type="password"
          placeholder="Password"
        />
        <br />
        <button
          className="bg-black h-15 mt-5 w-100 sm:w-150 rounded-full cursor-pointer transition text-white font-bold
         hover:bg-red-500"
        >
          SIGN IN
        </button>
        <h1 className=" sm:text-2xl text-center mt-5 text-gray-500">
          Do not have an account?{" "}
          <span className="text-gray-500 hover:text-red-500 cursor-pointer">
            Create one
          </span>
        </h1>
      </div>
    </motion.div>
  );
}
