// Class project

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

// import { useState } from "react"

// import { finalizeBundlerFromConfig } from "next/dist/lib/bundler";

// export default function Ali (){
//   interface Users {
//     name: string;
//     age: number;
//     job: string;
//   }
//   const name: string = "Ali"
//   const age: number = 28
//   const bike: boolean = true
//   const names: string[] =["Nori"," Ahmad", " Mohammad" ]
//   const others: (string | number)[] = ["ALi ", 23, 34]
//   const users: Users = {
//      name: "Hadi",
//      age: 30,
//      job: "teacher"
//   }
//   return(
//    <div>
//     <h1>{name}</h1>
//     <h1>{10 / 2}</h1>
//     <h1>{age + 30}</h1>
//     <h1>{bike}</h1>
//     <h1>{names}</h1>
//     <h1>{others}</h1>
//     <h1>{users.name} {users.age}</h1>
//    </div>
//   )
// }

// Homework

// export default function Job (){
//     interface Names{
//         name: string;
//         age: number;
//         job: string;
//         Car: boolean;
//     }
//     interface Workers{
//         name: string;
//         age: number;
//         job: string;
//     }
//     interface Apps{
//         name: string;
//         model: number;
//         price: number;
//         company: string;
//     }
//     const others: string[] = ["Zahra", " Zainab"," Leda", " Fatima", " Nasima"]
//     const users: Names = {
//         name: "Ali",
//         age: 30,
//         job: "Doctor",
//         Car: true,
//     }
//     const workers: Workers ={
//         name: "Mohammad",
//         age: 33,
//         job: "Software engineer"
//     }
//     const name: string = "Ahmad"
//     const age: number = 45
//     const position: string = "Manager"
//     const apps: Apps ={
//         name: "Apple",
//         model: 18,
//         price: 2300,
//         company: "Nowroozi"
//     }
//     return(
//         <div>
//         <h1>{users.name}</h1>
//         <h1>{users.age}</h1>
//         <h1>{users.job}</h1>
//         <h1>{users.Car}</h1>
//         <p>{workers.name}</p>
//         <p>{workers.job}</p>
//         <p>{others}</p>
//         <p>{name}</p>
//         <p>{age}</p>
//         <p>{position}</p>
//         <p>{apps.company}</p>
//         <p>{apps.model}</p>
//         <p>{apps.price}</p>
//         <p>{apps.name}</p>
//         </div>
//     )
// }

// Class

// export default function Page(){
//     return(
//         <div>

//           <h1 className="text-white bg-black">My Style</h1>
//            <p className="bg-blue-700 text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi laborum eos nesciunt exercitationem nam asperiores at voluptatum minima, aliquam maxime excepturi dolorum quos quo fugiat odio delectus et ratione vero.</p>
//            <h1 className="bg-yellow-400">First title</h1>
//            <h2 className="bg-blue-800">Second title</h2>
//            <h3 className="bg-red-600">third title</h3>
//            <h4 className="bg-green-500">Fourth title</h4>
//            <h5 className="bg-blue-400">fif title</h5>
//            <h6 className="bg-pink-500">six title</h6>
//            <div className="h-50 w-50 bg-red-600 text-white text-center">height = 100</div>
//            <div className="h-100 w-100 bg-green-500 text-white text-center"> height = 200 width = 200
//             height = 200 width = 200
//             height = 200 width = 200
//            </div>
//         </div>

//     )
// }

//  Class Work

// export default function Page(){
//     return (
//       <div className="min-h-screen w-full bg-blue-500 flex items-center justify-center">

//         <div className="h-70 w-80 bg-white rounded-2xl shadow-xl p-6">

//           <h1 className="text-center pt-5 text-2xl font-bold">
//             Welcome to UniChat!
//           </h1>

//           <button className="h-10 w-full bg-blue-500 mt-8 rounded-xl text-white">
//             Sign in with Google
//           </button>

//           <button className="h-10 w-full bg-blue-950 mt-5 rounded-xl text-white">
//             Sign in with Facebook
//           </button>

//         </div>
//       </div>
//     );

// }

