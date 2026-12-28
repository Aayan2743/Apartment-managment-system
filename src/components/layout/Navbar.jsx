"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Apartments", href: "/apartments", dropdown: true },
  { name: "Services", href: "/services", dropdown: true },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E9E2D5] bg-[#FBF8F1]/95 backdrop-blur-2xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 lg:px-10">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#123D32] to-[#245C48] text-[#C5A46D] shadow-lg shadow-[#123D32]/20 transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <Building2 size={25} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-[21px] font-extrabold tracking-tight text-[#252C28]">
              Apartment<span className="text-[#C5A46D]">Hub</span>
            </h1>

            <p className="text-[10px] font-medium tracking-[1.5px] text-[#73786F]">
              MANAGE · LIST · LIVE BETTER
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center gap-1 rounded-full px-5 py-3 text-[14px] font-semibold transition-all duration-300 ${
                index === 0
                  ? "bg-[#E5EEE9] text-[#123D32]"
                  : "text-[#555E56] hover:bg-[#E5EEE9] hover:text-[#123D32]"
              }`}
            >
              {item.name}

              {item.dropdown && (
                <ChevronDown
                  size={15}
                  className="transition-transform group-hover:rotate-180"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="rounded-xl border border-[#D8D2C5] px-5 py-3 text-sm font-semibold text-[#252C28] transition hover:border-[#C5A46D] hover:bg-[#F2EADB]"
          >
            Login
          </Link>

          <Link
            href="/register-apartment"
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123D32] to-[#245C48] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#123D32]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            List Your Apartment
            <ArrowUpRight
              size={17}
              className="text-[#D8BD8B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9E2D5] text-[#123D32] transition hover:bg-[#E5EEE9] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#E9E2D5] bg-[#FBF8F1] lg:hidden"
          >
            <div className="space-y-2 px-5 py-5">
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#D8E4DA] bg-[#E5EEE9] p-3 text-sm font-medium text-[#123D32]">
                <Sparkles size={17} className="text-[#C5A46D]" />
                Smart Apartment Living Platform
              </div>

              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-[#3E4941] transition hover:bg-[#E5EEE9] hover:text-[#123D32]"
                >
                  {item.name}
                  <ArrowUpRight size={16} className="text-[#C5A46D]" />
                </Link>
              ))}

              <div className="grid grid-cols-2 gap-3 border-t border-[#E9E2D5] pt-4">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-[#D8D2C5] py-3 text-center text-sm font-semibold text-[#252C28] transition hover:bg-[#F2EADB]"
                >
                  Login
                </Link>

                <Link
                  href="/register-apartment"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#123D32] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#245C48]"
                >
                  Register
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
