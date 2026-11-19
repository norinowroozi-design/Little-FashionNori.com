// "use client";

// import { useState } from "react";

// export default function Excercise() {
//   const [text, setText] = useState<string>("");
//   const [submit, setSubmit] = useState<string>("");

//   const handleClick = () =>{
//     if (text.trim() === "") return;
//     setSubmit("Welcome " + text)
//     setText("")
//   }

//   return (
//     <div>
//       <input
//         type="text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         className="border"
//         placeholder="Type a text"
//       />
//       <button onClick={handleClick}>Add</button>
//       <h1>{submit}</h1>
//     </div>
//   );
// }

// Homework

// "use client";

// import { useState } from "react";

// export default function Excercise() {

//   // first one

//   const [practice, setPractice] = useState<string>("");
//   const [world, setWorld] = useState<string>("");

//   const handleClick = () => {
//     if (practice.trim() === "") return;
//     setWorld("Welcome " + practice);
//     setPractice("");
//   };

//   // second one

//   const [first, setfirst] = useState<string>("");
//   const [earth, setearth] = useState<string>("");

//   const handleone = () => {
//     if (first.trim() === "") return;
//     setearth("Your password is  " + first);
//     setfirst("");
//   };

//   // third one

//   const [second, setsecond] = useState<string>("");
//   const [herat, setherat] = useState<string>("");

//   const handlesecond = () => {
//     if (second.trim() === "") return;
//     setherat("This is your email " + second);
//     setsecond("");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="bg-blue-500 h-100 w-100 rounded-2xl">

//        {/* first */}

//         <input
//           className="bg-green-500 h-10 w-70 rounded-2xl ml-4 mt-8 p-6.5 font-bold"
//           type="text"
//           value={practice}
//           onChange={(e) => setPractice(e.target.value)}
//           placeholder="Enter your name here!"
//         />
//         <button
//           className="ml-5 bg-amber-700 h-10 w-10 font-bold text-white cursor-pointer"
//           onClick={handleClick}
//         >
//           Enter
//         </button>
//         <h1 className="ml-4 text-red-500 font-bold mt-2 bg-pink-400 h-10 w-20">
//           {world}
//         </h1>
//         <br />

//         {/* second */}

//         <input
//           className="bg-green-500 h-10 w-70 rounded-2xl ml-4 mt-2 pl-6.5 font-bold"
//           type="password"
//           placeholder="Enter your Password here!"
//           value={first}
//           onChange={(m) => setfirst(m.target.value)}
//         />
//         <button
//           className="ml-5 bg-amber-700 h-10 w-10 font-bold text-white cursor-pointer"
//           onClick={handleone}
//         >
//           Submit
//         </button>
//         <h1 className="ml-4 text-red-500 font-bold mt-2 bg-pink-400 h-10 w-20">
//           {earth}
//         </h1>
//         <br />

//          {/* third */}

//         <input
//           className="bg-green-500 h-10 w-70 rounded-2xl ml-4 mt-2 pl-6.5 font-bold"
//           type="password"
//           placeholder="Enter your email here!"
//           value={second}
//           onChange={(h) => setsecond(h.target.value)}
//         />
//         <button
//           className="ml-5 bg-amber-700 h-10 w-10 font-bold text-white cursor-pointer"
//           onClick={handlesecond}
//         >
//           Send
//         </button>
//         <h1 className="ml-4 text-red-500 font-bold mt-2 bg-pink-400 h-10 w-20">
//           {herat}
//         </h1>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";

// export default function Page() {
//   const [studentName, setStudentName] = useState<string>("");
//   const [schoolName, setSchoolName] = useState<string>("");
//   const [grade, setGrade] = useState<string>("");
//   const [bai, setBai] = useState<boolean>(true);

//   const [message, setMessage] = useState<string>("");

