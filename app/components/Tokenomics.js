export default function Tokenomics() {
  return (
    <section className="relative py-20 px-4 sm:px-6 bg-neutral-900 text-white z-10">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
          Tokenomics
        </h2>

        <p className="mt-3 text-gray-300 max-w-xl mx-auto text-sm sm:text-base">
          A simple, transparent structure built for long-term community strength.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-14">

          <div className="p-6 bg-white/10 rounded-xl border border-white/10">
            <h3 className="text-xl sm:text-2xl font-bold">Total Supply</h3>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-green-400">
              100,000,000
            </p>
          </div>

          <div className="p-6 bg-white/10 rounded-xl border border-white/10">
            <h3 className="text-xl sm:text-2xl font-bold">Locked Supply</h3>
            <p className="mt-2 text-gray-300 text-sm sm:text-base">
              50M locked for 3 years on Streamflow
            </p>
          </div>

          <div className="p-6 bg-white/10 rounded-xl border border-white/10">
            <h3 className="text-xl sm:text-2xl font-bold">Buybacks</h3>
            <p className="mt-2 text-gray-300 text-sm sm:text-base">
              Constant buybacks from creator rewards
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
