"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  KeyRound,
} from "lucide-react";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const checks = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(password),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const strength = checks.filter((item) => item.valid).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (strength < 5) {
      setError("Please satisfy all password requirements.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    // Frontend demonstration only.
    // Laravel password reset API integration will be added later.
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1] flex">
      {/* BRANDING PANEL */}
      <section className="hidden lg:flex lg:w-[48%] relative overflow-hidden bg-[#123D32] p-12 xl:p-16 flex-col justify-between">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 w-[550px] h-[550px] rounded-full border border-white/10" />
        <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full bg-[#C5A46D]/10 blur-3xl" />

        <Link href="/" className="relative z-10 flex items-center gap-3 w-fit">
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

        <div className="relative z-10 max-w-xl">
          <div className="w-20 h-20 rounded-3xl bg-[#C5A46D]/15 border border-[#C5A46D]/30 flex items-center justify-center mb-8">
            <ShieldCheck size={38} className="text-[#C5A46D]" />
          </div>

          <h2 className="text-4xl xl:text-5xl font-semibold text-white leading-tight">
            Protect Your
            <br />
            <span className="text-[#C5A46D]">Account Access.</span>
          </h2>

          <p className="text-white/65 text-lg leading-8 mt-6 max-w-lg">
            Create a strong password to keep your apartment information and
            personal account protected.
          </p>

          <div className="mt-12 space-y-5">
            {[
              "Create a strong unique password",
              "Never share your login credentials",
              "Keep your account information safe",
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

      {/* RESET FORM */}
      <section className="w-full lg:w-[52%] flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[460px]">
          {/* MOBILE LOGO */}
          <div className="flex justify-center mb-10 lg:hidden">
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

          {!success ? (
            <>
              <div className="w-16 h-16 rounded-2xl bg-[#E5EEE9] flex items-center justify-center mb-7">
                <KeyRound size={29} className="text-[#245C48]" />
              </div>

              <span className="text-[#B18C53] text-xs font-bold uppercase tracking-[2px]">
                Password Recovery
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#252C28] mt-3">
                Create New Password
              </h2>

              <p className="text-[#73786F] text-sm leading-7 mt-4 mb-8">
                Choose a strong password for your ApartmentHub account.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* NEW PASSWORD */}
                <div>
                  <label className="block text-sm font-semibold text-[#252C28] mb-2">
                    New Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92968D]"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full min-h-[54px] pl-12 pr-12 rounded-xl border border-[#E9E2D5] bg-white text-[#252C28] text-sm outline-none focus:border-[#245C48] focus:ring-4 focus:ring-[#245C48]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#92968D]"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* PASSWORD STRENGTH */}
                <div className="rounded-xl bg-white border border-[#E9E2D5] p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-semibold text-[#252C28]">
                      Password Strength
                    </span>
                    <span className="text-xs font-semibold text-[#245C48]">
                      {password.length === 0
                        ? "Not entered"
                        : strength === 5
                          ? "Strong"
                          : strength >= 3
                            ? "Medium"
                            : "Weak"}
                    </span>
                  </div>

                  <div className="flex gap-1.5 mb-4">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <div
                        key={item}
                        className={`h-1.5 flex-1 rounded-full ${
                          strength >= item ? "bg-[#245C48]" : "bg-[#E9E2D5]"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {checks.map((item) => (
                      <div key={item.label} className="flex items-center gap-2">
                        <CheckCircle2
                          size={14}
                          className={
                            item.valid ? "text-[#245C48]" : "text-[#B8B8AE]"
                          }
                        />
                        <span
                          className={`text-[11px] ${item.valid ? "text-[#245C48]" : "text-[#92968D]"}`}
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label className="block text-sm font-semibold text-[#252C28] mb-2">
                    Confirm Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92968D]"
                    />

                    <input
                      type={showConfirm ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full min-h-[54px] pl-12 pr-12 rounded-xl border border-[#E9E2D5] bg-white text-[#252C28] text-sm outline-none focus:border-[#245C48] focus:ring-4 focus:ring-[#245C48]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#92968D]"
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {confirmPassword.length > 0 && (
                    <p
                      className={`text-xs mt-2 ${password === confirmPassword ? "text-[#245C48]" : "text-red-600"}`}
                    >
                      {password === confirmPassword
                        ? "Passwords match"
                        : "Passwords do not match"}
                    </p>
                  )}
                </div>

                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full min-h-[54px] rounded-xl bg-[#123D32] hover:bg-[#245C48] text-white font-semibold text-sm flex items-center justify-center gap-3 transition-all disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Updating Password...
                    </>
                  ) : (
                    <>
                      Reset Password
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <Link
                href="/login"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#245C48] mt-8 hover:text-[#A7834E]"
              >
                <ArrowLeft size={17} />
                Back to Login
              </Link>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#E5EEE9] flex items-center justify-center mx-auto mb-7">
                <CheckCircle2 size={42} className="text-[#245C48]" />
              </div>

              <span className="text-[#B18C53] text-xs font-bold uppercase tracking-[2px]">
                Completed
              </span>

              <h2 className="text-3xl font-bold text-[#252C28] mt-3">
                Password Updated!
              </h2>

              <p className="text-[#73786F] text-sm leading-7 mt-4">
                Your password has been updated in this frontend demonstration.
                Actual account credentials have not been changed until Laravel
                authentication is integrated.
              </p>

              <Link
                href="/login"
                className="w-full min-h-[54px] mt-8 rounded-xl bg-[#123D32] hover:bg-[#245C48] text-white font-semibold text-sm flex items-center justify-center gap-3"
              >
                Continue to Login
                <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
