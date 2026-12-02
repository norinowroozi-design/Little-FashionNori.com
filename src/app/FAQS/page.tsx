"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    title: "What is this Little Fashion?",
    answer:
      "Little Fashion is a free Bootstrap 5 website template for everyone. There are 8 HTML pages included in this template and you can expand more pages as you need.",
  },
  {
    title: "What is Tooplate website?",
    answer:
      "Tooplate is a website where you can find free website templates and use them to create your own website.",
  },
  {
    title: "How do I support your website?",
    answer:
      "You can support our website by sharing our content, giving feedback, and helping us reach more people.",
  },
];

const products = [
  {
    title: "What is Fashion Design?",
    answer:
      "Fashion design is the art of creating clothing, accessories, and styles by combining creativity, colors, materials, and different ideas.",
  },
  {
    title: "How do I use the product?",
    answer:
      "You can explore our products, choose the item you like, and follow the instructions provided to use it.",
  },
];

export default function FAQS() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenItem((current) => (current === id ? null : id));
  };

  const renderAccordion = (items: typeof questions, section: string) => {
    return items.map((item, index) => {
      const id = `${section}-${index}`;
      const isOpen = openItem === id;

      return (
        <div key={id} className="border-b border-gray-200">
          {/* Question */}
          <button
            onClick={() => toggleItem(id)}
            className="flex w-full items-center justify-between gap-6 py-8 text-left"
            aria-expanded={isOpen}
          >
            <span className="text-xl sm:text-2xl font-normal text-gray-900">
              {item.title}
            </span>

            {/* Arrow */}
            <svg
              className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m6 9 6 6 6-6"
              />
            </svg>
          </button>

          {/* Answer Animation */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="pb-8 text-base sm:text-lg leading-8 text-gray-600">
                  {item.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    });
  };

  return (
    <section>
      {/* Hero Section */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="bg-blue-100 h-80 sm:h-100 w-full mt-5"
      >
        <motion.h1
          initial={{ x: -500, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-bold text-5xl pt-20 pl-4 mr-30 sm:text-7xl sm:p-20 sm:mr-120 sm:leading-22"
        >
          <span className="text-red-500">Your favorite questions </span> and our
          answers to them
        </motion.h1>
      </motion.div>

      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* General Information */}
        <div className="mt-20 ml-5 sm:ml-20">
          <h2 className="text-4xl font-black mb-6">General Info.</h2>

          <div className="max-w-4xl">{renderAccordion(questions, "about")}</div>
        </div>

        {/* Products Heading */}
        <h2 className="mt-20 ml-5 sm:ml-20 mb-8 text-4xl sm:text-5xl font-bold text-black">
          About <span className="text-orange-600">our products</span>
        </h2>

        {/* Products Accordion */}
        <div className="max-w-4xl ml-5 sm:ml-20">
          {renderAccordion(products, "products")}
        </div>
      </motion.div>
    </section>
  );
}
