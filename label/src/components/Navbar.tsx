"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left - Hamburger (mobile) */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Center - Logo */}
        <div className="flex justify-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={80}
            height={40}
            className="object-contain"
          />
        </div>

        {/* Right - Icons */}
        <div className="flex items-center gap-4">
          <Search className="w-5 h-5 cursor-pointer" />
          <User className="w-5 h-5 cursor-pointer hidden md:block" />
          <ShoppingBag className="w-5 h-5 cursor-pointer" />
        </div>
      </div>

      {/* Desktop menu */}
      <div className="hidden md:flex justify-center gap-10 pb-3 text-sm font-medium text-gray-800">
        <NavLinks />
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 py-4 border-t border-gray-200 text-gray-800 bg-white">
          <NavLinks />
        </div>
      )}
    </nav>
  );
}

// ✨ Separate component for links (cleaner)
function NavLinks() {
  return (
    <>
      <Link href="/" className="hover:underline underline-offset-4">
        Home
      </Link>
      <Link href="/shirts" className="hover:underline underline-offset-4">
        Shirts
      </Link>
      <Link href="/pants" className="hover:underline underline-offset-4">
        Pants
      </Link>
      <Link href="/made-on-order" className="hover:underline underline-offset-4">
        Made On Order
      </Link>
      <Link href="/on-sale" className="hover:underline underline-offset-4">
        On Sale
      </Link>
      <Link href="/track-order" className="hover:underline underline-offset-4">
        Track Your Order
      </Link>
    </>
  );
}
