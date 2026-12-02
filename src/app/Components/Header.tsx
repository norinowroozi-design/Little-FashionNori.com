"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { motion } from "framer-motion";

// list of headers

const navs = [
  { id: 1, title: "Home", href: "/" },
  { id: 2, title: "Story", href: "/Story" },
  { id: 3, title: "Products", href: "/Products" },
  { id: 4, title: "FAQS", href: "/FAQS" },
  { id: 5, title: "Contact", href: "/Contact" },
];

export default function Header() {
  const usepath = usePathname();
  return (
    <div className=" flex justify-between pl-5 pr-4 pt-9 sm:p-10 sm:px-25 h-20 w-full bg-white">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1, rotate: 360 }}
        transition={{ duration: 1 }}
        className="sm:hidden"
      >
        {/* Image of menu */}
        <Image
          className="flex -mt-2 cursor-pointer"
          src={"/images/menu.png"}
          alt="Menu"
          height={50}
          width={50}
        />
      </motion.div>
      {/* title of header */}
      <div>
        <motion.h1
          initial={{ x: -150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className=" text-red-500 text-2xl  font-black sm:text-red-500 sm:font-black sm:text-2xl cursor-pointer"
        >
          Little <span className="text-black hover:text-red-500">Fashion</span>
        </motion.h1>
      </div>
      {/* list of header */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" hidden sm:flex gap-12 mt-1 text-gray-500 text-[18px]"
      >
        {navs.map((h) => (
          <div className="" key={h.href}>
            <Link
              href={h.href}
              className={
                usepath === h.href
                  ? " text-red-500 underline"
                  : "hover:text-red-500 hover:underline"
              }
            >
              {h.title}
            </Link>
          </div>
        ))}
      </motion.div>
      {/* buttons of header */}
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" space-x-2 sm:space-x-6 mt-0.3 sm:-mt-2"
      >
        <button className="  bg-black h-9 w-20   text-white rounded-full     sm:bg-black sm:h-12 sm:w-30 sm:text-white sm:font-bold sm:rounded-4xl cursor-pointer shadow-2xl transition hover:bg-red-600">
          <Link href={"/Sign"}>Sign In</Link>
        </button>
        <button className=" bg-black h-9 w-20  text-white rounded-full  sm:bg-black sm:h-12 sm:w-30 sm:text-white sm:font-bold sm:rounded-4xl cursor-pointer shadow-2xl transition hover:bg-red-600">
        <Link href={"/Shopping"}>Shop</Link>
        </button>
      </motion.div>
    </div>
  );
}