//   const Register = () => {
//     if (
//       studentName.trim() === "" ||
//       schoolName.trim() === "" ||
//       grade.trim() === ""
//     ) {
//       setMessage("Please fill in all fields!");
//     } else {
//       setMessage("Registration submitted successfully!");
//     }
//     setGrade("");
//     setSchoolName("");
//     setStudentName("");
//     setBai(false);
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-gray-400">
//       <div className="bg-white h-110 w-120 rounded-2xl shadow-2xl">
//         <h1 className=" pt-5 text-center font-bold text-3xl">
//           Student Registration
//         </h1>
//         <input
//           type="text"
//           className="w-110 ml-5 p-3 mt-7 bg-gray-100 rounded-lg border border-gray-300 outline-none"
//           placeholder="Enter your full name"
//           value={studentName}
//           onChange={(n) => setStudentName(n.target.value)}
//         />
//         <input
//           type="text"
//           className="w-110 ml-5 p-3 mt-5 bg-gray-100 rounded-lg border border-gray-300 outline-none"
//           placeholder="Enter your school name"
//           value={schoolName}
//           onChange={(s) => setSchoolName(s.target.value)}
//         />
//         <input
//           type="text"
//           className="w-110 ml-5 p-3 mt-5 bg-gray-100 rounded-lg border border-gray-300 outline-none"
//           placeholder="Enter your grade"
//           value={grade}
//           onChange={(c) => setGrade(c.target.value)}
//         />
//         <button
//           onClick={Register}
//           className="w-110 ml-5 mt-7 p-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer"
//         >
//           REGISTER NOW →
//         </button>
//         <h1 className="text-center mt-5 font-medium">
//           {bai && <p>لطفاً پیش از ثبت‌نام، تمام بخش‌ها را تکمیل کنید</p>}
//         </h1>
//         <p className="text-center mt-5 font-medium">{message}</p>
//       </div>
//     </div>
//   );
// }

// Form

// Login form

// "use client";
// import { useState } from "react";

// export default function Page() {
//   const [name, setName] = useState<string>("");
//   const [email, setEmail] = useState<string>("");
//   const [password, setPassword] = useState<string>("");
//   const [educational, setEducational] = useState<string>("");
//   const [bai, setBai] = useState<boolean>(true);
//   const [message, setMessage] = useState<string>("");

//   const register = () => {
//     if (
//       name.trim() === "" ||
//       email.trim() === "" ||
//       password.trim() === "" ||
//       educational.trim() === ""
//     ) {
//       setMessage("Please fill in all fields!");
//     } else {
//       setMessage("Welcome to our company!");
//     }
//     setName("");
//     setEmail("");
//     setPassword("");
//     setEducational("");
//     setBai(false);
//   };
//   return (
//     <div className="min-h-screen flex justify-center items-center bg-[radial-gradient(circle_at_15%_20%,rgba(0,140,255,0.35),transparent_30%),radial-gradient(circle_at_85%_80%,rgba(0,200,255,0.22),transparent_28%),linear-gradient(135deg,#020b2d_0%,#071d55_55%,#0057e7_100%)]">
//       <div className="bg-white h-130 w-120  rounded-3xl border border-white/60 p-5 shadow-[0_20px_60px_rgba(0,50,150,0.2)] backdrop-blur-xl">
//         <h1 className="font-bold text-center text-3xl">Create Your Account</h1>
//         <p className="text-center pt-3 text-green-600">
//           Join our team and start your professional journey.
//         </p>
//         <input
//           type="text"
//           value={name}
//           onChange={(n) => setName(n.target.value)}
//           className="w-110 p-3 mt-6 bg-gray-100 rounded-lg border border-gray-300 outline-none"
//           placeholder="Enter your Full name here, please!"
//         />

//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-110 p-3 mt-5 bg-gray-100 rounded-lg border border-gray-300 outline-none"
//           placeholder="Enter your Email here, please!"
//         />

