export default function Roadmap() {
  return (
    <section className="relative py-20 md:py-28 px-6 bg-black text-white z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold">
          Roadmap
        </h2>

        {/* Grid */}
        <div className="mt-12 sm:mt-16 grid gap-10 sm:gap-12 md:gap-14 md:grid-cols-3">
          
          {/* Card 1 */}
          <div className="p-6 sm:p-8 bg-white/5 rounded-xl border border-white/10 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">Phase 1</h3>
            <ul className="mt-4 text-gray-300 space-y-2 text-sm sm:text-base">
              <li>Token Launch</li>
              <li>Community Formation</li>
              <li>First Major Buybacks</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="p-6 sm:p-8 bg-white/5 rounded-xl border border-white/10 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">Phase 2</h3>
            <ul className="mt-4 text-gray-300 space-y-2 text-sm sm:text-base">
              <li>Listings on Trackers</li>
              <li>Marketing Push</li>
              <li>Partnership Memes</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="p-6 sm:p-8 bg-white/5 rounded-xl border border-white/10 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">Phase 3</h3>
            <ul className="mt-4 text-gray-300 space-y-2 text-sm sm:text-base">
              <li>Seasonal Events</li>
              <li>Staking / Rewards</li>
              <li>Community-Driven Expansion</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
