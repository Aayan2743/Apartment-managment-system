"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Heart,
  CheckCircle2,
} from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Home", href: "/" },
    { label: "Explore Apartments", href: "/apartments" },
    { label: "Apartment Management", href: "/management" },
    { label: "Nearby Services", href: "/services" },
    { label: "Pricing Plans", href: "/pricing" },
  ],
  "For Communities": [
    { label: "Register Apartment", href: "/register" },
    { label: "Committee Login", href: "/committee/login" },
    { label: "Owner Login", href: "/owner/login" },
    { label: "Tenant Information", href: "/tenants" },
  ],
  Support: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Help Center", href: "/help" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

const socialLinks = [
  { label: "Facebook", short: "f", href: "#" },
  { label: "Instagram", short: "ig", href: "#" },
  { label: "LinkedIn", short: "in", href: "#" },
  { label: "YouTube", short: "▶", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Demo only. Connect your Laravel API later.
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#123D32] text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8BD8B]">
              Stay Connected
            </span>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Get Community Updates.
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/60">
              Subscribe to receive platform updates, useful tips and community
              management insights.
            </p>
          </div>

          <div className="w-full max-w-md">
            {submitted ? (
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-4 text-sm text-white">
                <CheckCircle2 size={20} className="text-[#D8BD8B]" />
                Demo subscription completed. Connect Laravel to save
                subscribers.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-xl px-4 py-3 text-sm text-[#252C28] outline-none placeholder:text-[#A0A39C]"
                />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A46D] px-5 py-3 text-sm font-bold text-[#252C28] transition hover:bg-[#D8BD8B]"
                >
                  Subscribe
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5A46D]">
                <Building2 size={27} className="text-[#123D32]" />
              </div>

              <div>
                <span className="block text-xl font-bold tracking-tight">
                  ApartmentHub
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8BD8B]">
                  Smart Community Living
                </span>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
              A smarter way to discover apartments, manage residential
              communities and connect with trusted local service providers.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href="tel:+918919273834"
                className="flex items-center gap-3 text-sm text-white/70 transition hover:text-[#D8BD8B]"
              >
                <Phone size={16} className="text-[#D8BD8B]" />
                +91 89192 73834
              </a>

              <a
                href="mailto:support@apartmenthub.com"
                className="flex items-center gap-3 text-sm text-white/70 transition hover:text-[#D8BD8B]"
              >
                <Mail size={16} className="text-[#D8BD8B]" />
                support@apartmenthub.com
              </a>

              <p className="flex items-center gap-3 text-sm text-white/70">
                <MapPin size={16} className="text-[#D8BD8B]" />
                India
              </p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-[#D8BD8B]">
                {title}
              </h3>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition hover:translate-x-1 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social links */}
        <div className="mt-14 flex flex-col justify-between gap-7 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Follow our community
            </p>

            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-bold text-white/70 transition hover:border-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#123D32]"
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/50">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/45 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} ApartmentHub. All rights reserved.</p>

          <p className="flex items-center gap-1.5">
            Made with
            <Heart size={13} className="fill-[#C5A46D] text-[#C5A46D]" />
            for better communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