//         <input
//           type="password"
//           value={password}
//           onChange={(p) => setPassword(p.target.value)}
//           className="w-110 p-3 mt-5 bg-gray-100 rounded-lg border border-gray-300 outline-none"
//           placeholder="Enter your Email password here, please!"
//         />
//         <input
//           type="text"
//           value={educational}
//           onChange={(d) => setEducational(d.target.value)}
//           className="w-110 p-3 mt-5 bg-gray-100 rounded-lg border border-gray-300 outline-none"
//           placeholder="Enter your educational qualifications or degree here, please!"
//         />
//         <button
//           onClick={register}
//           className="w-110  mt-5 p-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer"
//         >
//           CREATE ACCOUNT
//         </button>
//         <h1 className="text-center mt-5 font-medium">
//           {bai && <p>به خانواده ما خوش آمدید! لطفاً فرم را تکمیل کنید</p>}
//         </h1>
//         <p className="text-center mt-5 font-medium">{message}</p>
//       </div>
//     </div>
//   );
// }

// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// export default function Page() {
//   const age: number = 15;
//   return (
//     <div>
//       <Link href={"https://www.facebook.com"}>
//         {" "}
//         <Image src={"/One.png"} alt="Picture" height={700} width={2000} />
//       </Link>
//       {age > 18 ? <p>You can play football</p> : <p>You can not play football </p>}

//     </div>
//   );
// }

// Shopping Mall

// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// export default function Page() {
//   return (
//     <div className="absolute min-h-screen w-full h-740 inset-0 bg-linear-to-b from-[#0f0c0c] via-[#202120] to-black">
//       <div className="flex h-20 w-full text-center items-center justify-between bg-white px-12 shadow-lg">
//         <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
//           Nor<span className="text-blue-600">Wroozi</span>Mall
//         </h1>
//         <ul className="flex items-center gap-8 font-medium text-gray-600 mr-15 mt-2 ">
//           <li className="transition hover:text-blue-600 cursor-pointer">
//             HOME
//           </li>
//           <li className="transition hover:text-blue-600 cursor-pointer">
//             ABOUT
//           </li>
//           <li className="transition hover:text-blue-600 cursor-pointer">
//             GALLERY
//           </li>
//           <li className="transition hover:text-blue-600 cursor-pointer">
//             CONTACT US
//           </li>
//           <li className="transition hover:text-blue-600 cursor-pointer">
//             SIGN UP
//           </li>
//           <li className="transition hover:text-blue-600 cursor-pointer">
//             SIGN IN
//           </li>
//         </ul>
//       </div>
//       <div>
//         <h1 className="text-6xl font-extrabold tracking-tight text-white ml-40 mt-45">
//           Nor<span className="text-blue-600">Wroozi</span>Mall
//         </h1>
//         <h2 className="text-3xl text-blue-600 ml-40 mt-8">
//           Your World. Your Style. Your Shopping.
//         </h2>
//         <p className="text-white ml-40 mt-5 mr-220 font-bold">
//           Discover a better way to shop. Explore our collections, find products
//           you love, and enjoy a shopping experience designed around you.
//         </p>
//         <button className="bg-blue-600 text-white font-bold h-13 w-40 ml-40 mt-8 rounded-3xl hover:bg-green-500 transition duration-800  cursor-pointer ">
//           SHOP NOW
//         </button>
//         <Link href={"https://www.amazon.com/"}>
//           <Image
//             className="relative -mt-78 ml-210 rounded-2xl object-cover"
//             src={"/Nowroozi.png"}
//             alt="Nowroozi Mall"
//             height={400}
//             width={600}
//           ></Image>
//         </Link>
//       </div>
//       <h1 className="text-white text-center font-bold text-5xl mt-40">
//         Explore Our Collection
//       </h1>
//       <p className="text-center text-white p-18">
//         Discover a wide range of carefully selected products, from the latest
//         electronics and stylish fashion to accessories and everyday essentials.
//         Find your favorites and enjoy a better shopping experience with
//         NorWrooziMall.
//       </p>
//       <Link href={"https://www.amazon.com/"}>
//         <Image
//           className="relative justify-center items-center ml-70 rounded-2xl object-cover"
//           src={"/Explore.png"}
//           alt="Nowroozi Mall"
//           height={400}
//           width={1000}
//         ></Image>
//       </Link>
//       <div>
//         <h1 className="text-center text-blue-400 text-2xl mt-20">WHO WE ARE</h1>
//         <h1 className="text-4xl font-extrabold tracking-tight text-white ml-70 mt-5">
//           About Nor<span className="text-blue-600">Wroozi</span>Mall
//         </h1>
//         <p className="text-white ml-70 mt-10 mr-60">
//           NorWrooziMall is an online shopping destination offering a variety of
//           quality products, from modern electronics to fashion and everyday
//           essentials. Our goal is to make shopping simple, convenient, and
//           enjoyable for everyone.
//         </p>
//       </div>
//       <Link href={"https://www.amazon.com/"}>
//         <Image
//           className="relative justify-center items-center ml-70 mt-10 rounded-2xl object-cover"
//           src={"/Banner.png"}
//           alt="Nowroozi Mall"
//           height={150}
//           width={900}
//         ></Image>
//       </Link>
//       <Link href={"https://www.aliexpress.com"}>
//         <Image
//           className="relative justify-center items-center mt-40 object-cover"
//           src={"/footer.png"}
//           alt="Nowroozi Mall"
//           height={200}
//           width={2000}
//         ></Image>
//       </Link>
//     </div>
//   );
// }

