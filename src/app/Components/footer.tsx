import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <div>
        {/* Underline */}
      <motion.div
        initial={{ x: -500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 2 }}
        className="h-0.5 w-300 ml-42 bg-linear-to-r from-transparent via-blue-500 to-transparent mt-20"
      ></motion.div>
      {/* footer list */}
      <motion.div
        initial={{ opacity: 0, y: 200 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-20 flex gap-30 ml-65"
      >
        {/* list 1 */}
        <div>
          <h1 className="font-bold">Lobe</h1>
          <ul className="mt-5 space-y-2">
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              A product by NorAqa
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              All rights resvered
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              NorAqa 2026
            </li>
          </ul>
        </div>
        {/* list 2 */}
        <div>
          <h1 className="font-bold">About</h1>
          <ul className="mt-5 space-y-3">
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Download
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Overview
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Examples
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Blog
            </li>
          </ul>
        </div>
        {/* list 3 */}
        <div>
          <h1 className="font-bold">General</h1>
          <ul className="mt-5 space-y-3">
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Notice
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              License
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Press Inquiry
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Press Images
            </li>
          </ul>
        </div>
        {/* list 4 */}
        <div>
          <h1 className="font-bold">Resources</h1>
          <ul className="mt-5 space-y-3">
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Help
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Tour
            </li>
            <li className="group relative cursor-pointer text-gray-500 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Contact
            </li>
            <li className="group relative cursor-pointer text-gray-600 transition-all duration-300 hover:translate-x-2 hover:text-[#08cfb0]">
              Privacy
            </li>
          </ul>
        </div>
        {/* list 5 */}
        <div>
          <div className="flex items-center gap-4">
            {/* Messenger */}
            <a
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#08cfb0] text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 2C6.48 2 2 6.15 2 11.27c0 2.77 1.32 5.25 3.4 6.9V22l3.49-1.92c.99.28 2.03.43 3.11.43 5.52 0 10-4.15 10-9.27S17.52 2 12 2zm1 12.45-2.55-2.72-4.98 2.72 5.48-5.82 2.62 2.72 4.92-2.72-5.49 5.82z" />
              </svg>
            </a>

            {/* Twitter / X */}
            <a
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#08cfb0] text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-black hover:shadow-lg hover:shadow-black/30"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.42L5.56 22H2.44l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2zm-1.1 18h1.73L7.27 3.9H5.41L17.8 20z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#08cfb0] text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/30"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </a>
          </div>
        </div>
      </motion.div>
      <div>
        <br />
        <br />
        <br />
      </div>
    </div>
  );
}
