"use client"
import Link from "next/link";
import React from "react";

const navs = [
  { id: 1, title: "Features", herf: "/" },
  { id: 2, title: "Examples", herf: "/Examples" },
  { id: 3, title: "Pricing", herf: "/pricing" },
  { id: 4, title: "Demo", herf: "/Demo" },
  { id: 5, title: "Resources", herf: "/resources" },
];

export default function Header() {
  return (
    <div className="flex h-20 text-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] justify-between w-full">
      <Link
        href="/"
        className="text-3xl font-extrabold text-blue-600 ml-60 mt-5"
      >
        Podia<span className="text-purple-500">.</span>
      </Link>
      <div className="flex gap-12 mt-8 text-[17px] font-medium  text-gray-700 transition-colors duration-200">
        {navs.map((t) => (
          <div  className="flex gap-5" key={t.id}>
            <Link href={t.herf}>
              {t.title}
            </Link>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-7 mr-30">
        <Link
          href="#"
          className="hidden text-[17px] font-medium text-gray-800 transition-colors hover:text-blue-600 sm:block"
        >
          Login
        </Link>

        <Link
          href="#"
          className="rounded-full bg-blue-600 px-7 py-3 text-[15px] font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
        >
          Sign up free
        </Link>
      </div>
    </div>
  );
}
