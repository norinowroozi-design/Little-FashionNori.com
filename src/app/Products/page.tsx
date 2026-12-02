"use client"
import Image from "next/image";
import React from "react";
import {motion} from 'framer-motion'

export default function Products() {
  return (
    <div>
      <motion.div
      initial={{y: 40, opacity: 0}}
      animate={{y: 0, opacity: 1}}
      transition={{duration: 1}}
       className="bg-blue-100 h-80 sm:h-100 w-full mt-5">
        <motion.h1
        initial={{x: -500, opacity: 0}}
        animate={{x: 0, opacity: 1}}
        transition={{duration: 1}}
        className="font-bold text-5xl pt-20 pl-4 mr-30 sm:text-7xl sm:p-20 sm:mr-200 sm:leading-22">
          <span className="text-red-500">Choose your </span> favorite stuffs
        </motion.h1>
      </motion.div>
      <div>
        <motion.h1
        initial={{x: -500, opacity: 0}}
        animate={{x: 0, opacity: 1}}
        transition={{duration: 1}}
        className="text-4xl font-black pl-32 pt-20">New Arrivals</motion.h1>
      </div>
      <motion.div
        initial={{ x: -500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" grid  mt-20 sm:flex justify-center items-center gap-20 sm:gap-7"
      >
        <div>
          <Image
            className="h-100 w-100 hover:shadow-2xl cursor-pointer transition"
            src={"/images/first.png"}
            alt="Picture"
            height={200}
            width={200}
          />
          <h1 className="mt-5 font-bold text-2xl ml-5 cursor-pointer transition hover:text-red-500">
            Tree pot
          </h1>
          <p className="mt-2 ml-5">Original package design from house</p>
          <h1 className="ml-88 -mt-15 text-gray-600">$25</h1>
        </div>
        <div>
          <Image
            className="h-100 w-100 hover:shadow-2xl cursor-pointer transition"
            src={"/images/second.png"}
            alt="Picture"
            height={200}
            width={200}
          />
          <h1 className="mt-5 font-bold text-2xl ml-5 cursor-pointer transition hover:text-red-500">
            Fashion set
          </h1>
          <p className="mt-2 ml-5">custom package</p>
          <h1 className="ml-88 -mt-15 text-gray-600">$35</h1>
        </div>
        <div>
          <Image
            className="h-100 w-100 hover:shadow-2xl cursor-pointer transition"
            src={"/images/third.png"}
            alt="Picture"
            height={200}
            width={200}
          />
          <h1 className="mt-5 font-bold text-2xl ml-5 cursor-pointer transition hover:text-red-500">
            Juice Drinks
          </h1>
          <p className="mt-2 ml-5">Nature made another world</p>
          <h1 className="ml-88 -mt-15 text-gray-600">$45</h1>
        </div>
      </motion.div>

      <div>
        <motion.h1 
          initial={{x: -500, opacity: 0}}
          animate={{x: 0, opacity: 1}}
          transition={{duration: 1}}
        className="text-4xl font-black pl-32 pt-20">Popular</motion.h1>
      </div>
      <motion.div
        initial={{ x: -500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" grid  mt-20 sm:flex justify-center items-center gap-20 sm:gap-7"
      >
        <div>
          <Image
            className="h-100 w-100 hover:shadow-2xl cursor-pointer transition"
            src={"/images/product/men.jpeg"}
            alt="Picture"
            height={200}
            width={200}
          />
          <h1 className="mt-5 font-bold text-2xl ml-5 cursor-pointer transition hover:text-red-500">
            Package
          </h1>
          <p className="mt-2 ml-5">Original package design from house</p>
          <h1 className="ml-88 -mt-15 text-gray-600">$50</h1>
        </div>
        <div>
          <Image
            className="h-100 w-100 hover:shadow-2xl cursor-pointer transition"
            src={"/images/product/bottle.jpeg"}
            alt="Picture"
            height={200}
            width={200}
          />
          <h1 className="mt-5 font-bold text-2xl ml-5 cursor-pointer transition hover:text-red-500">
            Bottle
          </h1>
          <p className="mt-2 ml-5">Package design</p>
          <h1 className="ml-88 -mt-15 text-gray-600">$100</h1>
        </div>
        <div>
          <Image
            className="h-100 w-100 hover:shadow-2xl cursor-pointer transition"
            src={"/images/product/med.jpeg"}
            alt="Picture"
            height={200}
            width={200}
          />
          <h1 className="mt-5 font-bold text-2xl ml-5 cursor-pointer transition hover:text-red-500">
            Medicine
          </h1>
          <p className="mt-2 ml-5">Original design from house</p>
          <h1 className="ml-88 -mt-15 text-gray-600">$200</h1>
        </div>
      </motion.div>
    </div>
  );
}
