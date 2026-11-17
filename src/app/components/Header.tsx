import Link from "next/link";
import React from "react";

const navs = [
  { id: 1, title: "Home", herf: "/Home" },
  { id: 2, title: "Product", herf: "/Product" },
  { id: 3, title: "Main", herf: "/" },
  { id: 4, title: "About", herf: "/About" },
  { id: 5, title: "Contact", herf: "/Contact" },
];

export default function Header() {
  return (
    <div className="flex justify-end pr-25 h-20 bg-black text-white font-bold gap-18 pt-6 text-2xl">
      {navs.map((t) => (
        <div key={t.id}>
          <Link href={t.herf}>
            <h1>{t.title}</h1>
          </Link>
        </div>
      ))}
    </div>
  );
}
