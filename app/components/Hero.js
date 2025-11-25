"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-28 pb-20 md:pt-32 md:pb-32 overflow-hidden">
      {/* Subtle starry background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#2b2b2b,#000)] opacity-80 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        
        {/* LEFT — TEXT */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="text-green-400">$ABORTMAS</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-lg mx-auto md:mx-0 leading-relaxed">
            It&apos;s more than a token on pump fun — it&apos;s a movement. Grab a bag and hold.
            Abortmas is Christmas with a twist; the coin was launched to capture the dark humor
            of the crypto world.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href="https://app.streamflow.finance/contract/solana/mainnet/C8hyet5U94ch2EZms3oLK5kMLQFcuUuQ12MQ4AKVmLSx"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-green-500 text-black font-bold text-sm sm:text-base"
            >
              View Token (Streamflow)
            </a>

            <a
              href="https://dexscreener.com"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl border border-white/20 text-white backdrop-blur-sm text-sm sm:text-base"
            >
              Dex Chart
            </a>
          </div>

          {/* Subtext */}
          <div className="mt-6 text-xs sm:text-sm text-gray-400 max-w-lg mx-auto md:mx-0">
            <strong>Constant buy backs:</strong> As the developer, I will be doing constant buy
            backs and locks with creator rewards. First lock of 50 million tokens locked for
            three years.{" "}
            <a
              href="https://app.streamflow.finance/contract/solana/mainnet/C8hyet5U94ch2EZms3oLK5kMLQFcuUuQ12MQ4AKVmLSx"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-green-400"
            >
              View Lock Contract
            </a>
          </div>
        </div>

        {/* RIGHT — IMAGE */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-80 md:w-[400px] md:h-[400px] relative rounded-2xl overflow-hidden drop-shadow-2xl">
            <Image
              src="/abortmas.jpg"
              alt="Abortmas mascot"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
}
