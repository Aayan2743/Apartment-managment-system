"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  ShieldCheck,
  Users,
  BriefcaseBusiness,
  Headphones,
  Sparkles,
  Wallet,
  X,
  Star,
  Clock3,
  Home,
} from "lucide-react";

const plans = [
  {
    id: "registration",
    label: "Apartment Registration",
    subtitle: "Get your apartment listed on ApartmentHub.",
    price: "99",
    period: "one-time",
    note: "One-time registration fee",
    icon: Building2,
    featured: false,
    features: [
      "Register your apartment community",
      "Apartment profile listing",
      "Contact and location details",
      "Submit for Super Admin approval",
      "Apartment Admin account activation after approval",
    ],
    button: "Register Apartment",
    href: "/register",
  },
  {
    id: "management",
    label: "Apartment Management",
    subtitle: "Manage your complete apartment community.",
    price: "499",
    period: "/ month",
    note: "Billed monthly",
    icon: Home,
    featured: true,
    features: [
      "Everything in apartment registration",
      "Block, floor and flat management",
      "Owner and tenant management",
      "Monthly maintenance management",
      "Expense and payment tracking",
      "Resident management portal",
      "Notices and announcements",
      "Complaints and service requests",
      "Reports and community insights",
    ],
    button: "Get Started",
    href: "/register",
  },
  {
    id: "provider",
    label: "Service Provider",
    subtitle: "Grow your business with local apartment residents.",
    price: "99",
    period: "/ month",
    note: "Billed monthly",
    icon: BriefcaseBusiness,
    featured: false,
    features: [
      "Business profile listing",
      "Service category selection",
      "Location-based discovery",
      "Display contact information",
      "Receive resident enquiries",
      "Manage your service profile",
    ],
    button: "Join as Provider",
    href: "/service-provider/register",
  },
];

const comparison = [
  {
    feature: "Apartment listing",
    registration: true,
    management: true,
    provider: false,
  },
  {
    feature: "Block and floor management",
    registration: false,
    management: true,
    provider: false,
  },
  {
    feature: "Flat management",
    registration: false,
    management: true,
    provider: false,
  },
  {
    feature: "Owner and tenant management",
    registration: false,
    management: true,
    provider: false,
  },
  {
    feature: "Maintenance tracking",
    registration: false,
    management: true,
    provider: false,
  },
  {
    feature: "Expense management",
    registration: false,
    management: true,
    provider: false,
  },
  {
    feature: "Resident portal",
    registration: false,
    management: true,
    provider: false,
  },
  {
    feature: "Service business listing",
    registration: false,
    management: false,
    provider: true,
  },
  {
    feature: "Resident service enquiries",
    registration: false,
    management: false,
    provider: true,
  },
];

const faqs = [
  {
    question: "Is the ₹99 apartment registration fee recurring?",
    answer:
      "No. The ₹99 apartment registration fee is a one-time charge for submitting your apartment listing. It is separate from the ₹499 monthly apartment management subscription.",
  },
  {
    question: "When can I access the Apartment Admin dashboard?",
    answer:
      "After you submit your apartment registration, the Super Admin reviews your application. Once approved, your Apartment Admin access can be activated.",
  },
  {
    question: "What is included in the ₹499 monthly plan?",
    answer:
      "The apartment management plan includes blocks, floors, flats, owners, tenants, maintenance, expenses, notices, complaints, resident access and reporting features.",
  },
  {
    question: "Can a service provider register separately?",
    answer:
      "Yes. Plumbers, electricians, cleaners, laundry businesses and other local professionals can register through the Service Provider Registration page.",
  },
  {
    question: "What is the service provider subscription fee?",
    answer:
      "The service provider subscription is ₹99 per month. Provider listings are subject to Super Admin review and approval.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Subscription cancellation and billing policies will be managed through the platform's subscription and billing system once payment integration is enabled.",
  },
];

