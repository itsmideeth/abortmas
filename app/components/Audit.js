export default function Audit() {
  return (
    <section className="relative py-20 md:py-28 px-6 bg-black text-white z-10">
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
          Security & Trust
        </h2>

        <p className="mt-3 text-gray-300 text-base sm:text-lg max-w-xl mx-auto">
          Claimed audit & verified locks help ensure long-term sustainability.
        </p>

        {/* Card */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <div className="w-full sm:w-auto p-6 sm:p-8 bg-white/5 border border-white/10 rounded-xl text-center">
            <p className="text-lg sm:text-xl font-semibold">Verified Lock</p>

            <p className="mt-1 text-gray-300 text-sm sm:text-base">
              50M Supply Locked • 3 Years
            </p>

            <a
              href="https://app.streamflow.finance/contract/solana/mainnet/C8hyet5U94ch2EZms3oLK5kMLQFcuUuQ12MQ4AKVmLSx"
              target="_blank"
              className="mt-5 inline-block px-6 py-3 sm:px-8 sm:py-3 bg-green-500 text-black rounded-lg font-bold text-sm sm:text-base hover:bg-green-400 transition"
            >
              View on Streamflow
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
