import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Page() {
  return (
    <div>
      <div className="w-full h-10 bg-green-900">
        <h1 className="text-white pt-2 pl-45 font-bold">STARBUCKS REWARDS</h1>
      </div>
      <div className="bg-green-200 w-full h-150 flex justify-between">
        <div className="pl-28 pt-30">
          <h1 className="max-w-150 text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
            FREE COFFEE
            <br />
            <span className="text-[#00754A]">IS A TAP</span>
            <br />
            AWAY.
          </h1>
          <h3 className="font-bold pt-2">Join now to start earning Rewards</h3>
          <button className="mt-8 rounded-full bg-[#00754A] px-9 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#005D3B]">
            Join now
          </button>
          <h1 className="mt-3">
            Or{" "}
            <Link className="text-blue-600 font-bold" href={"/"}>
              Join in the app
            </Link>{" "}
            for the best experience.
          </h1>
        </div>
        <div>
          <Image
            className="h-150 w-150"
            src={"/image/tow.png"}
            alt="Picture"
            height={200}
            width={200}
          />
        </div>
      </div>
      {/* first page */}
      <div className="pt-50">
        <h1 className="text-3xl text-center font-bold">
          Getting started is easy
        </h1>
        <p className="text-center pt-2">
          Earn stars and get rewarded in a few easy steps.
        </p>
      </div>
      <div className="flex items-center justify-center p-30 gap-10 ml-20">
        <div>
          <div className="h-10 w-10 rounded-full border-2 border-green-300 ml-30">
            <h1 className="text-center font-bold text-2xl text-green-800">1</h1>
          </div>
          <h1 className="font-black ml-17 mt-2">Create an account</h1>
          <p className="mt-2">
            To get started, join now. You can also join in the app to get access
            to the full range of starbucks Rewards benefits.
          </p>
        </div>
        <div>
          <div className="h-10 w-10 rounded-full border-2 border-green-300 ml-30">
            <h1 className="text-center font-bold text-2xl text-green-800">2</h1>
          </div>
          <h1 className="font-black ml-1 mt-2">
            Order and pay how you would like
          </h1>
          <p className="mt-2">
            Use cash, credit/debit card or save some time and pay right through
            the app. You will collect stars all ways.
          </p>
        </div>{" "}
        <div>
          <div className="h-10 w-10 rounded-full border-2 border-green-300 ml-30">
            <h1 className="text-center font-bold text-2xl text-green-800">3</h1>
          </div>
          <h1 className="font-black ml-13 mt-2">Earn stars, got Rewards</h1>
          <p className="mt-2">
            As you earn stars, you can redeem them for Rewards-like free food,
            drinks, and more. start redeeming with as little as 25 stars!
          </p>
        </div>
      </div>
      <div className="mt-20">
        <h1 className="text-3xl font-bold text-center">
          Get your favorites for free
        </h1>
        <ul className="flex gap-30 justify-center items-center mt-7">
          <li>25</li>
          <li>50</li>
          <li>150</li>
          <li>200</li>
          <li>400</li>
        </ul>
      </div>
      <div className="bg-green-200 h-60 mt-10 w-full flex justify-center items-center">
        <div className="ml-110">
          <Image
            className="h-50 w-80"
            src={"/image/phot.png"}
            alt="Picture"
            height={200}
            width={200}
          />
        </div>
        <div>
          <h1 className="font-bold text-3xl">Customizer our drink</h1>
          <p className="mt-4 mr-100">
            Make your drink just right with an extra espresso shot, dariy
            subsitute or a dash of your favorite syrup.
          </p>
        </div>
      </div>
      <div className="mt-23">
        <h1 className="font-bold text-3xl text-center">Endless Extras</h1>
        <p className="mt-3 text-center pl-100 pr-100">
          Joining starbucks Rewards means unlocking access to exclusive
          benefits. Say hello to easy ordering. tastly Rewards and-yes, free
          coffee.
        </p>
      </div>
      <div className="flex  mt-20 justify-center items-center gap-20">
        <div className="ml-10">
          <Image
            className="ml-20"
            src={"/image/img-1.png"}
            alt="Picture"
            width={150}
            height={150}
          />
          <h1 className="font-bold ml-27 mt-2 ">Fun freebies</h1>
          <p className="mt-2">
            Not only can you earn free coffee, look forward to a birthday treat
            plus coffee and tea refills.
          </p>
          <h1 className="ml-24 font-bold text-2xl text-blue-600 mt-9 underline">
            Learn more
          </h1>
        </div>
        <div>
          <Image
            className="ml-20"
            src={"/image/img-2.png"}
            alt="Picture"
            width={150}
            height={150}
          />
          <h1 className="font-bold ml-22 mt-2">Order & pay ahead</h1>
          <p className="mt-2">
            Enjoy the convenience of in-store, curbside or drive-thru pickup at
            select stores.
          </p>
          <h1 className="ml-24 font-bold text-2xl text-blue-600 mt-9 underline">
            Learn more
          </h1>
        </div>
        <div className="-mt-2">
          <Image
            className="ml-20"
            src={"/image/img-3.png"}
            alt="Picture"
            width={150}
            height={150}
          />
          <h1 className="font-bold ml-22 mt-0 ">Get to free faster</h1>
          <p className="mt-2 mr-10">
            Earn stars even quicker with Bonus star challenges, Double star Days
            and exciting games.
          </p>
          <h1 className="ml-24 font-bold text-2xl text-blue-600 mt-9 underline">
            Learn more
          </h1>
        </div>
      </div>
      <div className="mt-20 bg-amber-100 h-196 w-full ">
        <footer className=" text-gray-800 px-6 py-10">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold mb-4">
              Cash or card, you earn Stars
            </h2>

            <p className="max-w-xl mx-auto text-sm leading-6">
              No matter how you pay, you can earn Stars with your morning
              coffee. Those Stars add up to (really delicious) Rewards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-b border-gray-300">
            <div>
              <h3 className="text-xl font-bold">1 ★ per dollar</h3>
              <p className="text-sm mt-2">Pay as you go</p>
            </div>

            <div className="flex gap-4">
              <Image
                className="-ml-27"
                src={"/image/slider-img.png"}
                alt="Picture"
                height={100}
                width={100}
              />
              <div>
                <h3 className="font-bold text-lg">Scan and pay separately</h3>
                <p className="text-sm leading-6 mt-3">
                  Use cash or credit/debit card at the register.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Image
                className="-ml-30"
                src={"/image/about-img.png"}
                alt="Picture"
                height={100}
                width={120}
              />
              <div>
                <h3 className="font-bold text-lg">Save payment in the app</h3>
                <p className="text-sm leading-6 mt-3">
                  Check-out faster by saving a credit or debit card to your
                  account. You can order ahead or scan and pay at the register
                  in one step.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-b border-gray-300">
            <div>
              <h3 className="text-xl font-bold">2 ★ per dollar</h3>
              <p className="text-sm mt-2">Add funds in the app</p>
            </div>

            <div className="flex gap-4">
              <Image
                className="-ml-30"
                src={"/image/d-2.png"}
                alt="Picture"
                height={60}
                width={110}
              />
              <div>
                <h3 className="font-bold text-lg">Preload</h3>
                <p className="text-sm leading-6 mt-3 mr-30">
                  Add money to your digital Starbucks Card using any payment
                  option. Scan and pay in one step or order ahead in the app.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Image
                className="-ml-30"
                src={"/image/w4.png"}
                alt="Picture"
                height={100}
                width={120}
              />
              <div>
                <h3 className="font-bold text-lg">Register your gift card</h3>
                <p className="text-sm leading-6 mt-3">
                  Then use it to pay through the app. You can even combine
                  balances from multiple cards in one place.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-3 mt-6">
            <div>
              <h3 className="text-xl font-bold">Up to 3 ★ per dollar</h3>
              <p className="text-sm mt-2">With Starbucks Rewards Visa Card</p>
            </div>

            <div className="flex gap-4 md:col-span-2">
              <Image
                className="-ml-30"
                src={"/image/s1.png"}
                alt="Picture"
                height={100}
                width={100}
              />
              <div>
                <h3 className="font-bold text-lg">Earn Stars even faster</h3>
                <p className="text-sm leading-6 mt-3 mr-80">
                  Earn Stars on all purchases you make with our credit card and
                  outside of Starbucks. Earn 1 Star per $1 with your digitally
                  preloaded Starbucks Card and earn 2 Stars when you pay with
                  your preloaded Starbucks Card.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