function PriceCard({ plan }) {
  const Icon = plan.icon;

  return (
    <div
      className={`relative flex flex-col rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
        plan.featured
          ? "border-[#C5A46D] bg-[#123D32] text-white shadow-xl lg:scale-[1.03]"
          : "border-[#E9E2D5] bg-white text-[#252C28] shadow-sm"
      }`}
    >
      {plan.featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C5A46D] px-5 py-2 text-[10px] font-bold uppercase tracking-wider text-[#123D32]">
          Most Popular
        </div>
      )}

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
          plan.featured ? "bg-white/10" : "bg-[#E5EEE9]"
        }`}
      >
        <Icon
          size={27}
          className={plan.featured ? "text-[#D8BE8B]" : "text-[#245C48]"}
        />
      </div>

      <h3
        className={`mt-6 text-xl font-bold ${
          plan.featured ? "text-white" : "text-[#123D32]"
        }`}
      >
        {plan.label}
      </h3>

      <p
        className={`mt-2 min-h-[42px] text-sm leading-6 ${
          plan.featured ? "text-white/65" : "text-[#73786F]"
        }`}
      >
        {plan.subtitle}
      </p>

      <div className="mt-7 border-b pb-7 border-current/10">
        <div className="flex items-end gap-1">
          <span
            className={`text-2xl font-semibold ${
              plan.featured ? "text-[#D8BE8B]" : "text-[#A7834E]"
            }`}
          >
            ₹
          </span>
          <span className="text-5xl font-bold tracking-tight">
            {plan.price}
          </span>
          <span
            className={`mb-1 text-sm ${
              plan.featured ? "text-white/65" : "text-[#73786F]"
            }`}
          >
            {plan.period}
          </span>
        </div>
        <p
          className={`mt-2 text-xs ${
            plan.featured ? "text-white/50" : "text-[#92968D]"
          }`}
        >
          {plan.note}
        </p>
      </div>

      <div className="mt-7 flex-1 space-y-4">
        {plan.features.map((feature) => (
          <div key={feature} className="flex items-start gap-3">
            <CheckCircle2
              size={17}
              className={`mt-0.5 shrink-0 ${
                plan.featured ? "text-[#D8BE8B]" : "text-[#245C48]"
              }`}
            />
            <span
              className={`text-sm leading-5 ${
                plan.featured ? "text-white/85" : "text-[#53635A]"
              }`}
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      <Link
        href={plan.href}
        className={`mt-9 flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition ${
          plan.featured
            ? "bg-[#C5A46D] text-[#123D32] hover:bg-[#D8BE8B]"
            : "bg-[#123D32] text-white hover:bg-[#245C48]"
        }`}
      >
        {plan.button}
        <ArrowRight size={17} />
      </Link>
    </div>
  );
}

function FAQItem({ item, open, onClick }) {
  return (
    <div className="border-b border-[#E9E2D5] last:border-0">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between gap-5 py-5 text-left"
      >
        <span className="text-sm font-semibold text-[#252C28] sm:text-base">
          {item.question}
        </span>
        <ChevronDown
          size={19}
          className={`shrink-0 text-[#A7834E] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <p className="max-w-3xl pb-5 text-sm leading-7 text-[#73786F]">
          {item.answer}
        </p>
      )}
    </div>
  );
}

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-[#E9E2D5] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32]">
              <Building2 size={24} className="text-[#C5A46D]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#123D32]">ApartmentHub</h1>
              <p className="text-[9px] uppercase tracking-[2px] text-[#73786F]">
                Community Living
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              href="/"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              Home
            </Link>
            <Link
              href="/apartments"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              Apartments
            </Link>
            <Link
              href="/services"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              Services
            </Link>
            <Link href="/pricing" className="text-sm font-bold text-[#245C48]">
              Pricing
            </Link>
            <Link
              href="/#about"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              About
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden text-sm font-semibold text-[#245C48] sm:block"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-[#123D32] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#245C48] sm:px-5 sm:text-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#123D32]">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-5 -top-16 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#245C48]/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#D8BE8B]">
            <Sparkles size={15} />
            Simple and Transparent Pricing
          </span>

          <h2 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Everything Your Community Needs.
            <span className="block text-[#D8BE8B]">
              At a Price You'll Love.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
            Affordable apartment management and local service discovery. Choose
            the plan that fits your needs and grow with ApartmentHub.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-white/70">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#D8BE8B]" />
              Transparent pricing
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#D8BE8B]" />
              Simple plans
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#D8BE8B]" />
              No hidden charges
            </span>
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#A7834E]">
            Our Plans
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#123D32] sm:text-4xl">
            Choose What Works for You
          </h2>
          <p className="mt-3 text-sm text-[#73786F]">
            Affordable plans designed for apartment communities and local
            businesses.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <PriceCard key={plan.id} plan={plan} />
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#92968D]">
          Apartment registration is a separate one-time fee. Apartment
          management and service provider plans are monthly subscriptions.
        </p>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-[#E9E2D5] bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A7834E]">
              Getting Started
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#123D32]">
              Simple Steps to Get Started
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Register",
                description:
                  "Submit your apartment or service provider registration details.",
                icon: Building2,
              },
              {
                number: "02",
                title: "Get Approved",
                description:
                  "Our Super Admin reviews your application before activation.",
                icon: ShieldCheck,
              },
              {
                number: "03",
                title: "Start Using",
                description:
                  "Access your dashboard and manage your community or business.",
                icon: Sparkles,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.number} className="relative text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5EEE9]">
                    <Icon size={28} className="text-[#245C48]" />
                  </div>
                  <span className="mt-5 block text-xs font-bold tracking-widest text-[#A7834E]">
                    STEP {item.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#123D32]">
                    {item.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#73786F]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#A7834E]">
            Compare Plans
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#123D32]">
            Find the Right Features
          </h2>
          <p className="mt-3 text-sm text-[#73786F]">
            See what's included in each ApartmentHub plan.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="bg-[#123D32] text-white">
                <th className="px-6 py-5 text-sm font-semibold">Features</th>
                <th className="px-5 py-5 text-center text-sm font-semibold">
                  Registration
                </th>
                <th className="bg-[#245C48] px-5 py-5 text-center text-sm font-semibold">
                  Management
                </th>
                <th className="px-5 py-5 text-center text-sm font-semibold">
                  Provider
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((item, index) => (
                <tr
                  key={item.feature}
                  className={index % 2 === 0 ? "bg-[#FBF8F1]" : "bg-white"}
                >
                  <td className="px-6 py-4 text-sm font-medium text-[#53635A]">
                    {item.feature}
                  </td>
                  {[item.registration, item.management, item.provider].map(
                    (included, i) => (
                      <td
                        key={i}
                        className={`px-5 py-4 text-center ${i === 1 ? "bg-[#E5EEE9]/50" : ""}`}
                      >
                        {included ? (
                          <CheckCircle2
                            className="mx-auto text-[#245C48]"
                            size={19}
                          />
                        ) : (
                          <span className="text-[#D4D0C7]">—</span>
                        )}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="bg-[#F0ECE2] py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {[
            {
              icon: Wallet,
              title: "Affordable",
              desc: "Simple pricing for every community.",
            },
            {
              icon: ShieldCheck,
              title: "Reliable",
              desc: "Approval-based platform access.",
            },
            {
              icon: Users,
              title: "Community Focused",
              desc: "Designed for apartment living.",
            },
            {
              icon: Headphones,
              title: "Support",
              desc: "Help when you need it.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Icon size={23} className="text-[#245C48]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#123D32]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#73786F]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#A7834E]">
            Need Help?
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#123D32]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-[#73786F]">
            Answers to common questions about our pricing and plans.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#E9E2D5] bg-white px-5 sm:px-8">
          {faqs.map((item, index) => (
            <FAQItem
              key={item.question}
              item={item}
              open={openFaq === index}
              onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
            />
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#123D32] px-7 py-12 text-center sm:px-12 sm:py-16">
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#D8BE8B]">
            Start Your Journey
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Ready to Make Community Living Better?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            Join ApartmentHub and simplify apartment management or grow your
            local service business.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A46D] px-7 py-4 text-sm font-bold text-[#123D32] hover:bg-[#D8BE8B]"
            >
              Register Apartment
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/service-provider/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-7 py-4 text-sm font-bold text-white hover:bg-white/10"
            >
              Join as Service Provider
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#102F28] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D]">
                <Building2 size={22} className="text-[#123D32]" />
              </div>
              <span className="text-lg font-bold">ApartmentHub</span>
            </div>
            <p className="mt-3 text-xs text-white/60">
              Better communities. Easier living.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-white/70">
            <Link href="/" className="hover:text-[#D8BE8B]">
              Home
            </Link>
            <Link href="/apartments" className="hover:text-[#D8BE8B]">
              Apartments
            </Link>
            <Link href="/services" className="hover:text-[#D8BE8B]">
              Services
            </Link>
            <Link href="/pricing" className="hover:text-[#D8BE8B]">
              Pricing
            </Link>
            <Link href="/login" className="hover:text-[#D8BE8B]">
              Login
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-center text-xs text-white/40">
          © {new Date().getFullYear()} ApartmentHub. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
