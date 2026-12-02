"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <div className="mt-30 h-190 sm:h-90 w-full bg-black">
      <div className=" grid sm:flex gap-10 sm:gap-50 pl-8 pt-20  sm:p-22">
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-white font-bold text-2xl">
            <span className="text-gray-500 hover:text-red-500 cursor-pointer">
              Little
            </span>{" "}
            Fashion
          </h1>
          <ul className="text-gray-500 mt-8 space-y-5">
            <li>
              Copyright © 2022{" "}
              <span className="font-bold"> Little Fashion</span>
            </li>
            <li>
              Designed by{" "}
              <span className="text-gray-500 hover:text-red-500 cursor-pointer">
                Tooplate
              </span>
            </li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-white font-bold text-2xl">Sitemap</h1>
          <ul className="mt-8 space-y-5">
            <li className="text-gray-500 hover:text-white cursor-pointer">
              Story
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer">
              Privacy policy
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer">
              Contact
            </li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <ul className="mt-16 space-y-5">
            <li className="text-gray-500 hover:text-white cursor-pointer">
              Products
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer">
              FAQS
            </li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ x: 500, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-white font-bold text-2xl">Social</h1>
          <ul className="flex gap-5 mt-8 inverted-colors:bg-gray-500">
            <li>
              <Image
                src={"/images/youtube.png"}
                alt="Logo"
                height={20}
                width={20}
              />
            </li>
            <li>
              <Image
                src={"/images/mail.png"}
                alt="Logo"
                height={20}
                width={20}
              />
            </li>
            <li>
              <Image
                src={"/images/telephone.png"}
                alt="Logo"
                height={20}
                width={20}
              />
            </li>
            <li>
              <Image
                src={"/images/twitter.png"}
                alt="Logo"
                height={20}
                width={20}
              />
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