// End

// Project

// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// export default function Page() {
//   return (
//     <div className="absolute min-h-screen w-full h-1500 inset-0 bg-linear-to-b from-[#141111] via-[#13161f] to-black">
//       <div className="flex h-20 w-full text-center items-center justify-between bg-black px-16 shadow-lg">
//         <h1 className="text-white font-bold">
//           <Link href={"https://www.thomann.de"}>INSTRUMENT</Link>
//         </h1>
//         <ul className="flex items-center gap-8 font-medium text-white mr-3 mt-2 ">
//           <li className="transition hover:text-blue-600">
//             <Link href={"#"}>WHAT WE DO</Link>
//           </li>
//           <li className="transition hover:text-blue-600">
//             <Link href={"#"}>WHO WE ARE</Link>
//           </li>
//           <li className="transition hover:text-blue-600">
//             <Link href={"#"}>BEING HERE</Link>
//           </li>
//           <li className="transition hover:text-blue-600">
//             <Link href={"#"}>CAREERS</Link>
//           </li>
//         </ul>
//       </div>
//       <div>
//         <h1 className="pl-14 text-white font-bold text-9xl mt-58 font-sans">
//           Build. Grow. Serve.
//         </h1>
//         <p className="text-white pl-17  pt-8 mr-220 ">
//           We are investing $3 million over the next three years in our
//           BuildGrowServe program, created to support and empower Black and
//           underpresented communities.
//         </p>
//         <button className="bg-blue-600 text-white text-center font-bold h-13 w-40 ml-17 mt-8 rounded-3xl hover:bg-white transition duration-1000  cursor-pointer hover:text-black ">
//           <Link href={"https://www.guitarcenter.com"}>Learn More →</Link>
//         </button>
//         <Image
//           className=" ml-70 h-150 w-250 rounded-2xl mt-30"
//           src={"/image/slider-bg.jpg"}
//           alt="Picture"
//           height={600}
//           width={600}
//         />
//         <p className="text-center text-white mt-30 pl-110 pr-100 text-5xl leading-15">
//           We enrich human lives through the thoughtful application of design and
//           technology.
//         </p>
//         <div className="p-30">
//           <Image
//             className="h-110 w-160 rounded-2xl"
//             src={"/image/b3.jpg"}
//             alt="Picture"
//             width={400}
//             height={400}
//           />
//         </div>
//         <div>
//           <p className="text-white font-bold ml-220 -mt-120 mr-60 text-2xl ">
//             In the summer of 2020, we reported our representation data and
//             committed to doing so annually. One year later, we are pleased to
//             share an update on our goals, our progress, and the work that still
//             needs to be done.
//           </p>
//           <button className="bg-blue-600 text-white text-center font-bold h-13 w-40 ml-220 mt-8 rounded-3xl hover:bg-white transition duration-1000  cursor-pointer hover:text-black ">
//             <Link href={"https://www.guitarcenter.com"}>Learn More →</Link>
//           </button>
//         </div>
//         <div>
//           <p className="text-white font-bold ml-30 mt-100 mr-230 text-2xl ">
//             We are investing $3 million over the next three years in our
//             Build/Gorw/Serve program, created to support and empower Black and
//             underrepresented communities.
//           </p>
//           <button className="bg-blue-600 text-white text-center font-bold h-13 w-40 ml-30 mt-8 rounded-3xl hover:bg-white transition duration-1000  cursor-pointer hover:text-black ">
//             <Link href={"https://www.guitarcenter.com"}>Learn More →</Link>
//           </button>
//         </div>
//         <div className="-mt-100 pl-185">
//           <Image
//             className="h-110 w-180 rounded-2xl"
//             src={"/image/About.png"}
//             alt="Picture"
//             width={400}
//             height={400}
//           />
//         </div>

