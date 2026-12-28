"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Layers3,
  Home,
  Users,
  Wallet,
  BellRing,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Building2,
    title: "Register Your Apartment",
    description:
      "Register your apartment and create its digital community profile.",
  },
  {
    icon: Layers3,
    title: "Blocks & Floors",
    description:
      "Create multiple blocks, floors and flats with flexible naming.",
  },
  {
    icon: Users,
    title: "Owners & Tenants",
    description:
      "Maintain owner profiles and let owners manage their tenant details.",
  },
  {
    icon: Wallet,
    title: "Maintenance & Expenses",
    description: "Track monthly maintenance, payments and community expenses.",
  },
  {
    icon: ShieldCheck,
    title: "Committee Dashboard",
    description:
      "Give committee members a centralized place to manage operations.",
  },
  {
    icon: BellRing,
    title: "Smart Notifications",
    description: "Share announcements, reminders and payment notifications.",
  },
];

const plans = [
  {
    name: "Apartment Listing",
    price: "99",
    period: "one-time",
    description: "Get your apartment listed on the platform.",
    features: [
      "Apartment registration",
      "Public apartment profile",
      "Admin approval",
    ],
  },
  {
    name: "Management Plan",
    price: "499",
    period: "/ month",
    description: "Manage your complete apartment community.",
    popular: true,
    features: [
      "Blocks, floors & flats",
      "Owner and tenant management",
      "Maintenance tracking",
      "Notifications and announcements",
    ],
  },
  {
    name: "Service Provider",
    price: "99",
    period: "/ month",
    description: "Reach residents looking for local services.",
    features: [
      "Business profile listing",
      "Local service visibility",
      "Resident enquiries",
    ],
  },
];

export default function CommunityManagement() {
  return (
    <section className="relative overflow-hidden bg-[#F4F0E7] py-20 sm:py-24">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#C5A46D]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-[#245C48]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#245C48]">
            <Building2 size={15} />
            Apartment Management
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#252C28] sm:text-4xl lg:text-5xl">
            Your Community,
            <span className="block text-[#245C48]">One Smart Platform.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#73786F] sm:text-lg">
            From apartment registration to everyday community operations, manage
            everything through one simple and organized platform.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Feature list */}
          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-[0_8px_30px_rgba(37,44,40,0.04)] transition-all hover:border-[#C5A46D]/60 hover:shadow-[0_15px_35px_rgba(37,44,40,0.09)]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] transition-colors group-hover:bg-[#123D32]">
                    <Icon
                      size={23}
                      className="text-[#123D32] transition-colors group-hover:text-[#D8BD8B]"
                    />
                  </div>

                  <h3 className="text-base font-bold text-[#252C28]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#73786F]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-[28px] border border-[#C5A46D]/30 bg-white p-4 shadow-[0_25px_70px_rgba(37,44,40,0.12)] sm:p-6">
              {/* Dashboard header */}
              <div className="flex items-center justify-between border-b border-[#E9E2D5] pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#73786F]">
                    Community Dashboard
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#252C28]">
                    Green Valley Residency
                  </h3>
                  <p className="mt-1 text-xs text-[#73786F]">
                    Nellore, Andhra Pradesh
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32]">
                  <Building2 className="text-[#D8BD8B]" size={23} />
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-2 gap-3 py-6">
                {[
                  { label: "Total Flats", value: "120", icon: Home },
                  { label: "Occupied", value: "108", icon: Users },
                  { label: "Total Blocks", value: "4", icon: Layers3 },
                  { label: "Collection", value: "₹85K", icon: IndianRupee },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#F7F5EF] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#73786F]">
                          {item.label}
                        </span>
                        <Icon size={17} className="text-[#245C48]" />
                      </div>
                      <p className="mt-3 text-2xl font-bold text-[#123D32]">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Activity */}
              <div className="rounded-2xl border border-[#E9E2D5] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="font-bold text-[#252C28]">
                    Recent Activities
                  </h4>
                  <span className="text-xs font-semibold text-[#245C48]">
                    Demo preview
                  </span>
                </div>

                {[
                  "Monthly maintenance updated",
                  "New tenant added to Block A",
                  "Community announcement published",
                ].map((activity) => (
                  <div
                    key={activity}
                    className="flex items-center gap-3 border-b border-[#E9E2D5] py-3 last:border-0 last:pb-0"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-[#245C48]"
                    />
                    <p className="text-sm text-[#73786F]">{activity}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating label */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-3 rounded-2xl border border-[#E9E2D5] bg-white p-4 shadow-xl sm:-left-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9]">
                  <BellRing size={20} className="text-[#245C48]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#252C28]">
                    Stay Connected
                  </p>
                  <p className="text-xs text-[#73786F]">Community updates</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Pricing */}
        <div className="mt-28">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A48650]">
              Simple & Affordable
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#252C28] sm:text-4xl">
              Plans That Make Sense
            </h2>
            <p className="mt-4 text-[#73786F]">
              Start small and choose the services your community needs.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-3xl border p-7 ${
                  plan.popular
                    ? "border-[#245C48] bg-[#123D32] text-white shadow-[0_20px_50px_rgba(18,61,50,0.18)]"
                    : "border-[#E9E2D5] bg-white text-[#252C28] shadow-[0_10px_35px_rgba(37,44,40,0.05)]"
                }`}
              >
                {plan.popular && (
                  <span className="absolute right-6 top-6 rounded-full bg-[#C5A46D] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#252C28]">
                    Most Popular
                  </span>
                )}

                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p
                  className={`mt-2 min-h-12 text-sm leading-6 ${
                    plan.popular ? "text-white/65" : "text-[#73786F]"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold">₹{plan.price}</span>
                  <span
                    className={`text-sm ${
                      plan.popular ? "text-white/60" : "text-[#73786F]"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <div
                  className={`my-7 h-px ${
                    plan.popular ? "bg-white/15" : "bg-[#E9E2D5]"
                  }`}
                />

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#C5A46D]"
                      />
                      <span
                        className={
                          plan.popular ? "text-white/85" : "text-[#73786F]"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all ${
                    plan.popular
                      ? "bg-[#C5A46D] text-[#252C28] hover:bg-[#D8BD8B]"
                      : "bg-[#123D32] text-white hover:bg-[#245C48]"
                  }`}
                >
                  Get Started
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-[#245C48] px-6 py-10 text-center sm:px-12">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to Simplify Your Apartment Management?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/70">
            Bring your residents, committee and community services together with
            one organized platform.
          </p>
          <Link
            href="/register"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#C5A46D] px-7 py-3.5 text-sm font-bold text-[#252C28] transition hover:bg-[#D8BD8B]"
          >
            Register Your Apartment
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
