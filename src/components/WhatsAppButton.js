"use client";

import { Building2 } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "918919273834";

  const message = encodeURIComponent(
    "Hello ApartmentHub! I need assistance with apartment management services.",
  );

  return (
    <div className="fixed bottom-6 right-5 z-[100] sm:bottom-8 sm:right-8">
      {/* Tooltip */}
      <div className="absolute bottom-20 right-0 hidden w-56 rounded-2xl border border-[#E5EEE9] bg-white p-4 shadow-xl sm:block">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#123D32]">
            <Building2 size={21} />
          </div>

          <div>
            <p className="text-xs font-bold text-[#123D32]">
              ApartmentHub Support
            </p>
            <p className="mt-1 text-[11px] text-[#73786F]">
              How can we help you?
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ApartmentHub on WhatsApp"
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_35px_rgba(37,211,102,0.55)]"
      >
        {/* Pulse animation */}
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />

        <span className="absolute -inset-1 animate-pulse rounded-full border-2 border-[#25D366]/40" />

        {/* WhatsApp icon */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 h-9 w-9 transition-transform duration-300 group-hover:rotate-12"
          aria-hidden="true"
        >
          <path d="M16.01 3.2C8.96 3.2 3.23 8.91 3.22 15.94c0 2.23.59 4.41 1.71 6.33L3.1 28.8l6.7-1.76a12.84 12.84 0 0 0 6.2 1.58h.01c7.04 0 12.77-5.72 12.78-12.75a12.68 12.68 0 0 0-3.74-9.02 12.7 12.7 0 0 0-9.04-3.65Zm0 23.25h-.01a10.65 10.65 0 0 1-5.42-1.48l-.39-.23-3.98 1.04 1.06-3.87-.25-.4a10.6 10.6 0 0 1-1.63-5.67c0-5.87 4.78-10.65 10.66-10.65 2.85 0 5.53 1.11 7.54 3.12a10.58 10.58 0 0 1 3.12 7.55c-.01 5.88-4.79 10.66-10.7 10.66Zm5.85-7.98c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.84-1.59-1.88-1.78-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.48 4.83.77.33 1.37.53 1.84.68.77.25 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
        </svg>

        {/* Apartment icon badge */}
        <span className="absolute -left-1 -top-1 z-20 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#123D32] text-[#C5A46D] shadow-md">
          <Building2 size={13} />
        </span>
      </a>
    </div>
  );
}
