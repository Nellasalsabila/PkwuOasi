import Link from "next/link";

export default function Hero({ onScroll }: { onScroll: () => void }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080811] text-white">

      {/* background glow */}
      <div className="absolute inset-0">

        <div className="absolute top-[-150px] left-[-100px]
        h-[450px] w-[450px]
        bg-cyan-500/20 blur-[140px] rounded-full" />

        <div className="absolute bottom-[-150px] right-[-100px]
        h-[450px] w-[450px]
        bg-fuchsia-500/20 blur-[140px] rounded-full" />

        <div className="absolute inset-0
        bg-[radial-gradient(circle_at_top,rgba(255,255,255,.08),transparent_60%)]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 min-h-screen flex items-center">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h1 className="text-5xl md:text-7xl font-black leading-[0.95]">

              Earn More
              <br />

              Spend Less

              <span className="block mt-2
              bg-gradient-to-r
              from-cyan-400
              via-purple-400
              to-pink-500
              text-transparent bg-clip-text">

                With OASI

              </span>

            </h1>

            <p className="mt-8 text-lg text-gray-400 max-w-xl leading-relaxed">
              Discover exclusive cashback rewards and premium vouchers
              crafted to make every purchase more rewarding.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                href="/voucher"
                className="px-8 py-4 rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                to-purple-600
                font-bold
                hover:scale-105
                transition-all duration-300
                shadow-[0_0_35px_rgba(59,130,246,.35)]"
              >
                Explore Rewards
              </Link>
            </div>

          </div>

          <div className="relative flex justify-center">

            <div className="absolute inset-0
            bg-gradient-to-tr
            from-cyan-500/20
            to-purple-500/20
            blur-[120px]" />

            <div className="relative
            bg-white/5
            border border-white/10
            backdrop-blur-2xl
            rounded-[40px]
            p-10
            shadow-2xl">

              <img
                src="/gift.png"
                alt="Gift"
                className="w-[350px]
                drop-shadow-[0_20px_60px_rgba(168,85,247,.45)]
                hover:scale-105
                transition duration-500"
              />

              <div className="absolute top-5 right-5
              px-4 py-2 rounded-full
              bg-gradient-to-r
              from-emerald-400
              to-cyan-500
              text-sm font-bold">

                +30% Cashback

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}