// export default function Page(){
//   return(
//     <div className="min-h-screen flex items-center justify-center">
//      <div className="bg-gray-200 h-80 w-82 rounded-sm shadow-xl p-0 ">
//       <input className=" h-12 ml-3 pl-2 mt-7 w-75 border-2 rounded-2xl" type="text" placeholder="Email or phone number" />
//       <input  className=" h-12 ml-3 pl-2 mt-2 w-75 border-2 rounded-2xl" type="text" placeholder="Password" />
//       <button  className=" h-12 ml-3 pl-2 mt-2 w-75 border-0 text-white rounded-2xl bg-blue-500"  >Log In</button>
//       <h2 className="text-center mt-2 text-blue-600">Forgot Password?</h2>
//       <hr className="items-center mt-4" />
//       <button className=" h-12 pl-2 mt-4 w-50 border-0 text-white rounded-2xl bg-green-500 items-center justify-center ml-18"  >Create new account</button>
//      </div>
//     </div>
//   )
// }

// Homework

// export default function Page() {
//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className=" h-102 w-110 bg-white rounded-sm shadow-xl">
//         <h1 className="bg-green-400 h-20 w-110 text-center text-white font-bold pt-5 text-3xl rounded-sm">
//           Login From
//         </h1>
//         <input
//           className=" h-12 ml-4 pl-2 mt-7 w-102 border-2 rounded-sm border-green-400"
//           type="text"
//           placeholder="Email or Phone"
//         />
//         <input
//           className=" h-12 ml-4 pl-2 mt-7 w-102 border-2 rounded-sm border-green-400"
//           type="text"
//           placeholder="Password"
//         />
//         <h2 className="text-green-400 ml-4 pt-3">Forgot Password?</h2>
//         <button className=" h-12 ml-4 pl-2 mt-5 w-102 border-2 bg-green-400 font-bold rounded-2xl text-center text-white border-green-400">
//           Login
//         </button>
//         <h2 className="text-center mt-5">
//           Not a member?{" "}
//           <a className="text-green-400" href="https://www.youtube.com">
//             Sign up now
//           </a>
//         </h2>
//       </div>
//     </div>
//   );
// }

// Class
// "use client"
// import React, { useState } from "react";
// export default function Page(){
//   const [count, setCount] = useState<number>(0);
//   const handleadd = () =>{
//     setCount(count + 1)
//   }
//   const handelminus = () =>{
//     setCount(count - 1)
//   }
//   const handlez = () =>{
//     setCount(0)
//   }
//  return(
//   <div className="min-h-screen flex items-center justify-center">
//     <button className="bg-blue-500 h-10 w-15 text-white rounded-2xl shadow-xl" onClick={handleadd}>Add</button>
//     <button className="bg-blue-500 h-10 w-15 text-white rounded-2xl shadow-xl ml-10" onClick={handelminus}>Minus</button>
//     <button className="bg-blue-500 h-10 w-15 text-white rounded-2xl shadow-xl ml-10" onClick={handlez}>Zero</button>
//     <button className="bg-blue-500 h-10 w-15 text-white rounded-2xl shadow-xl ml-10" onClick={() => setCount(count * 10)}>Cross</button>
//     <button className="bg-blue-500 h-10 w-15 text-white rounded-2xl shadow-xl ml-10" onClick={() => setCount(count / 2)}>Divide</button>
//       <h1 className=" bg-blue-500 h-10 w-15 text-white rounded-2xl shadow-xl ml-10 pl-6 pt-2">{count}</h1>
//   </div>

//  )
//  }

//

// Calculator

// "use client";

// import React, { useState } from "react";
// import Excercise from "./components/Practice";

// export default function Page() {
//   const [display, setDisplay] = useState("0");
//   const [previous, setPrevious] = useState<number | null>(null);
//   const [operator, setOperator] = useState<string | null>(null);
//   const [resetDisplay, setResetDisplay] = useState(false);

//   // Enter numbers
//   const handleNumber = (number: string) => {
//     if (resetDisplay || display === "0") {
//       setDisplay(number);
//       setResetDisplay(false);
//     } else {
//       setDisplay(display + number);
//     }
//   };

//   // Select operation
//   const handleOperator = (op: string) => {
//     setPrevious(Number(display));
//     setOperator(op);
//     setResetDisplay(true);
//   };

