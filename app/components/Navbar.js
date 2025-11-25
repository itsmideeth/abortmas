"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-9999 bg-transparent">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-green-500 flex items-center justify-center font-extrabold text-black">
            $A
          </div>
          <span className="font-bold text-lg">ABORTMAS</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-4">
          <NavLink href="https://dexscreener.com">Dex</NavLink>
          <NavLink href="https://x.com">X</NavLink>
          <NavLink href="https://t.me">Telegram</NavLink>

          <a
            href="https://app.streamflow.finance/contract/solana/mainnet/C8hyet5U94ch2EZms3oLK5kMLQFcuUuQ12MQ4AKVmLSx"
            target="_blank"
            rel="noreferrer"
            className="text-sm bg-green-500 px-3 py-2 rounded text-black font-semibold hover:bg-green-400 transition"
          >
            Streamflow
          </a>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden p-2 bg-white/10 rounded"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-neutral-900/95 backdrop-blur-sm border-t border-white/10">
          <div className="flex flex-col gap-4 px-6 py-4">
            <MobileNavLink href="https://dexscreener.com">Dex</MobileNavLink>
            <MobileNavLink href="https://x.com">X</MobileNavLink>
            <MobileNavLink href="https://t.me">Telegram</MobileNavLink>

            <a
              href="https://app.streamflow.finance/contract/solana/mainnet/C8hyet5U94ch2EZms3oLK5kMLQFcuUuQ12MQ4AKVmLSx"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 text-black text-sm px-4 py-2 rounded text-center font-semibold hover:bg-green-400 transition"
            >
              Streamflow
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm opacity-80 hover:opacity-100 transition"
    >
      {children}
    </a>
  );
}

function MobileNavLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm opacity-80 hover:opacity-100 transition"
    >
      {children}
    </a>
  );
}
