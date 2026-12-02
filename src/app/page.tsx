"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div className="min-h-screen mt-5">
        {/* main */}
        <div>
          {/* image */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Image
              className="  h-80 sm:h-170 w-full"
              src={"/images/slideshow/two.jpeg"}
              alt="Pciture"
              height={400}
              width={400}
            />
          </motion.div>
          {/* title of main  */}
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className=" -mt-65 ml-5 sm:-mt-95 sm:ml-30"
          >
            <h1 className="text-white  text-5xl sm:text-6xl font-black">
              New Design
            </h1>
            <p className="text-white mr-30 mt-4 sm:mt-7 sm:text-2xl sm:mr-200">
              Please share this Little Fashion template to your friends. thank
              your for supporting us.
            </p>
            {/* button of main */}
            <button className="bg-black h-15 w-55 text-white font-bold rounded-full border-0 border-red-300 mt-8 sm:mt-16 cursor-pointer shadow-2xl transition hover:bg-red-600">
              EXPLORE PRODUCTS
            </button>
          </motion.div>
        </div>
      </div>
      {/* title for main */}
      <motion.div
        initial={{ x: -700, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" -mt-55 text-4xl text-center p-5 sm:text-center sm:text-5xl font-bold sm:mt-12"
      >
        <h1>
          Get started with <span className="text-red-500">Little</span> Fashion
        </h1>
      </motion.div>
      {/* list of main */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" grid sm:flex sm:p-20"
      >
        <div>
          <ul className=" ml-5 space-y-3 mt-30 sm:ml-10 sm:-mr-100 text-2xl font-bold ">
            <li className="text-red-500 cursor-pointer">
              <span>✔️</span> Introduction
            </li>
            <li className="text-gray-300 transition cursor-pointer hover:text-red-500">
              {" "}
              <span>✔️</span> How we work?
            </li>
            <li className="text-gray-300 transition cursor-pointer hover:text-red-500">
              {" "}
              <span>✔️</span>Capabilites
            </li>
          </ul>
        </div>
        {/* image of main */}
        <div className=" ml-5 sm:ml-70">
          <Image
            className=" mt-10 sm:mt-0  h-90 w-110 sm:h-110 sm:w-380"
            src={"/images/there.jpeg"}
            alt="Picture"
            height={200}
            width={700}
          />
        </div>
        {/* text of main */}
        <div className=" ml-5 mt-5 sm:mt-0 sm:ml-15">
          <h1 className="font-bold mr-40 text-3xl sm:mr-42">
            Good Design <span className="text-red-600">Ideas</span> for{" "}
            <span className="text-red-600">your</span> fashion
          </h1>
          <p className="mt-5 text-[20px] sm:mr-20 text-gray-600">
            Little Fashion templates comes with sign in / sign up pages. product
            listing / product detial, about, FAQS, and contact page.
          </p>
          <p className="mt-4 text-[20px] sm:mr-20 text-gray-600">
            since this HTML template is based on Boostrap 5 CSS library, you can
            feel free to add more components as you need.
          </p>
          <h1 className=" mt-10 sm:mt-24 text-gray-600 font-bold transition-colors hover:text-red-500">
            {/* link of main */}
            <Link className="" href={"/"}>
              LERAN MORE ABOUT US
            </Link>
          </h1>
        </div>
      </motion.div>
      {/* new main */}
      <div className="  mt-15 h-160 sm:mt-0 grid sm:flex sm:h-120 w-full bg-blue-100 sm:gap-20">
        {/* div of image */}
        <motion.div
          initial={{ x: -200, opacity: 0, rotate: 0 }}
          animate={{ x: 0, opacity: 1, rotate: 360 }}
          transition={{ duration: 1 }}
        >
          <Image
            className=" h-80 sm:h-120 w-280"
            src={"/images/woman.jpg"}
            alt="picture"
            height={400}
            width={400}
          />
        </motion.div>
        {/* div of text */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="font-black text-4xl ml-10 sm:ml-0 mt-12 sm:mt-32">
            <span className="text-red-500">Retail</span> shop owners
          </h1>
          <p className="mt-8 sm:text-2xl pr-18 ml-10 sm:ml-0 text-gray-500">
            Credits go to Unsplash and FreePik websites for images used in this
            Little Fashion by Tooplate.
          </p>
          {/* link of main */}
          <h1 className=" mt-10 ml-10 sm:ml-0 sm:mt-20 text-gray-600 font-bold transition-colors hover:text-red-500">
            <Link className="" href={"/"}>
              EXPLORE PRODUCTS
            </Link>
          </h1>
        </motion.div>
      </div>
      {/* new main */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1, rotate: 360 }}
        transition={{ duration: 1 }}
      >
        {/* title */}
        <h1 className="text-center text-3xl sm:text-5xl font-black mt-30">
          Featured Products
        </h1>
      </motion.div>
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
      {/* title */}
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-35"
      >
        <h1 className="text-center font-bold text-gray-500 underline cursor-pointer transition hover:text-red-500 underline-offset-2 ">
          VIEW ALL PRODUCTS
        </h1>
      </motion.div>
    </div>
  );
}