//         <div className="p-30 pt-60">
//           <Image
//             className="h-110 w-160 rounded-2xl"
//             src={"/image/slider-bg2.jpg"}
//             alt="Picture"
//             width={400}
//             height={400}
//           />
//         </div>
//         <div>
//           <p className="text-white font-bold ml-220 -mt-120 mr-60 text-2xl ">
//             As a full-service partner to the world is most ambitious companies,
//             we create transformational change through best-in-class digital
//             produce and communications.
//           </p>
//           <button className="bg-blue-600 text-white text-center font-bold h-13 w-40 ml-220 mt-8 rounded-3xl hover:bg-white transition duration-1000  cursor-pointer hover:text-black ">
//             <Link href={"https://www.guitarcenter.com"}>What We Do →</Link>
//           </button>
//         </div>
//         <p className="text-center text-white mt-70 pl-110 pr-100 text-6xl leading-16">
//           Explore a few of our most impactful projects
//         </p>
//         <button className="bg-blue-600 text-white text-center font-bold h-13 w-40 ml-175 mt-20 rounded-3xl hover:bg-white transition duration-1000  cursor-pointer hover:text-black ">
//           <Link href={"https://www.guitarcenter.com"}>Our Work →</Link>
//         </button>
//       </div>
//       <div>
//         <div className="p-30 pt-60">
//           <Image
//             className="h-110 w-160 rounded-2xl"
//             src={"/image/b2.jpg"}
//             alt="Picture"
//             width={400}
//             height={400}
//           />
//         </div>
//         <h1 className="text-white ml-30 -mt-22 text-2xl font-bold">
//           NorAqa Nowroozi
//         </h1>
//         <p className="text-white ml-30 mt-3 mr-220">
//           We partnered with NorAqa Nowroozi, an icon of American industry and
//           culture, to reimagine levi.com for a new gerneration of shoppers and
//           the digiatl future of retail.
//         </p>
//       </div>
//       <div className="ml-173 -mt-207">
//         <div className="p-30 pt-60">
//           <Image
//             className="h-110 w-160 rounded-2xl"
//             src={"/image/blog-img1.jpg"}
//             alt="Picture"
//             width={400}
//             height={400}
//           />
//         </div>
//         <h1 className="text-white ml-30 -mt-22 text-2xl font-bold">
//           Dropbox Brand Campaign
//         </h1>
//         <p className="text-white ml-30 mt-3 mr-60">
//           Dropbox is on a path to becoming a multi-product company. To bring
//           their customers new and old along for that journey, we helped
//           reimagine how Dropbox engages with their audience.
//         </p>
//       </div>
//       <div>
//         <ul className="text-white text-5xl flex gap-50 font-black cursor-pointer text-center justify-center items-center pt-70">
//           <li>better</li>
//           <li>facebook</li>
//           <li>UMPQUA</li>
//         </ul>
//         <h1 className="text-white font-bold text-5xl text-center pt-70">
//           We would love to be your partner
//         </h1>
//         <button className="bg-blue-600 text-white text-center font-bold h-13 w-40 ml-175 mt-15 rounded-3xl hover:bg-white transition duration-1000  cursor-pointer hover:text-black ">
//           <Link href={"https://www.guitarcenter.com"}>Get In Touch →</Link>
//         </button>
//       </div>
//       <div>
//         <div className="w-full bg-black text-white px-8 md:px-16 lg:px-24 py-16">
//           <div className="flex flex-col md:flex-row justify-between gap-16">
//             <div className="grid grid-cols-2 gap-20 md:gap-40">
//               <div className="flex flex-col gap-8 text-sm font-medium">
//                 <Link
//                   href=""
//                   className="text-white hover:text-gray-400 transition"
//                 >
//                   HOME
//                 </Link>

