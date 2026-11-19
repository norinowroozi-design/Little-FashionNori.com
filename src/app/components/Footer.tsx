"use client";

import Link from "next/link";

export default function Footer() {
  const footerSections = [
    {
      title: "Platform",
      links: [
        "pricing",
        "Sign up free",
        "Demo",
        "Community",
        "Website builder",
        "Digital products",
      ],
    },
    {
      title: "Support",
      links: [
        "Contact Us",
        "Help center",
        "Hire a Podia pro",
        "Creator community",
        "Podia 101",
      ],
    },
    {
      title: "Features",
      links: [
        "Online courses",
        "Downloads",
        "Websites",
        "Coaching",
        "Email marketing",
        "All features",
      ],
    },
    {
      title: "Compare",
      links: [
        "Kajabi",
        "Teachable",
        "Thinkific",
        "Patreon",
        "Gumroad",
        "Podia alternatives",
      ],
    },
    {
      title: "Resources",
      links: [
        "Examples",
        "Creator stories",
        "Blog",
        "Free tools",
        "All resources",
      ],
    },
    {
      title: "Podia",
      links: [
        "Jobs",
        "About",
        "Branding",
        "Reviews",
        "Refer-a-creator",
        "Affiliates",
      ],
    },
    {
      title: "Social",
      links: ["Twitter", "Facebook", "Instagram", "YouTube"],
    },
  ];

  return (
    <footer className="relative min-h-140 w-full mt-10 bg-linear-to-br from-[#fffdfb] via-[#fcf3e8] to-[#f9e8d2]">
      <div className="mx-auto max-w-284 px-6 pt-20 pb-10">
        <div className="space-y-5">
          {footerSections.map((section) => (
            <div
              key={section.title}
              className="flex flex-wrap items-center gap-x-2"
            >
              <span className="font-serif text-[18px] font-bold text-black">
                {section.title}
              </span>

              {section.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-serif text-[18px] font-bold italic text-black underline decoration-1 underline-offset-2 transition-colors duration-200 hover:text-purple-600"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-16 font-serif text-[15px] font-bold text-black">
          Podia Labs, Inc. @ 2023{" "}
          <Link href="#" className="underline hover:text-purple-600">
            Terms
          </Link>{" "}
          <Link href="#" className="underline hover:text-purple-600">
            Privacy
          </Link>
        </div>
      </div>
      <button
        aria-label="Help"
        className="absolute bottom-5 right-5 flex h-15.5 w-15.5 items-center justify-center rounded-full bg-purple-600 text-[48px] font-bold leading-none text-yellow-300 shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-purple-700"
      >
        ?
      </button>
    </footer>
  );
}
