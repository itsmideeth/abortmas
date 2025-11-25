export default function Team() {
  return (
    <section className="relative py-20 px-4 sm:px-6 bg-neutral-900 text-white z-10">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
          Team
        </h2>

        <p className="mt-3 text-gray-300 max-w-xl mx-auto text-sm sm:text-base">
          A mysterious squad of holiday degenerates keeping the chaos alive.
        </p>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-3xl sm:text-4xl">
              🎅
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-bold">Chief Elf Officer</h3>
            <p className="text-gray-300 mt-2 text-sm sm:text-base">
              Runs the mischief.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-3xl sm:text-4xl">
              🤶
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-bold">Holiday Strategist</h3>
            <p className="text-gray-300 mt-2 text-sm sm:text-base">
              Plans the chaos.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-3xl sm:text-4xl">
              🧝
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-bold">Lead Meme Engineer</h3>
            <p className="text-gray-300 mt-2 text-sm sm:text-base">
              Optimizes the degeneracy.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
