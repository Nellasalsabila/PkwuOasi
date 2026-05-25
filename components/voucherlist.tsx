// "use client";

// import { useState } from "react";
// import VoucherCard from "./vouchercard";

// type Voucher = {
//   id: number;
//   title: string;
//   desc: string;
//   discount: string;
// };

// const vouchers: Voucher[] = [
//   { id: 1, title: "Interior Deal", desc: "Modern home design", discount: "50% OFF" },
//   { id: 2, title: "Free Shipping", desc: "No delivery fee", discount: "FREE" },
//   { id: 3, title: "Cashback", desc: "Get money back", discount: "30%" },
// ];

// export default function VoucherList() {
//   const [selected, setSelected] = useState<Voucher | null>(null);
//   const [open, setOpen] = useState(false);
//   const [claimed, setClaimed] = useState(false);

//   const handleClaim = (v: Voucher) => {
//     setSelected(v);
//     setOpen(true);
//     setClaimed(false);
//   };

//   const confirmClaim = () => {
//     setClaimed(true);
//     setTimeout(() => setOpen(false), 1500);
//   };

//   return (
//     <section className="px-6 pb-20 mt-10">
//       <div className="max-w-6xl mx-auto">
//         <h2 className="text-2xl font-bold mb-6">
//           Vouchers for you
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">
//           {vouchers.map((v) => (
//             <VoucherCard key={v.id} v={v} onClaim={handleClaim} />
//           ))}
//         </div>
//       </div>

//       {/* MODAL */}
//       {open && selected && (
//         <div
//           onClick={() => setOpen(false)}
//           className="fixed inset-0 flex items-center justify-center bg-black/50"
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white p-6 rounded-xl text-black w-80"
//           >
//             {!claimed ? (
//               <>
//                 <h2 className="font-bold">{selected.title}</h2>
//                 <p className="mt-2">{selected.desc}</p>

//                 <div className="mt-4 p-3 bg-gray-100 text-center rounded">
//                   CODE: VCH-{selected.id}2025
//                 </div>

//                 <div className="flex justify-end gap-3 mt-4">
//                   <button onClick={() => setOpen(false)}>
//                     Cancel
//                   </button>
//                   <button onClick={confirmClaim}>
//                     Confirm
//                   </button>
//                 </div>
//               </>
//             ) : (
//               <p className="text-green-600 text-center">
//                 Success 🎉
//               </p>
//             )}
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }