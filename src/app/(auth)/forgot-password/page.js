"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  KeyRound,
  Headphones,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    // Frontend demo only. No email is actually sent.
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1] flex">
      {/* LEFT PANEL */}
      <section className="hidden lg:flex lg:w-[48%] relative overflow-hidden bg-[#123D32] p-12 xl:p-16 flex-col justify-between">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 w-[550px] h-[550px] rounded-full border border-white/10" />
        <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full bg-[#C5A46D]/10 blur-3xl" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 w-fit">
            <div className="w-12 h-12 rounded-2xl bg-[#C5A46D] flex items-center justify-center">
              <Building2 size={27} className="text-[#123D32]" />
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold">ApartmentHub</h1>
              <p className="text-[#C5A46D] text-xs tracking-[3px] uppercase">
                Community Living
              </p>
            </div>
          </Link>
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="w-20 h-20 rounded-3xl bg-[#C5A46D]/15 border border-[#C5A46D]/30 flex items-center justify-center mb-8">
            <KeyRound size={38} className="text-[#C5A46D]" />
          </div>

          <h2 className="text-4xl xl:text-5xl font-semibold text-white leading-tight">
            Account Security
            <br />
            <span className="text-[#C5A46D]">Made Simple.</span>
          </h2>

          <p className="text-white/65 text-base xl:text-lg leading-8 mt-6 max-w-lg">
            We help you securely regain access to your ApartmentHub account
            whenever you need it.
          </p>

          <div className="mt-12 space-y-5">
            {[
              "Secure password recovery",
              "Verified email communication",
              "Protected account access",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 size={19} className="text-[#C5A46D]" />
                <p className="text-white/80 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-white/45 text-xs border-t border-white/10 pt-6">
          © 2026 ApartmentHub. All rights reserved.
        </p>
      </section>

      {/* RIGHT PANEL */}
      <section className="w-full lg:w-[52%] flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[460px]">
          {/* Mobile logo */}
          <div className="flex justify-center mb-12 lg:hidden">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#123D32] flex items-center justify-center">
                <Building2 size={24} className="text-[#C5A46D]" />
              </div>
              <div>
                <h1 className="text-[#123D32] text-xl font-bold">
                  ApartmentHub
                </h1>
                <p className="text-[#73786F] text-[10px] tracking-[2px] uppercase">
                  Community Living
                </p>
              </div>
            </Link>
          </div>

          {!submitted ? (
            <>
              <div className="w-16 h-16 rounded-2xl bg-[#E5EEE9] flex items-center justify-center mb-7">
                <KeyRound size={29} className="text-[#245C48]" />
              </div>

              <span className="text-[#B18C53] text-xs font-bold uppercase tracking-[2px]">
                Account Recovery
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#252C28] mt-3">
                Forgot Password?
              </h2>

              <p className="text-[#73786F] text-sm leading-7 mt-4 mb-8">
                Don't worry! Enter the email address associated with your
                account. We'll help you reset your password.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#252C28] mb-2">
                    Registered Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92968D]"
                    />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      className="w-full min-h-[54px] pl-12 pr-4 rounded-xl border border-[#E9E2D5] bg-white text-[#252C28] text-sm outline-none focus:border-[#245C48] focus:ring-4 focus:ring-[#245C48]/10"
                    />
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full min-h-[54px] rounded-xl bg-[#123D32] hover:bg-[#245C48] text-white font-semibold text-sm flex items-center justify-center gap-3 transition-all shadow-lg shadow-[#123D32]/15 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Send Reset Instructions
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 border-t border-[#E9E2D5] pt-7">
                <Link
                  href="/login"
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-[#245C48] hover:text-[#A7834E]"
                >
                  <ArrowLeft size={17} />
                  Back to Login
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#E5EEE9] flex items-center justify-center mx-auto mb-7">
                <CheckCircle2 size={42} className="text-[#245C48]" />
              </div>

              <span className="text-[#B18C53] text-xs font-bold uppercase tracking-[2px]">
                Request Submitted
              </span>

              <h2 className="text-3xl font-bold text-[#252C28] mt-3">
                Check Your Email
              </h2>

              <p className="text-[#73786F] text-sm leading-7 mt-4">
                If an account exists for{" "}
                <span className="font-semibold text-[#252C28]">{email}</span>,
                password reset instructions will be sent to that address once
                email delivery is connected.
              </p>

              <div className="rounded-2xl bg-white border border-[#E9E2D5] p-5 mt-8 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F0E5] flex items-center justify-center">
                    <ShieldCheck size={21} className="text-[#A7834E]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#252C28]">
                      Keep your account secure
                    </p>
                    <p className="text-xs text-[#73786F] mt-1">
                      Never share your password or reset link with anyone.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/login"
                className="w-full min-h-[54px] mt-7 rounded-xl bg-[#123D32] hover:bg-[#245C48] text-white font-semibold text-sm flex items-center justify-center gap-3 transition-all"
              >
                Back to Login
                <ArrowRight size={18} />
              </Link>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setError("");
                }}
                className="mt-5 text-sm font-semibold text-[#245C48] hover:text-[#A7834E]"
              >
                Try another email address
              </button>
            </div>
          )}

          <div className="flex items-center justify-center gap-2 mt-12 text-xs text-[#73786F]">
            <Headphones size={15} />
            Need help? +91 89192 73834
          </div>
        </div>
      </section>
    </main>
  );
}
