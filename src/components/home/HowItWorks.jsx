"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  ShieldCheck,
  Building2,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Register Your Apartment",
    description:
      "Submit your apartment details, address and committee contact information.",
    details: [
      "Quick registration",
      "Basic apartment information",
      "One-time ₹99 listing fee",
    ],
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Get Admin Approval",
    description:
      "Our platform administrator reviews your application and approves your apartment listing.",
    details: [
      "Application verification",
      "Approval notification",
      "Apartment admin access",
    ],
  },
  {
    number: "03",
    icon: Building2,
    title: "Set Up Your Community",
    description:
      "Create blocks, floors and flats. Add committee members and apartment owners.",
    details: [
      "Create blocks and floors",
      "Add flats and owners",
      "Invite committee members",
    ],
  },
  {
    number: "04",
    icon: Users,
    title: "Manage Everything",
    description:
      "Manage residents, tenants, maintenance, expenses and community announcements.",
    details: [
      "Owner and tenant management",
      "Maintenance tracking",
      "Community notifications",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#E5EEE9] blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#C5A46D]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-[#FBF8F1] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#245C48]">
            <Sparkles size={14} />
            Simple Process
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#252C28] sm:text-4xl lg:text-5xl">
            Get Started in
            <span className="text-[#245C48]"> Four Simple Steps.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#73786F]">
            Getting your apartment online and managing your community has never
            been easier. Follow these simple steps to get started.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line - desktop */}
          <div className="absolute left-[12%] right-[12%] top-12 hidden border-t-2 border-dashed border-[#C5A46D]/50 lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Icon circle */}
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-white bg-[#123D32] shadow-[0_8px_25px_rgba(18,61,50,0.18)]">
                    <Icon
                      size={34}
                      strokeWidth={1.7}
                      className="text-[#D8BD8B]"
                    />

                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#C5A46D] text-xs font-bold text-[#252C28]">
                      {step.number}
                    </span>
                  </div>

                  {/* Card */}
                  <div className="mt-7 w-full rounded-2xl border border-[#E9E2D5] bg-[#FBF8F1] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#C5A46D]/60 hover:shadow-[0_15px_35px_rgba(37,44,40,0.08)]">
                    <h3 className="text-lg font-bold text-[#252C28]">
                      {step.title}
                    </h3>

                    <p className="mt-3 min-h-[84px] text-sm leading-6 text-[#73786F]">
                      {step.description}
                    </p>

                    <div className="my-5 h-px bg-[#E9E2D5]" />

                    <ul className="space-y-3 text-left">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-xs font-medium text-[#73786F]"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-[#245C48]"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Arrow between steps */}
                  {index !== steps.length - 1 && (
                    <div className="absolute -bottom-8 left-1/2 hidden -translate-x-1/2 text-[#C5A46D] lg:hidden">
                      <ArrowRight size={20} />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-[28px] bg-[#123D32] p-8 sm:p-12"
        >
          <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8BD8B]">
                Start Your Community Journey
              </span>

              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Bring Your Apartment Community Together.
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/65">
                Register your apartment today and take the first step towards
                smarter community management.
              </p>
            </div>

            <Link
              href="/register"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#C5A46D] px-7 py-4 text-sm font-bold text-[#252C28] transition hover:bg-[#D8BD8B]"
            >
              Register Your Apartment
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
