"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Heart,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Wrench,
  Target,
  Eye,
  Handshake,
  Headphones,
  Mail,
  Phone,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const COLORS = {
  forest: "#123D32",
  green: "#245C48",
  gold: "#C5A46D",
  ivory: "#FBF8F1",
  charcoal: "#252C28",
  sage: "#E5EEE9",
  beige: "#E9E2D5",
  muted: "#73786F",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const features = [
  {
    icon: Building2,
    title: "Apartment Management",
    description:
      "Manage blocks, floors, flats, owners and tenants through one organized platform.",
  },
  {
    icon: Wallet,
    title: "Simple Payments",
    description:
      "Keep track of maintenance payments, subscriptions and apartment expenses.",
  },
  {
    icon: Wrench,
    title: "Local Services",
    description:
      "Discover nearby plumbers, electricians, cleaners and other trusted service providers.",
  },
  {
    icon: ShieldCheck,
    title: "Community Security",
    description:
      "Keep apartment information, notices and resident activities organized.",
  },
  {
    icon: Users,
    title: "Resident Experience",
    description:
      "Make it easier for residents, owners and tenants to stay connected.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Get assistance when setting up and managing your apartment community.",
  },
];

const values = [
  {
    icon: Heart,
    title: "People First",
    description:
      "We believe technology should make everyday community life simpler and more comfortable.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We aim to make apartment information and management activities more organized and transparent.",
  },
  {
    icon: Sparkles,
    title: "Simple Innovation",
    description:
      "We focus on practical digital solutions that solve real apartment management challenges.",
  },
  {
    icon: Handshake,
    title: "Community Together",
    description:
      "We want to bring residents, apartment management teams and local service providers closer.",
  },
];

const steps = [
  {
    number: "01",
    title: "Register Your Apartment",
    description:
      "Submit your apartment details and complete the simple registration process.",
  },
  {
    number: "02",
    title: "Get Verified",
    description:
      "Our platform administrator reviews the registration before access is approved.",
  },
  {
    number: "03",
    title: "Set Up Your Community",
    description:
      "Configure blocks, floors, flats, owners and tenants according to your apartment.",
  },
  {
    number: "04",
    title: "Manage Everything",
    description:
      "Bring apartment operations, resident communication and local services together.",
  },
];

export default function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Apartments", href: "/apartments" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#FBF8F1] text-[#252C28]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#E9E2D5] bg-[#FBF8F1]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32] text-[#C5A46D]">
              <Building2 size={23} />
            </div>
            <div>
              <h1 className="text-[22px] font-bold tracking-tight text-[#123D32]">
                ApartmentHub
              </h1>
              <p className="text-[9px] font-semibold uppercase tracking-[2.5px] text-[#73786F]">
                Better Community Living
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition ${
                  link.label === "About"
                    ? "font-semibold text-[#245C48]"
                    : "text-[#73786F] hover:text-[#245C48]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="rounded-full px-5 py-3 text-sm font-semibold text-[#123D32] transition hover:bg-[#E5EEE9]"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-full bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48]"
            >
              List Your Apartment
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9E2D5] text-[#123D32] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E9E2D5] bg-[#FBF8F1] px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    link.label === "About"
                      ? "bg-[#E5EEE9] text-[#123D32]"
                      : "text-[#73786F]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="mt-2 rounded-xl border border-[#E9E2D5] px-4 py-3 text-center text-sm font-semibold text-[#123D32]"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="mt-2 rounded-xl bg-[#123D32] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                List Your Apartment
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#123D32]">
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-12 h-[330px] w-[330px] rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-[#245C48]/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:px-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#D9C49D]">
              <Sparkles size={14} />
              About ApartmentHub
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              Better communities
              <span className="block text-[#C5A46D]">start with better</span>
              management.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              ApartmentHub is designed to simplify apartment management, connect
              residents and bring everyday community services together in one
              convenient digital platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-3 rounded-full bg-[#C5A46D] px-7 py-4 text-sm font-bold text-[#123D32] transition hover:bg-[#d6b982]"
              >
                Get Started
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/apartments"
                className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Apartments
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-white/10 p-3 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
                alt="Modern residential community"
                className="h-[340px] w-full rounded-[25px] object-cover sm:h-[450px]"
              />
              <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/30 bg-[#FBF8F1]/95 p-5 shadow-xl backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                    <Home size={23} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#123D32]">
                      One connected community
                    </p>
                    <p className="mt-1 text-xs text-[#73786F]">
                      Management · Residents · Services
                    </p>
                  </div>
                  <CheckCircle2 className="ml-auto text-[#245C48]" size={23} />
                </div>
              </div>
            </div>
            <div className="absolute -right-5 -top-5 -z-0 h-24 w-24 rounded-full bg-[#C5A46D]/20 blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
              Who We Are
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-[#123D32] sm:text-5xl">
              Making apartment living more organized and connected.
            </h2>
            <div className="mt-7 space-y-5 text-[15px] leading-8 text-[#73786F]">
              <p>
                Managing an apartment community involves many everyday
                responsibilities — maintaining resident records, organizing
                flats, handling maintenance, communicating notices and
                coordinating services.
              </p>
              <p>
                ApartmentHub brings these activities together through a
                centralized digital platform. Our goal is to reduce unnecessary
                complexity and help apartment communities manage their daily
                operations more efficiently.
              </p>
              <p>
                Whether you are an apartment administrator, an owner, a tenant
                or a local service provider, ApartmentHub is designed to make
                community interactions simpler.
              </p>
            </div>

            <Link
              href="/pricing"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#245C48] transition hover:gap-4"
            >
              Explore our plans
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-[24px]">
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85"
                alt="Modern apartment interior"
                className="h-[260px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[330px]"
              />
            </div>
            <div className="mt-10 overflow-hidden rounded-[24px]">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=85"
                alt="Contemporary residential building"
                className="h-[260px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[330px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#E5EEE9] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-[28px] bg-[#123D32] p-8 text-white sm:p-12"
          >
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C5A46D] text-[#123D32]">
              <Target size={27} />
            </div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#C5A46D]">
              Our Mission
            </p>
            <h3 className="text-3xl font-semibold leading-snug">
              Simplifying the way communities are managed.
            </h3>
            <p className="mt-5 text-sm leading-8 text-white/65">
              Our mission is to provide practical and accessible digital tools
              that help apartment administrators manage operations, residents
              stay informed and communities connect with useful local services.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.15 }}
            className="rounded-[28px] border border-[#D8E3DC] bg-[#FBF8F1] p-8 sm:p-12"
          >
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C5A46D]/20 text-[#245C48]">
              <Eye size={27} />
            </div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
              Our Vision
            </p>
            <h3 className="text-3xl font-semibold leading-snug text-[#123D32]">
              A smarter and more connected residential experience.
            </h3>
            <p className="mt-5 text-sm leading-8 text-[#73786F]">
              We envision communities where apartment management, resident
              communication and access to local services are connected through a
              simple and reliable digital experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
            What We Offer
          </p>
          <h2 className="text-3xl font-semibold text-[#123D32] sm:text-5xl">
            Everything your community needs, in one place.
          </h2>
          <p className="mt-5 leading-7 text-[#73786F]">
            A collection of useful tools designed around apartment
            administration and everyday resident needs.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group rounded-[24px] border border-[#E9E2D5] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C5A46D]/60 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48] transition group-hover:bg-[#123D32] group-hover:text-[#C5A46D]">
                  <Icon size={25} />
                </div>
                <h3 className="text-lg font-bold text-[#123D32]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#73786F]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-[#123D32] py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#C5A46D]">
              What Matters to Us
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-5xl">
              The values behind ApartmentHub.
            </h2>
            <p className="mt-5 leading-7 text-white/60">
              We believe a good community platform should be built around
              people, trust and practical solutions.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[24px] border border-white/10 bg-white/[0.05] p-7 transition hover:bg-white/[0.09]"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C5A46D]/15 text-[#C5A46D]">
                    <Icon size={23} />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
            Getting Started
          </p>
          <h2 className="text-3xl font-semibold text-[#123D32] sm:text-5xl">
            Four simple steps to get started.
          </h2>
          <p className="mt-5 leading-7 text-[#73786F]">
            Set up your apartment community and bring your daily management
            activities into one platform.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="mb-6 flex h-[62px] w-[62px] items-center justify-center rounded-2xl bg-[#123D32] text-xl font-bold text-[#C5A46D]">
                {step.number}
              </div>
              {index !== steps.length - 1 && (
                <div className="absolute left-[78px] top-[30px] hidden h-px w-[calc(100%-70px)] bg-[#C5A46D]/50 lg:block" />
              )}
              <h3 className="text-lg font-bold text-[#123D32]">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#73786F]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LOCATION / COMMUNITY */}
      <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div className="grid overflow-hidden rounded-[30px] bg-[#E9E2D5] lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-16">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#123D32] text-[#C5A46D]">
              <MapPin size={26} />
            </div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
              Built for Communities
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#123D32] sm:text-4xl">
              Connecting apartments and local services.
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#73786F]">
              ApartmentHub is designed to help residents discover useful
              services around their communities while giving apartment
              management teams a more organized way to handle daily
              responsibilities.
            </p>
            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#123D32] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#245C48]"
            >
              Explore Local Services
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative min-h-[320px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1100&q=85"
              alt="Residential community"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#123D32]/20" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#123D32] px-5 py-20 text-center sm:px-8 lg:py-24">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full border border-white/10" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative mx-auto max-w-3xl"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#C5A46D]">
            Be Part of a Better Community
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Ready to make apartment management simpler?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
            Bring your apartment community to ApartmentHub and start organizing
            your management activities in one place.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-3 rounded-full bg-[#C5A46D] px-7 py-4 text-sm font-bold text-[#123D32] transition hover:bg-[#d6b982]"
            >
              Register Your Apartment
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0D2F27] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
                  <Building2 size={23} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">ApartmentHub</h3>
                  <p className="text-[9px] uppercase tracking-[2px] text-white/50">
                    Better Community Living
                  </p>
                </div>
              </Link>
              <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
                A smarter way to manage apartment communities, connect residents
                and discover nearby services.
              </p>
              <div className="mt-6 flex gap-3">
                {["Facebook", "Instagram", "LinkedIn"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    aria-label={social}
                    className="flex h-10 items-center justify-center rounded-full border border-white/15 px-4 text-xs font-semibold text-white/70 transition hover:border-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#123D32]"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-[#C5A46D]">Quick Links</h4>
              <div className="flex flex-col gap-4 text-sm text-white/55">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <Link href="/apartments" className="hover:text-white">
                  Apartments
                </Link>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
                <Link href="/pricing" className="hover:text-white">
                  Pricing
                </Link>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-[#C5A46D]">Our Services</h4>
              <div className="flex flex-col gap-4 text-sm text-white/55">
                <Link href="/register" className="hover:text-white">
                  Apartment Registration
                </Link>
                <Link href="/apartments" className="hover:text-white">
                  Property Listings
                </Link>
                <Link href="/services" className="hover:text-white">
                  Local Service Providers
                </Link>
                <Link href="/pricing" className="hover:text-white">
                  Subscription Plans
                </Link>
                <Link href="/login" className="hover:text-white">
                  Portal Login
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-[#C5A46D]">Contact Us</h4>
              <div className="flex flex-col gap-5 text-sm text-white/55">
                <div className="flex items-start gap-3">
                  <Phone size={17} className="mt-0.5 text-[#C5A46D]" />
                  <span>+91 89192 73834</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={17} className="mt-0.5 text-[#C5A46D]" />
                  <span>support@apartmenthub.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 text-[#C5A46D]" />
                  <span>India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row">
            <p>
              © {new Date().getFullYear()} ApartmentHub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
