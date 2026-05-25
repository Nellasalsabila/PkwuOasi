"use client";

import { Footer } from "@/components/footer";
import { useState } from "react";

type Voucher = {
  id: number;
  title: string;
  desc: string;
};

const vouchers: Voucher[] = [
  { id: 1, title: "Discount 20%", desc: "Save big on your favorite items" },
  { id: 2, title: "Free Shipping", desc: "Enjoy free delivery today" },
  { id: 3, title: "Cashback 30%", desc: "Get cashback on every purchase" },
  { id: 4, title: "Special Deal", desc: "Limited time exclusive offer" },
  { id: 5, title: "Flash Sale", desc: "Hurry! Limited time offer" },
  {
    id: 6,
    title: "Discount as you wish",
    desc: "You can claim after many deposits",
  },
];

export default function Home() {
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  const [open, setOpen] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const handleClaim = (voucher: Voucher) => {
    setSelectedVoucher(voucher);
    setOpen(true);
    setClaimed(false);
  };

  const confirmClaim = () => {
    setClaimed(true);
    setTimeout(() => {
      setOpen(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen relative overflow-hidden text-white">
      <div className="absolute inset-0 -z-10">
        <img
          src="/bgg.jpeg"
          alt="background"
          className="w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/40 via-black/30 to-pink-400/40" />

        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/30 blur-3xl rounded-full" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-500/30 blur-3xl rounded-full" />
      </div>

      <section className="min-h-screen flex items-center justify-center text-center px-6 relative">
        <div className="animate-fadeUp max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-xl">
            Enjoy the best <br />
            <span className="bg-gradient-to-r from-purple-300 to-pink-300 text-transparent bg-clip-text">
              offers today
            </span>
            <br />
            and save more
          </h1>

          <p className="mt-5 text-sm md:text-base text-white/80">
            Discover amazing deals crafted just for you.
          </p>

          <button
            className="mt-8 px-6 py-3 rounded-xl font-semibold
            bg-white text-purple-700 hover:bg-purple-100
            transition-all duration-300 shadow-lg cursor-pointer"
            onClick={() =>
              document
                .getElementById("voucher-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Vouchers
          </button>
        </div>
      </section>
     
      <section id="voucher-section" className="px-6 pb-20 -mt-24 relative">

          <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white">
            Vouchers for you
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vouchers.map((v) => (
              <div
                key={v.id}
                className="group bg-white/80 text-black backdrop-blur-xl rounded-2xl p-6 shadow-lg 
                hover:scale-[1.03] hover:shadow-purple-400/40 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-purple-700">{v.title}</h3>

                <p className="text-gray-700 mt-2">{v.desc}</p>

                <button
                  onClick={() => handleClaim(v)}
                  className="mt-7 w-full py-2 rounded-xl font-semibold text-white
                  bg-gradient-to-r from-purple-700 to-pink-500
                  hover:from-pink-500 hover:to-purple-700
                  active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  Claim Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {open && selectedVoucher && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-black rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fadeUp"
          >
            {!claimed ? (
              <>
                <h2 className="text-xl font-bold text-purple-700">
                  {selectedVoucher.title}
                </h2>

                <p className="mt-2 text-gray-700">{selectedVoucher.desc}</p>

                <p className="text-sm text-gray-500 mt-4">
                  Are you sure you want to claim this voucher?
                </p>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={confirmClaim}
                    className="px-4 py-2 rounded-lg text-white font-semibold 
                    bg-gradient-to-r from-green-500 to-emerald-600 
                    hover:scale-105 transition"
                  >
                    Confirm
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-6">
                <h2 className="text-2xl font-bold text-green-600">Success!</h2>
                <p className="mt-2 text-gray-600">
                  Voucher successfully claimed 🎉
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      <Footer />
    </main>
  );
}
