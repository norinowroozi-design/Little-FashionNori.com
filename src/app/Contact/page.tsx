"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Contact() {
  return (
    <div className="mt-5">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="  grid h-160 bg-blue-100 sm:h-120 w-full sm:flex sm:gap-1 sm:pl-30 items-center justify-center"
      >
        {/* title of main */}
        <motion.div
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="font-black text-5xl pl-8 pr-15 leading-14 sm:leading-22 pt-5 sm:pt-0 sm:pr-10 sm:pl-0 sm:text-7xl">
            {" "}
            <span className="text-red-500">Say hello to us</span> love to hear
            you
          </h1>
        </motion.div>
        {/* image of main */}
        <div>
          <Image
            className=" h-80 w-120 sm:h-120 sm:w-180 sm:mr-100"
            src={"/images/header/contact.jpg"}
            alt="Picture"
            height={400}
            width={400}
          />
        </div>
      </motion.div>
      {/* contact */}
      <div className=" grid sm:flex">
        <div>
          {/* title of contact */}
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl font-black p-10 sm:p-30"
          >
            Let&apos;s <span className="text-red-500">begin</span>
          </motion.h1>
          {/* inputs of contact */}
          <motion.div
            initial={{ x: -500, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className=" sm:-mt-15"
          >
            <input
              className=" ml-10 sm:ml-30 h-15 w-107 sm:w-140 border-2 pl-5 border-gray-300 rounded-2xl"
              type="text"
              placeholder="Full name"
            />
            <input
              className=" ml-10 sm:ml-30 h-15 w-107 sm:w-140 border-2 pl-5 mt-5 border-gray-300 rounded-2xl"
              type="email"
              placeholder="Email address"
            />
            <input
              className=" ml-10 sm:ml-30 h-15 w-107 sm:w-140 border-2 pl-5 mt-5 border-gray-300 rounded-2xl"
              type="text"
              placeholder="Subject"
            />
            <input
              className=" ml-10 sm:ml-30 h-40 w-107 sm:w-140 mt-5 border-2 pl-5 border-gray-300 rounded-2xl"
              type="text"
              placeholder="Tell us about the project"
            />
            <br />
            <button className="bg-black h-15 w-55 ml-10 text-white font-bold rounded-full border-0 border-red-300 mt-8 sm:mt-5 sm:ml-30 cursor-pointer shadow-2xl transition hover:bg-red-600">
              SEND
            </button>
          </motion.div>
        </div>
        <div>
          {/* info of contact */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full sm:mt-42 sm:mr-200 border-0 px-13 py-10 sm:px-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* New Business */}
              <div className="border-b border-gray-200 py-8 sm:ml-23 md:border-r md:pr-8">
                <h2 className="mb-6 text-xl font-semibold">New Business</h2>
                <a
                  href="mailto:hello@company.com"
                  className="text-sm font-semibold text-gray-500 hover:text-black transition"
                >
                  HELLO@COMPANY.COM
                </a>
              </div>

              {/* Main Studio */}
              <div className="border-b border-gray-200 sm:mr-20  py-8 md:pl-8">
                <h2 className="mb-6 text-xl font-semibold">Main Studio</h2>
                <a
                  href="mailto:studio@company.com"
                  className="text-sm font-semibold text-gray-500 hover:text-black transition"
                >
                  STUDIO@COMPANY.COM
                </a>
              </div>

              {/* Our Office */}
              <div className="py-8 md:border-r sm:ml-23 md:pr-8">
                <h2 className="mb-6 text-xl font-semibold">Our Office</h2>
                <p className="text-lg leading-8 text-gray-500">
                  Akershusstranda 20, 0150
                  <br />
                  Oslo, Norway
                </p>
              </div>

              {/* Our Socials */}
              <div className="py-8 md:pl-8">
                <h2 className="mb-6 text-xl sm:mr-20 font-semibold">
                  Our Socials
                </h2>

                <div className="flex gap-3 text-gray-500">
                  <a href="#" className="hover:text-black transition">
                    Messenger
                  </a>
                  <a href="#" className="hover:text-black transition">
                    YouTube
                  </a>
                  <a href="#" className="hover:text-black transition">
                    Instagram
                  </a>
                  <a href="#" className="hover:text-black transition">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
