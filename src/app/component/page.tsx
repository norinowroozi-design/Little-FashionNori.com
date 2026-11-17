import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Project() {
  return (
    <div>
      <div className="h-20 w-full bg-blue-950 flex justify-between fixed">
        <Image
          className="h-15 w-15 mt-3 ml-5 cursor-pointer"
          src={"/Imagesecond/c1.png"}
          alt="Logo"
          height={100}
          width={100}
        />
        <h1 className="text-white font-bold text-2xl -ml-120 mt-7 cursor-pointer">
          NOWROOZI
        </h1>
        <ul className="text-[#F1F5F9] flex gap-10 mt-8 pr-10 font-bold">
          <li className="hover:text-[#FF9200] transition-colors duration-300">
            <Link href={"#How"}>HOW IT WORKS</Link>
          </li>
          <li className="hover:text-[#FF9200] transition-colors duration-300">
            <Link href={"#Work"}>WORKFLOWS</Link>
          </li>
          <li className=" hover:text-[#FF9200] transition-colors duration-300">
            <Link href={"#Down"}>DOWNLOAD</Link>
          </li>
          <li className=" hover:text-[#FF9200] transition-colors duration-300">
            <Link href={"#second"}>BLOG</Link>
          </li>
          <li className=" hover:text-[#FF9200] transition-colors duration-300">
            <Link href={"#third"}>SUPPORT</Link>
          </li>
          <li className=" hover:text-[#FF9200] transition-colors duration-300">
            <Link href={"#fourth"}>SHOP</Link>
          </li>
          <li className=" hover:text-[#FF9200] transition-colors duration-300">
            <Link href={"#footer"}>USD</Link>
          </li>
        </ul>
      </div>
      <div
        id="How"
        className="h-185 w-full bg-[radial-gradient(ellipse_at_20%_20%,#263c3d_0%,transparent_45%),radial-gradient(ellipse_at_80%_70%,#38271f_0%,transparent_45%),linear-gradient(135deg,#080b0d_0%,#11191b_45%,#080b0d_100%)]"
      >
        <h1 className="text-[#FF8A00] text-6xl text-center pt-80 font-medium">
          A CONSOLE FOR
          <br />
          EVERY WORKFLOW
        </h1>
        <p className="text-[#D1D5D4] text-xl text-center mt-6">
          Discover the perfect console for yours.
        </p>
      </div>
      <div id="Work">
        <div className="flex justify-center items-center gap-10 mt-20">
          <div>
            {" "}
            <Image
              className="h-100 w-170 rounded-2xl cursor-pointer "
              src={"/Imagesecond/w-1.png"}
              alt="Picture"
              height={100}
              width={100}
            />
            <h1 className="mt-3 text-blue-900 font-bold">MINI CONSOLE</h1>
            <p className="text-blue-500 mt-2 ">
              Ideal for everyday shortcuts. Adaptable to any workflow.
            </p>
            <h1 className="text-red-500 font-bold ml-160 -mt-14">$249</h1>
          </div>
          <div>
            {" "}
            <Image
              className="h-100 w-170 rounded-2xl cursor-pointer "
              src={"/Imagesecond/w-2.png"}
              alt="Picture"
              height={100}
              width={100}
            />
            <h1 className="mt-3 text-blue-900 font-bold">AUDIO CONSOLE</h1>
            <p className="text-blue-500 mt-2 ">
              Ideal for music & audio. Adaptable to any workflow.
            </p>
            <h1 className="text-red-500 font-bold ml-160 -mt-14">$499</h1>
          </div>
        </div>
      </div>
      <div>
        <div className="flex justify-center items-center gap-10 mt-20">
          <div>
            {" "}
            <Image
              className="h-100 w-170  rounded-2xl cursor-pointer"
              src={"/Imagesecond/w-3.png"}
              alt="Picture"
              height={100}
              width={100}
            />
            <h1 className="mt-3 text-blue-900 font-bold">PHOTO CONSOLE</h1>
            <p className="text-blue-500 mt-2 ">
              Ideal for photo & video. Adaptable to any workflow.
            </p>
            <h1 className="text-red-500 font-bold ml-160 -mt-14">$599</h1>
          </div>
          <div>
            {" "}
            <Image
              className="h-100 w-170 rounded-2xl cursor-pointer"
              src={"/Imagesecond/b1.jpg"}
              alt="Picture"
              height={100}
              width={100}
            />
            <h1 className="mt-3 text-blue-900 font-bold">VIDEO CONSOLE</h1>
            <p className="text-blue-500 mt-2 ">
              Ideal for Video & Film. Adaptable to any workflow.
            </p>
            <h1 className="text-red-500 font-bold ml-160 -mt-14">$899</h1>
          </div>
        </div>
      </div>
      <div id="Down">
        <Image
          className="h-160 w-full pt-20 cursor-pointer "
          src={"/Imagesecond/slider-bg.jpg"}
          alt="Picture"
          height={100}
          width={100}
        />
        <h1 className="text-blue-900 text-5xl text-center -mt-105 font-black">
          CREATE YOUR OWN CONSOLE
        </h1>
        <p className="text-center text-2xl font-bold mt-4">
          Add-on to make it perfect
        </p>
      </div>
      {/* second part */}
      <div id="second">
        <div>
          <div className="flex justify-center items-center gap-10 mt-100">
            <div>
              {" "}
              <Image
                className="h-100 w-100  rounded-2xl cursor-pointer"
                src={"/Imagesecond/client.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">
                NOWROOZI CARRYING CASE
              </h1>
              <h1 className="text-red-500 font-bold ml-91 -mt-6">$59</h1>
            </div>
            <div>
              {" "}
              <Image
                className="h-100 w-100 rounded-2xl cursor-pointer"
                src={"/Imagesecond/blog-img2.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">NOWROOZI CORE</h1>
              <h1 className="text-red-500 font-bold ml-90 -mt-6">$159</h1>
            </div>
            <div>
              {" "}
              <Image
                className="h-100 w-100 rounded-2xl cursor-pointer"
                src={"/Imagesecond/blog-img1.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">SLIDER MODULE</h1>
              <h1 className="text-red-500 font-bold ml-90 -mt-6">$164</h1>
            </div>
          </div>
        </div>
      </div>
      {/* third part */}
      <div id="third">
        <div>
          <div className="flex justify-center items-center gap-10 mt-10">
            <div>
              {" "}
              <Image
                className="h-100 w-100  rounded-2xl cursor-pointer"
                src={"/Imagesecond/instagram-06.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">
                ESSENTIAL KEYS MODULE
              </h1>
              <h1 className="text-red-500 font-bold ml-91 -mt-6">$129</h1>
            </div>
            <div>
              {" "}
              <Image
                className="h-100 w-100 rounded-2xl cursor-pointer"
                src={"/Imagesecond/instagram-04.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">ORBITER MODULE</h1>
              <h1 className="text-red-500 font-bold ml-90 -mt-6">$149</h1>
            </div>
            <div>
              {" "}
              <Image
                className="h-100 w-100 rounded-2xl cursor-pointer"
                src={"/Imagesecond/instagram-02.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">DAIL MODULE</h1>
              <h1 className="text-red-500 font-bold ml-90 -mt-6">$194</h1>
            </div>
          </div>
        </div>
      </div>
      {/* fourth part */}
      <div id="fourth">
        <div>
          <div className="flex justify-center items-center gap-10 mt-10">
            <div>
              {" "}
              <Image
                className="h-100 w-100  rounded-2xl cursor-pointer"
                src={"/Imagesecond/explore-image-01.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">
                CONSOLE PACK: AUDIO
              </h1>
              <h1 className="text-red-500 font-bold ml-91 -mt-6">$566</h1>
            </div>
            <div>
              {" "}
              <Image
                className="h-100 w-100 rounded-2xl cursor-pointer"
                src={"/Imagesecond/baner-right-image-04.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">
                CONSOLE PACK: PHOTO
              </h1>
              <h1 className="text-red-500 font-bold ml-90 -mt-6">$340</h1>
            </div>
            <div>
              {" "}
              <Image
                className="h-100 w-100 rounded-2xl cursor-pointer"
                src={"/Imagesecond/two.jpg"}
                alt="Picture"
                height={100}
                width={100}
              />
              <h1 className="mt-3 text-blue-900 font-bold">
                CONSOLE PACK: VIDEO
              </h1>
              <h1 className="text-red-500 font-bold ml-90 -mt-6">$994</h1>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="ml-28 mt-10">
          {" "}
          <Image
            className="h-100 w-100 rounded-2xl cursor-pointer"
            src={"/Imagesecond/about-left-image.jpg"}
            alt="Picture"
            height={100}
            width={100}
          />
          <h1 className="mt-3 text-blue-900 font-bold">NOWROOZI CARE</h1>
          <h1 className="text-red-500 font-bold ml-81 -mt-6">$19 - $129</h1>
        </div>
      </div>

      <footer id="footer" className="w-full bg-[#1c2857] text-[#d8c0c8] mt-23 px-8 md:px-14 lg:px-20 py-14">
        <div className="max-w-362.5 mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-12">
          <div>
            <h3 className="text-sm font-bold  mb-6">NOWROOZI</h3>

            <address className="not-italic text-[16px] leading-[1.6]">
              305 King St. W.
              <br />
              Suite 502
              <br />
              Kitchener, ON
              <br />
              Canada
            </address>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-6">
              QUICK LINKS
            </h3>

            <ul className="space-y-3 text-[16px]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How it Works
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="hover:text-white transition-colors"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/download"
                  className="hover:text-white transition-colors"
                >
                  Download
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold  mb-6">HELP</h3>

            <ul className="space-y-3 text-[16px]">
              <li>
                <Link
                  href="/faqs"
                  className="hover:text-white transition-colors"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="hover:text-white transition-colors"
                >
                  Support Center
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="hover:text-white transition-colors"
                >
                  Shopping and Sales
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold  mb-6">
              INFORMATION
            </h3>

            <ul className="space-y-3 text-[16px]">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-white transition-colors"
                >
                  Work with us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/sales"
                  className="hover:text-white transition-colors"
                >
                  Terms of Sale
                </Link>
              </li>
              <li>
                <Link
                  href="/press"
                  className="hover:text-white transition-colors"
                >
                  Press Kit
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-bold mb-6">
              SUBSCRIBE TO MONOGRAM
            </h3>

            <p className="text-[16px] leading-relaxed mb-4">
              Master productivity with Creative Console and get all the latest
              Monogram news.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full min-w-0 h-10 px-3 bg-transparent border border-[#d8c0c8] text-white placeholder:text-[#c8b5c1] outline-none focus:border-white transition-colors"
              />

              <button
                type="submit"
                className="h-10 px-7 rounded-full bg-[#c8adb9] text-[#252747] text-xs font-bold hover:bg-white transition-colors"
              >
                SUBMIT
              </button>
            </form>
            <p className="mt-7 text-[15px]">© Nowroozi 2026</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


// finish project