//                 <Link
//                   href="/services"
//                   className="text-gray-400 hover:text-white transition"
//                 >
//                   WHAT WE DO
//                 </Link>

//                 <Link
//                   href="/work"
//                   className="text-gray-400 hover:text-white transition"
//                 >
//                   WORK
//                 </Link>

//                 <Link
//                   href="/about"
//                   className="text-gray-400 hover:text-white transition"
//                 >
//                   WHO WE ARE
//                 </Link>
//               </div>

//               <div className="flex flex-col gap-8 text-sm font-medium">
//                 <Link
//                   href="/location"
//                   className="text-gray-400 hover:text-white transition"
//                 >
//                   BEING HERE
//                 </Link>

//                 <Link
//                   href="/careers"
//                   className="text-gray-400 hover:text-white transition"
//                 >
//                   CAREERS
//                 </Link>

//                 <Link
//                   href="/contact"
//                   className="text-gray-400 hover:text-white transition"
//                 >
//                   CONTACT
//                 </Link>

//                 <Link
//                   href="/privacy"
//                   className="text-gray-400 hover:text-white transition"
//                 >
//                   PRIVACY
//                 </Link>
//               </div>
//             </div>

//             <div className="flex flex-col justify-end gap-10">
//               <Link
//                 href="/newsletter"
//                 className="group flex items-center justify-center gap-4
//       border border-white/40 rounded-full px-10 py-5
//       hover:bg-white hover:text-black transition duration-300"
//               >
//                 <span className="text-sm font-medium tracking-wide">
//                   NEWSLETTER
//                 </span>

//                 <span className="text-xl group-hover:translate-x-2 transition-transform">
//                   →
//                 </span>
//               </Link>

//               <div className="flex items-center justify-center md:justify-end gap-6">
//                 <Link
//                   href="https://instagram.com"
//                   aria-label="Instagram"
//                   className="w-12 h-12 rounded-full bg-white/5 flex items-center
//                  justify-center hover:bg-white hover:text-black transition duration-300"
//                 >
//                   <svg
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="1.8"
//                     className="w-6 h-6"
//                   >
//                     <rect x="3" y="3" width="18" height="18" rx="5" />
//                     <circle cx="12" cy="12" r="4" />
//                     <circle cx="18" cy="6" r="0.8" fill="currentColor" />
//                   </svg>
//                 </Link>

//                 <Link
//                   href="https://x.com"
//                   aria-label="X"
//                   className="w-12 h-12 rounded-full bg-white/5 flex items-center
//                    justify-center hover:bg-white hover:text-black transition duration-300"
//                 >
//                   <svg
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                     className="w-5 h-5"
//                   >
//                     <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.3L5.7 22H2.5l7.3-8.4L1.8 2h6.5l4.4 6.7L18.9 2Z" />
//                   </svg>
//                 </Link>

//                 <Link
//                   href="https://linkedin.com"
//                   aria-label="LinkedIn"
//                   className="w-12 h-12 rounded-full bg-purple-700 flex items-center
//                    justify-center hover:bg-purple-500 transition duration-300"
//                 >
//                   <span className="text-2xl font-bold">in</span>
//                 </Link>
//               </div>
//             </div>
//           </div>

//           <div
//             className="border-t  mt-20 pt-8 flex flex-col
//             md:flex-row justify-between items-center gap-4 text-xs text-gray-500"
//           >
//             <p>© 2026 YOUR BRAND. ALL RIGHTS RESERVED.</p>

//             <p>DESIGNED BY NORAQA NOWROOZI.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// finish project
