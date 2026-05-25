// type Voucher = {
//   id: number;
//   title: string;
//   desc: string;
//   discount: string;
// };

// export default function VoucherCard({
//   v,
//   onClaim,
// }: {
//   v: Voucher;
//   onClaim: (v: Voucher) => void;
// }) {
//   return (
//     <div className="relative overflow-hidden rounded-2xl shadow-xl 
//     bg-gradient-to-r from-[#6b7d3a] to-[#4f5d2f] text-white 
//     flex flex-col md:flex-row">

//       {/* LEFT */}
//       <div className="p-6 flex-1">
//         <h3 className="text-2xl font-bold">{v.title}</h3>

//         <p className="mt-2 text-sm opacity-90">{v.desc}</p>

//         <p className="text-xs mt-3 opacity-70">
//           CODE: VCH-{v.id}2025
//         </p>

//         <button
//           onClick={() => onClaim(v)}
//           className="mt-5 px-5 py-2 rounded-lg bg-white text-black font-semibold"
//         >
//           Claim Now
//         </button>
//       </div>

//       {/* RIGHT */}
//       <div className="relative w-full md:w-1/2 h-40 md:h-auto">
//         <img
//           src="/voucher.jpg"
//           className="w-full h-full object-cover"
//         />

//         <div className="absolute bottom-3 left-3 bg-white text-black px-4 py-1 rounded-lg font-bold">
//           {v.discount}
//         </div>

//         <div className="absolute bottom-3 right-3 bg-white p-2 rounded">
//           <div className="w-10 h-10 bg-black" />
//         </div>
//       </div>

//       <div className="absolute inset-y-0 right-[50%] w-2 border-r-2 border-dashed border-white/40 hidden md:block" />
//     </div>
//   );
// }