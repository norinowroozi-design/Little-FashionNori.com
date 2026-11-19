"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

import { useState } from "react";

const productTypes = [
  {
    title: "Online course",
    description: "Create a series of lessons with files, posts, and quizzes.",
  },
  {
    title: "Digital download",
    description: "Offer a file or collection of files for download.",
  },
];

export default function Main() {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState("Online course");
  return (
    <div>
      <div className="mt-25 ml-50 mr-200">
        <h3>DIGITAL PRODUCTS</h3>
        <h1 className="font-bold mt-4 text-4xl">
          Sell online courses, coaching sessions, webinars, workshops, ebooks,
          and anything you can think of on Podia
        </h1>
        <p className="mt-2 font-medium mr-20">
          Get everything you need in one place that you own. Podia takes care of
          hosting products, taking payments, and getting prodcucts to your
          customers, And you always control your own work.
        </p>
        <div className="mt-8">
          <Link
            href="#"
            className="rounded-full  bg-blue-600 px-8  py-3 text-[15px] font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
          >
            Get your free account
          </Link>
        </div>
      </div>
      <div className="flex min-h-screen items-center justify-end -mt-140 mr-35 px-4 py-12">
        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">New product</h2>
            <p className="mt-2 text-sm text-gray-500">
              Create a new product for your online business.
            </p>
          </div>
          <div className="mb-8">
            <label className="mb-3 block text-sm font-semibold text-gray-800">
              Choose name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Free guide on creating your first product"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-gray-800">
              Choose type
            </h3>

            <div className="space-y-1">
              {productTypes.map((type) => (
                <label
                  key={type.title}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition-all duration-200
          ${
            selected === type.title
              ? "border-blue-500 bg-blue-50/60"
              : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
          }`}
                >
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">
                      {type.title}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {type.description}
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="productType"
                    value={type.title}
                    checked={selected === type.title}
                    onChange={() => setSelected(type.title)}
                    className="h-4 w-4 shrink-0 accent-blue-600"
                  />
                </label>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              if (!name.trim()) {
                alert("Please enter a product name.");
                return;
              }

              alert(`Product: ${name}\nType: ${selected}`);
            }}
            className="mt-8 w-full font-bold rounded-xl bg-blue-600 py-3.5 text-sm text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 active:translate-y-0"
          >
            Create product
          </button>
        </div>
      </div>
      {/* Home finish */}
      <div>
        <h1 className="text-center text-3xl font-bold ml-90 mr-90 ">
          All you have to do is make the product. Podia takes care of the
          detials for you.
        </h1>
        <p className="text-center font-bold mt-5 ml-80 mr-80">
          Podia lets you make your sales page, take payments, and give your
          customers access all in one place. Host and seel your products without
          needing to figure out a handful of new tools.
        </p>
        <div className="flex p-20 justify-center gap-9">
          <div>
            <Image
              className="ml-50"
              src={"/image1/s1.png"}
              alt="Logo"
              width={50}
              height={50}
            />
            <h3 className="ml-23 mt-2 font-bold">
              Checkout and sales are handled for you
            </h3>
            <p className="mt-4 ml-15">
              You do not have to figure out a bunch of tools of website embeds.
              Just connect a payment provider and your Podia site takes care of
              payments for you.
            </p>
          </div>
          <div>
            <Image
              className="ml-50"
              src={"/image1/s2.png"}
              alt="Logo"
              width={50}
              height={50}
            />
            <h3 className="ml-23 mt-2 font-bold">
              Your customers log in, and your products
            </h3>
            <p className="mt-4 ml-15">
              You do not have to figure out a bunch of tools of website embeds.
              Just connect a payment provider and your Podia site takes care of
              payments for you.
            </p>
          </div>
          <div>
            <Image
              className="ml-50"
              src={"/image1/s3.png"}
              alt="Logo"
              width={50}
              height={50}
            />
            <h3 className="ml-23 font-bold mt-2">
              Upload your product. Make your sales page
            </h3>
            <p className="mt-4 ml-15">
              You do not have to figure out a bunch of tools of website embeds.
              Just connect a payment provider and your Podia site takes care of
              payments for you.
            </p>
          </div>
        </div>
        <div className="mt-25">
          <h1 className="text-center font-bold text-3xl">
            What kinds of products can you sell with Podia?
          </h1>
          <p className="text-center mt-3">
            Podia gives you the flexbility to sell whatever you want, That means
            you have more ways to grow your creator business.
          </p>
        </div>
        <div className="flex gap-20 mt-30 justify-center">
          <div className="ml-60 mt-5 ">
            <h3>ONLINE CORUSE</h3>
            <h1 className="font-bold text-2xl mt-2">
              Beautiful online courses you can build in moments
            </h1>
            <p className="mt-4">
              Make a Beautiful online course for your cusomters. Podia hosts
              your course. That means all the lessons, files, and videos you
              want handled for you.
            </p>
            <div className="mt-8">
              <Link
                href="#"
                className="rounded-full  bg-blue-600 px-8  py-3 text-[15px] font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Learn more about course
              </Link>
            </div>
          </div>
          <div className="mr-60">
            <Image
              className="h-80 w-300 rounded-2xl"
              src={"/image1/two.jpg"}
              alt="Picture"
              width={400}
              height={400}
            />
          </div>
        </div>
        <h1 className="text-center mt-20 font-bold text-2xl ml-40 mr-40">
          I have wanted to offer-e-course for a while but always felt
          overwhelmed with how to set it up. Podia has made it super easy.
        </h1>
        <p className="text-center font-bold mt-5">
          -- Joy Cho, Oh Joy! Academy
        </p>
        <div className="flex gap-20 mt-30 justify-center">
          <div className="ml-60 mt-5 ">
            <h3>DIGITAL DOWNLOAD</h3>
            <h1 className="font-bold text-2xl mt-2">
              Ebooks, templates, and any file type you can think of
            </h1>
            <p className="mt-4">
              Have an ebook to sell? Templates you love? Podia makes it easy to
              spin up a sales page and sell ebooks, templates, audio files,
              video files, spreadsheets, and any other file type..
            </p>
            <div className="mt-8">
              <Link
                href="#"
                className="rounded-full  bg-blue-600 px-8  py-3 text-[15px] font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Learn more about downloads
              </Link>
            </div>
          </div>
          <div className="mr-60">
            <Image
              className="h-80 w-300 rounded-2xl"
              src={"/image1/one.jpg"}
              alt="Picture"
              width={400}
              height={400}
            />
          </div>
        </div>
        <h1 className="text-center mt-20 font-bold text-2xl ml-40 mr-40">
          We did not have to stress about technical detials or custom coding.
          Using Podia made selling our first ebook quick, effecient, and fun.
        </h1>
        <p className="text-center font-bold mt-5">
          -- Matt & Steph, Plant-based food bloggers
        </p>
        <div className="h-58 w-250 bg-blue-800 ml-70 mt-30 rounded-2xl">
          <h1 className="text-center font-bold text-white text-3xl pt-10">
            Get your free Podia account
          </h1>
          <p className="text-center text-white pt-10">
            Join the 150,000+ creators who use Podia to create websites, sell
            digital products, and build online communities.
          </p>
          <div className="mt-8">
            <Link
              href="#"
              className="rounded-full  bg-orange-400 px-8 ml-110 py-3 text-[15px] font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-600 hover:shadow-lg"
            >
              Sign up free
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