//   // Calculate result
//   const calculate = () => {
//     if (previous === null || operator === null) return;

//     const current = Number(display);
//     let result = 0;

//     switch (operator) {
//       case "+":
//         result = previous + current;
//         break;

//       case "-":
//         result = previous - current;
//         break;

//       case "×":
//         result = previous * current;
//         break;

//       case "÷":
//         result = current === 0
//           ? NaN
//           : previous / current;
//         break;
//     }

//     setDisplay(
//       Number.isFinite(result)
//         ? String(Number(result.toFixed(10)))
//         : "Error"
//     );

//     setPrevious(null);
//     setOperator(null);
//     setResetDisplay(true);
//   };
//   // Clear everything
//   const clear = () => {
//     setDisplay("0");
//     setPrevious(null);
//     setOperator(null);
//     setResetDisplay(false);
//   };
//   // Delete one digit
//   const deleteNumber = () => {
//     if (resetDisplay || display === "Error") {
//       setDisplay("0");
//       setResetDisplay(false);
//     } else {
//       setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
//     }
//   };
//   // Decimal point
//   const decimal = () => {
//     if (resetDisplay) {
//       setDisplay("0.");
//       setResetDisplay(false);
//     } else if (!display.includes(".")) {
//       setDisplay(display + ".");
//     }
//   };

//   return <div  className="min-h-screen flex items-center justify-center">
//     <div className="h-124 w-80 bg-blue-900 rounded-2xl shadow-2xl ">
//      <div className="mb-5 flex h-24 w-70 ml-5 mt-4 items-center justify-end overflow-hidden rounded-2xl bg-black px-5 text-4xl font-bold text-white">
//        <span className="truncate">{display}</span></div>
//     <button className="h-15 w-16 rounded-2xl bg-blue-600 text-white ml-5 text-2xl " onClick={clear}>AC</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-600 text-white ml-2 text-2xl" onClick={deleteNumber}>DEL</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-600 text-white ml-2 text-2xl" onClick={() => handleOperator("%")}>%</button>
//     <button  className="h-15 w-16 rounded-2xl bg-orange-400 text-white ml-2 text-2xl" onClick={() => handleOperator("÷")}>÷</button>

//     <button className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-5 text-2xl mt-3" onClick={() => handleNumber("7")}>7</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-2 text-2xl" onClick={() => handleNumber("8")}>8</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-2 text-2xl"  onClick={() => handleNumber("9")}>9</button>
//     <button  className="h-15 w-16 rounded-2xl bg-orange-400 text-white ml-2 text-2xl"onClick={() => handleOperator("×")}>×</button>

//     <button className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-5 text-2xl mt-3"  onClick={() => handleNumber("4")}>4</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-2 text-2xl"  onClick={() => handleNumber("5")}>5</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-2 text-2xl"  onClick={() => handleNumber("6")}>6</button>
//     <button  className="h-15 w-16 rounded-2xl bg-orange-400 text-white ml-2 text-2xl"  onClick={() => handleOperator("-")} >-</button>

//     <button className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-5 text-2xl mt-3"  onClick={() => handleNumber("1")}>1</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-2 text-2xl"  onClick={() => handleNumber("2")}>2</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-2 text-2xl"  onClick={() => handleNumber("3")}>3</button>
//     <button  className="h-15 w-16 rounded-2xl bg-orange-400 text-white ml-2 text-2xl" onClick={() => handleOperator("+")}>+</button>

//     <button className="h-15 w-34 rounded-2xl bg-blue-400 text-white ml-5 text-2xl mt-3" onClick={() => handleNumber("0")}>0</button>
//     <button  className="h-15 w-16 rounded-2xl bg-blue-400 text-white ml-2 text-2xl"onClick={decimal}>.</button>
//     <button  className="h-15 w-16 rounded-2xl bg-green-400 text-white ml-2 text-2xl" onClick={calculate}>=</button>
//     </div>
//   </div>;

// }

// Finish Cal

export default function Home() {
  return (
    <div>
      <Header/>
      <br />
      <Main/>
      <br />
      <Footer/>
    </div>
  );
}



