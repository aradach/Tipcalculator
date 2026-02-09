// "use client";
// import { useState } from "react";

// const Page = () => {
//   const [count, setCount] = useState(0);

//   const addNumber = () => {
//     setCount(count + 1);
//   }

//   const subNumber = () => {
//     setCount(count - 1);
//   }
//   return (
//     <div>
//       <div className = "w-[200] mt-10 mx-auto flex flex-col justify-center gap-4">
//         <label className="bg-blue-300 border-2 p-3 text-3xl text-center font-bold rounded-2xl">{count}</label>
//         <div className="flex gap-4">
//           <button onClick = {addNumber} className = "w-[100] bg-blue-300 border-2 p-3 text-3xl font-bold rounded-2xl">+</button>
//           <button onClick = {subNumber} className = "w-[100] bg-blue-300 border-2 p-3 text-3xl font-bold rounded-2xl">-</button>
//         </div>
//       </div>
//     </div>
//   )
// }
// export default Page

import TipCalculator from "./tipcalculator";

export default function Page() {
  return <TipCalculator />;
}
