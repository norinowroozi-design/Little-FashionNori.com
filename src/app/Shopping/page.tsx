"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { useState } from "react";
import CartModal from "./components/CartModal";

export default function Shopping() {
  const [quantity, setQuantity] = useState("1");
  const [activeTab, setActiveTab] = useState("Details");
  const [cartOpen, setCartOpen] = useState(false);
  const product = {
    name: "Tree pot",
    price: 25,
    image: "/images/product.jpg",
    color: "Black",
    size: "S/S",
  };

  return (
    <div>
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
          className="font-bold text-5xl pt-20 leading-16 pl-4 mr-10 sm:text-7xl sm:p-20 sm:mr-180 sm:leading-22"
        >
          <span className="text-red-500">We provide you </span> Fashionable
          Stuffs
        </motion.h1>
      </motion.div>
      <div className=" grid sm:flex gap-10 justify-center items-center mt-20 sm:mr-30 ml-4 sm:ml-20">
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Image
            className=" h-100 w-md sm:h-140 sm:w-260"
            src={"/images/product/shop.jpeg"}
            alt="Picture"
            height={400}
            width={400}
          />
        </motion.div>
        <motion.div
          initial={{ x: 500, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="mt-5 font-bold text-5xl cursor-pointer transition hover:text-red-500">
            Tree pot
          </h1>
          <p className="mt-4  text-gray-400">
            Original package design from house
          </p>
          <h1 className=" ml-100 sm:ml-155 -mt-15 text-gray-600">$25</h1>
          <h1 className="mt-25  font-bold">Description</h1>
          <p className=" mt-5 text-gray-500 sm:text-2xl pr-3">
            Over three years in business, We have had the chance to work on a
            variety of projects, with companies
          </p>
          <div>
            <div className="w-full max-w-3xl mt-12 pr-3">
              {/* Quantity & Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4 w-full">
                {/* Quantity Select */}
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full sm:w-1/2 h-16 border border-gray-300 bg-white px-4 text-gray-800 outline-none focus:border-black"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>

                {/* Add to Cart */}
                <button
                  onClick={() => setCartOpen(true)}
                  className={
                    "w-full sm:w-1/2 h-16 bg-black text-white hover:bg-gray-800 transition duration-300"
                  }
                >
                  ADD TO CART
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-8 mt-8">
                <button
                  onClick={() => setActiveTab("Details")}
                  className={`text-sm transition ${
                    activeTab === "Details"
                      ? "text-black"
                      : "text-gray-400 hover:text-black"
                  }`}
                >
                  Details
                </button>

                <button
                  onClick={() => setActiveTab("Delivery")}
                  className={`text-sm transition ${
                    activeTab === "Delivery"
                      ? "text-black"
                      : "text-gray-400 hover:text-black"
                  }`}
                >
                  Delivery and Payment
                </button>
              </div>

              {/* Tab Content */}
              <div className="mt-6 text-gray-500 text-sm leading-7">
                {activeTab === "Details" ? (
                  <p>
                    This product is carefully designed with high-quality
                    materials. We focus on quality, comfort, and a simple modern
                    design.
                  </p>
                ) : (
                  <p>
                    Delivery options and payment methods are available during
                    checkout. Delivery times may vary depending on your
                    location.
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <CartModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        product={product}
        quantity={Number(quantity)}
      />
      <div>
        <hr className="text-gray-300 mt-30" />
        <div>
          <motion.h1
            initial={{ x: -500, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-4xl font-black pl-18 sm:pl-32 pt-20"
          >
            You might also like
          </motion.h1>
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
      </div>
    </div>
  );
}
