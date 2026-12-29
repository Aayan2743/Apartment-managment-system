"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  ShieldCheck,
  Users,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  Home,
  Headphones,
  KeyRound,
} from "lucide-react";

const portals = [
  {
    id: "resident",
    label: "Resident",
    description: "Access your apartment",
    icon: Home,
  },
  {
    id: "apartment-admin",
    label: "Apartment Admin",
    description: "Manage your community",
    icon: Building2,
  },
  {
    id: "super-admin",
    label: "Super Admin",
    description: "Platform administration",
    icon: ShieldCheck,
  },
];

export default function LoginPage() {
  const router = useRouter();

  const [portal, setPortal] = useState("resident");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    // Frontend demo authentication only.
    setTimeout(() => {
      setLoading(false);

      if (portal === "resident") {
        router.push("/resident/dashboard");
      } else if (portal === "apartment-admin") {
        router.push("/apartment-admin/dashboard");
      } else {
        router.push("/super-admin/dashboard");
      }
    }, 800);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1] flex">
      {/* LEFT BRANDING PANEL */}
      <section className="hidden lg:flex lg:w-[48%] xl:w-[52%] relative overflow-hidden bg-[#123D32] p-12 xl:p-16 flex-col justify-between">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 w-[550px] h-[550px] rounded-full border border-white/10" />
        <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full bg-[#C5A46D]/10 blur-3xl" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 w-fit">
            <div className="w-12 h-12 rounded-2xl bg-[#C5A46D] flex items-center justify-center">
              <Building2 size={27} className="text-[#123D32]" />
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold tracking-tight">
                ApartmentHub
              </h1>
              <p className="text-[#C5A46D] text-xs tracking-[3px] uppercase">
                Community Living
              </p>
            </div>
          </Link>
        </div>

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-4 py-2 text-[#E5D1AA] text-sm mb-7">
            <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
            Your community, connected
          </span>

          <h2 className="text-4xl xl:text-5xl font-semibold text-white leading-[1.2]">
            Better Living.
            <br />
            <span className="text-[#C5A46D]">Smarter Communities.</span>
          </h2>

          <p className="text-white/65 text-base xl:text-lg leading-8 mt-6 max-w-lg">
            A simpler way to manage your apartment, connect with your community,
            manage maintenance and access everyday services.
          </p>

          <div className="mt-12 space-y-5">
            {[
              "Manage your apartment from anywhere",
              "Stay connected with your community",
              "Access services and track payments",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#C5A46D]/15 flex items-center justify-center">
                  <CheckCircle2 size={16} className="text-[#C5A46D]" />
                </div>
                <p className="text-white/80 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 pt-6 flex items-center justify-between">
          <p className="text-white/45 text-xs">
            © 2026 ApartmentHub. All rights reserved.
          </p>
          <p className="text-[#C5A46D] text-xs">Live Better Together</p>
        </div>
      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className="w-full lg:w-[52%] xl:w-[48%] flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[470px]">
          {/* Mobile Logo */}
          <div className="flex justify-center mb-9 lg:hidden">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#123D32] flex items-center justify-center">
                <Building2 className="text-[#C5A46D]" size={24} />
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

          <div className="mb-8">
            <span className="text-[#B18C53] text-xs font-bold uppercase tracking-[2px]">
              Welcome Back
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#252C28] mt-3">
              Sign in to your account
            </h2>
            <p className="text-[#73786F] mt-3 text-sm leading-6">
              Select your portal and enter your login credentials to continue.
            </p>
          </div>

          {/* PORTAL SELECTOR */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-7">
            {portals.map((item) => {
              const Icon = item.icon;
              const active = portal === item.id;

              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    setPortal(item.id);
                    setError("");
                  }}
                  className={`rounded-2xl border p-3 sm:p-4 text-center transition-all ${
                    active
                      ? "border-[#123D32] bg-[#E5EEE9] shadow-sm"
                      : "border-[#E9E2D5] bg-white hover:border-[#C5A46D]"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl mx-auto flex items-center justify-center ${
                      active
                        ? "bg-[#123D32] text-[#C5A46D]"
                        : "bg-[#F5F2EA] text-[#73786F]"
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <p
                    className={`text-[11px] sm:text-xs font-bold mt-2 ${
                      active ? "text-[#123D32]" : "text-[#454B45]"
                    }`}
                  >
                    {item.label}
                  </p>
                </button>
              );
            })}
          </div>

          {/* LOGIN FORM */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#252C28] mb-2">
                Email Address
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
                  placeholder="Enter your email address"
                  className="w-full h-13 min-h-[52px] pl-12 pr-4 rounded-xl border border-[#E9E2D5] bg-white text-[#252C28] text-sm outline-none transition focus:border-[#245C48] focus:ring-4 focus:ring-[#245C48]/10"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-[#252C28]">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#245C48] hover:text-[#C5A46D]"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92968D]"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-13 min-h-[52px] pl-12 pr-12 rounded-xl border border-[#E9E2D5] bg-white text-[#252C28] text-sm outline-none transition focus:border-[#245C48] focus:ring-4 focus:ring-[#245C48]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#92968D] hover:text-[#123D32]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-[#245C48]"
                />
                <span className="text-xs text-[#73786F]">Remember me</span>
              </label>
              <span className="text-xs text-[#73786F]">Secure login</span>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-13 min-h-[52px] rounded-xl bg-[#123D32] hover:bg-[#245C48] text-white font-semibold text-sm flex items-center justify-center gap-3 transition-all shadow-lg shadow-[#123D32]/15 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* REGISTRATION */}
          <div className="mt-7 rounded-2xl border border-[#E9E2D5] bg-white p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5F0E5] flex items-center justify-center shrink-0">
                <Building2 size={20} className="text-[#A7834E]" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#252C28]">
                  Register your apartment
                </h3>
                <p className="text-xs text-[#73786F] leading-5 mt-1">
                  Bring your apartment community onto ApartmentHub.
                </p>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#245C48] mt-3 hover:text-[#A7834E]"
                >
                  Register Now <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* SUPPORT */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-8">
            <Link
              href="/"
              className="text-xs text-[#73786F] hover:text-[#123D32]"
            >
              ← Back to Home
            </Link>

            <a
              href="tel:+918919273834"
              className="flex items-center gap-2 text-xs text-[#73786F] hover:text-[#123D32]"
            >
              <Headphones size={15} />
              Need help? +91 89192 73834
            </a>
          </div>

          <p className="text-center text-[10px] text-[#A1A397] mt-8">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  );
}
