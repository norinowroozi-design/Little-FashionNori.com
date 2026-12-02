"use client";
import Image from "next/image";
import React, { useState } from "react";
import TeamModal from "../Components/TeamModal";
import { motion } from "framer-motion";

export default function Story() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="mt-6">
      {/* Main */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="  grid h-160 bg-blue-100 sm:h-120 w-full sm:flex sm:gap-14 sm:pl-30 items-center justify-center"
      >
        {/* title of main */}
        <motion.div
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="font-black text-5xl pl-8 pr-50 pt-5 sm:pt-0 sm:pr-0 sm:pl-0 sm:text-7xl">
            {" "}
            <span className="text-red-500">Company</span> Fashion
          </h1>
        </motion.div>
        {/* image of main */}
        <div>
          <Image
            className=" h-80 w-120 sm:h-120 sm:w-180"
            src={"/images/header/business.jpg"}
            alt="Picture"
            height={400}
            width={400}
          />
        </div>
      </motion.div>
      {/* new main */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="bg-gray-300 h-200 sm:h-120 w-full"
      >
        {/* title of main */}
        <motion.h1
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-black pt-25 pl-26 sm:pl-30"
        >
          Meet Our <span className="text-red-500">Team</span>
        </motion.h1>
        {/* div of all shapes */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="  grid gap-6  sm:flex sm:gap-10 items-center justify-center mt-12"
        >
          {/* first shape */}
          <div className="bg-white h-40 w-100 rounded-2xl flex p-10">
            <div>
              <Image
                className=" rounded-full"
                src={"/images/people/3.jpeg"}
                alt="picture"
                height={80}
                width={80}
              />
            </div>
            <div>
              <h1 className="font-black pl-5 pt-4">Don</h1>
              <p className="pl-5 text-gray-700">Product, VP</p>
            </div>
            <div
              onClick={() => setActive(0)}
              className="flex h-13.5 w-13.5 ml-21 mt-4 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#d1d1d1] text-white transition-all duration-300 hover:bg-orange-500 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white text-sm">
                +
              </span>
            </div>
          </div>
          {/* second shape */}
          <div className="bg-white h-40 w-100 rounded-2xl flex p-10">
            <div>
              <Image
                className=" rounded-full"
                src={"/images/people/1.jpeg"}
                alt="picture"
                height={80}
                width={80}
              />
            </div>
            <div>
              <h1 className="font-black pl-5 pt-4">Marie</h1>
              <p className="pl-5 text-gray-700">Founder</p>
            </div>
            <div>
              <div
                onClick={() => setActive(1)}
                className="flex h-13.5 w-13.5 ml-25 mt-4 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#d1d1d1] text-white transition-all duration-300 hover:bg-orange-500 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white text-sm">
                  +
                </span>
              </div>
            </div>
          </div>
          {/* third shape */}
          <div className="bg-white h-40 w-100 rounded-2xl flex p-10">
            <div>
              <Image
                className=" rounded-full"
                src={"/images/people/2.jpeg"}
                alt="picture"
                height={80}
                width={80}
              />
            </div>
            <div>
              <h1 className="font-black pl-5 pt-4">Kelly</h1>
              <p className="pl-5 text-gray-700">Marketing</p>
            </div>
            <div
              onClick={() => setActive(2)}
              className="flex h-13.5 w-13.5 ml-25 mt-4 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#d1d1d1] text-white transition-all duration-300 hover:bg-orange-500 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white text-sm">
                +
              </span>
            </div>
          </div>
        </motion.div>
        {/* end div of shapes */}

        {/* Modal goes here */}
        <TeamModal
          person={
            active === 0
              ? {
                  fullName: "Don Haruko",
                  role: "Product, VP",
                  title:
                    "Over three years in business had the chance to work on variety of projects, with companies",
                  text1:
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                  text2:
                    "Incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse commodo viverra.",
                }
              : active === 1
              ? {
                  fullName: "Marie",
                  role: "Founder",
                  title: "Building the company and creating new opportunities.",
                  text1:
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                  text2: "Quis ipsum suspendisse commodo viverra.",
                }
              : active === 2
              ? {
                  fullName: "Kelly",
                  role: "Marketing",
                  title: "Leading marketing and brand strategy.",
                  text1:
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                  text2: "Quis ipsum suspendisse commodo viverra.",
                }
              : null
          }
          onClose={() => setActive(null)}
        />
      </motion.div>
      <div>
        <motion.h1
          initial={{ x: -800, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl font-black text-center sm:ml-130 sm:mr-130 leading-15 mt-20"
        >
          Customer love, <span className="text-red-500">Little</span> Fashion
        </motion.h1>
        <motion.p
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="sm:text-2xl text-center mt-18 pl-10 pr-10 sm:pl-120 sm:pr-120"
        >
          Over three years in business, we have had the chance to work on a
          variety of projects, with companies who worked with us.
        </motion.p>
        <motion.div
          initial={{ x: 600, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex sm:ml-130 ml-10 mt-7"
        >
          <div>
            <Image
              className=" rounded-full"
              src={"/images/people/3.jpeg"}
              alt="picture"
              height={50}
              width={50}
            />
          </div>
          <div>
            <h1 className="ml-3 mt-4">
              NorAqa, <span className="font-bold"> Digital Art Fashion</span>
            </h1>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
