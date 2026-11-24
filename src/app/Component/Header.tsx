"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const nav = [
  { id: 1, title: "MEANU", herf: "/Meanu" },
  { id: 2, title: "REWARDS", herf: "/Rewards" },
  { id: 3, title: "GIFT CARDS", herf: "/Gift" },
];

export default function Header() {
  const usepath = usePathname();
  return (
    <div className="flex max-h-screen h-22 text-white text-2xl justify-between w-full bg-[#287BFA] p-5 ">
      <div>
        <Image
          className="ml-20"
          src={"/image/logo.png"}
          alt="Logo"
          height={50}
          width={50}
        />
      </div>
      <div className="flex gap-10 font-bold pt-3 mr-100">
        {nav.map((h) => (
          <div key={h.id} className="transition hover:text-green-400">
            <Link
              href={h.herf}
              className={usepath === h.herf ? "text-green-500" : ""}
            >
              {h.title}
            </Link>
          </div>
        ))}
      </div>
      <h1 className="mt-2.5 font-bold transition hover:text-green-400">
        <Link href={"/"}>Find a store</Link>
      </h1>
      <div className="flex gap-8 mr-14">
        <button className="rounded-full bg-white px-7 py-3 text-black text-[15px] font-bold shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-lg">
          Sign in{" "}
        </button>
        <button className="rounded-full bg-black px-7 py-3 text-white text-[15px] font-bold shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-lg">
          Join now
        </button>
      </div>
    </div>
  );
}
