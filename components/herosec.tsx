// export default function Hero({ onScroll }: { onScroll: () => void }) {
//   return (
//     <section className="min-h-screen flex items-center justify-center px-6 bg-[#2f4b6e]">

//       <div className="w-full max-w-6xl bg-gradient-to-br from-[#5f7fa3] to-[#2f4b6e] 
//       rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">

//         {/* NAVBAR */}
//         <div className="flex justify-between items-center mb-10">
//           <h1 className="font-bold text-lg">Logo</h1>

//           <div className="hidden md:flex gap-8 text-sm opacity-90">
//             <p>Home</p>
//             <p>About</p>
//             <p>Services</p>
//             <p>Contact</p>
//           </div>

//           <button className="px-4 py-1 border border-white/50 rounded-lg text-sm hover:bg-white hover:text-black transition">
//             Sign in
//           </button>
//         </div>

//         {/* HERO CONTENT */}
//         <div className="grid md:grid-cols-2 items-center gap-10">

//           {/* IMAGE */}
//           <div className="flex justify-center">
//             <img
//               src="/gift.png"
//               className="w-60 md:w-80 drop-shadow-2xl"
//             />
//           </div>

//           {/* TEXT */}
//           <div>
//             <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
//               Get Cashback
//             </h2>

//             <p className="mt-4 text-sm md:text-base text-white/80 max-w-md">
//               Save money on your purchases with our cashback rewards program.
//               Get a percentage of your money back with every qualifying transaction.
//             </p>

//             <button
//               onClick={onScroll}
//               className="mt-6 px-6 py-3 rounded-xl bg-blue-500 font-semibold 
//               hover:scale-105 hover:bg-blue-600 transition flex items-center gap-2"
//             >
//               Sign Up →
//             </button>
//           </div>
//         </div>

//         {/* BOTTOM CARDS */}
//         <div className="grid md:grid-cols-3 gap-4 mt-10">

//           <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
//             ⭐⭐⭐⭐⭐ 4.8
//             <p className="text-sm text-white/80 mt-1">
//               Very happy with the cashback offers!
//             </p>
//             <p className="text-xs mt-1 opacity-70">Sarah Doe</p>
//           </div>

//           <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
//             ✔ Fast Payouts
//             <p className="text-sm text-white/80 mt-1">
//               Get your cashback rewards quickly and easily.
//             </p>
//           </div>

//           <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
//             <p className="text-2xl font-bold">$1,200+</p>
//             <p className="text-sm text-white/80">
//               Cashback Earned
//             </p>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }