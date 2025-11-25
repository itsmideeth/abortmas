export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#434343]">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-300">
        
        {/* Left Section */}
        <div className="text-center md:text-left">
          © {new Date().getFullYear()} Abortmas — Christmas with a twist.
        </div>

        {/* Right Section - Links */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center">
          <a href="/imprint" className="hover:underline">Imprint</a>
          <a href="/privacy" className="hover:underline">Privacy Policy</a>
          <a href="/cookie" className="hover:underline">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
