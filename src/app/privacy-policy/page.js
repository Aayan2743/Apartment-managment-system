"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Building2,
  ShieldCheck,
  LockKeyhole,
  Database,
  UserCheck,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

const sections = [
  {
    id: "information",
    title: "1. Information We Collect",
    content: [
      {
        heading: "Personal Information",
        text: "We may collect your name, email address, mobile number, residential address and other contact details when you register an account or submit an enquiry.",
      },
      {
        heading: "Apartment Information",
        text: "Apartment administrators may provide apartment names, addresses, blocks, floors, flat numbers, owner details, tenant details and related community information.",
      },
      {
        heading: "Service Provider Information",
        text: "Service providers may submit business names, service categories, contact details, business descriptions, operating locations and service availability.",
      },
      {
        heading: "Usage Information",
        text: "We may collect information about how users interact with the platform, including pages visited, actions performed and technical information needed to maintain and improve the service.",
      },
    ],
  },
  {
    id: "usage",
    title: "2. How We Use Your Information",
    content: [
      {
        heading: "Account Management",
        text: "To create and manage user accounts, verify registration details and provide access to the appropriate platform features.",
      },
      {
        heading: "Apartment Operations",
        text: "To help apartment administrators organize resident records, maintenance information, notices, payments and other community activities.",
      },
      {
        heading: "Communication",
        text: "To respond to enquiries, provide service-related updates, send important notices and communicate information about your account.",
      },
      {
        heading: "Platform Improvement",
        text: "To understand platform usage, improve functionality, maintain security and develop better user experiences.",
      },
    ],
  },
  {
    id: "sharing",
    title: "3. Information Sharing",
    content: [
      {
        heading: "Within Apartment Communities",
        text: "Certain information may be visible to authorized apartment administrators, owners, tenants or residents when required for apartment management activities.",
      },
      {
        heading: "Service Providers",
        text: "When a resident requests a service, relevant contact and request information may be shared with the selected service provider to facilitate the enquiry.",
      },
      {
        heading: "Technology Partners",
        text: "We may use third-party technology providers for hosting, communications, payment processing and other platform operations. Such providers may process information as necessary to deliver their services.",
      },
      {
        heading: "Legal Requirements",
        text: "Information may be disclosed when required by applicable law, legal process or a valid request from an authorized authority.",
      },
    ],
  },
  {
    id: "security",
    title: "4. Data Security",
    content: [
      {
        heading: "Security Measures",
        text: "We aim to use appropriate technical and organizational safeguards to protect information against unauthorized access, alteration, disclosure or loss.",
      },
      {
        heading: "Account Responsibility",
        text: "Users should keep their login credentials confidential and notify the platform administrator if they suspect unauthorized access.",
      },
      {
        heading: "Important Notice",
        text: "No online platform or method of electronic storage can be guaranteed to be completely secure. We cannot promise absolute security of information transmitted through the internet.",
      },
    ],
  },
  {
    id: "cookies",
    title: "5. Cookies and Similar Technologies",
    content: [
      {
        heading: "Website Functionality",
        text: "The platform may use cookies or similar technologies to support essential website functionality, remember preferences and improve the user experience.",
      },
      {
        heading: "Browser Settings",
        text: "You can manage cookies through your browser settings. Disabling certain cookies may affect some platform features.",
      },
    ],
  },
  {
    id: "retention",
    title: "6. Data Retention",
    content: [
      {
        heading: "Storage Period",
        text: "We retain information for as long as necessary to provide the platform services, fulfill legitimate operational requirements and comply with applicable legal obligations.",
      },
      {
        heading: "Deletion Requests",
        text: "Users may contact us to request correction or deletion of personal information, subject to applicable legal, contractual and operational requirements.",
      },
    ],
  },
  {
    id: "rights",
    title: "7. Your Privacy Rights",
    content: [
      {
        heading: "Access and Correction",
        text: "You may request access to your personal information and ask us to correct information that is inaccurate or incomplete.",
      },
      {
        heading: "Withdrawal of Consent",
        text: "Where processing is based on consent, you may withdraw that consent, subject to applicable legal requirements and the consequences of withdrawal.",
      },
      {
        heading: "Privacy Enquiries",
        text: "You can contact our support team for questions, concerns or requests relating to your personal information.",
      },
    ],
  },
  {
    id: "children",
    title: "8. Children's Privacy",
    content: [
      {
        heading: "Age Requirements",
        text: "ApartmentHub is intended for individuals who can legally use the platform under applicable law. We do not knowingly collect personal information from children without appropriate authorization where required.",
      },
    ],
  },
  {
    id: "changes",
    title: "9. Changes to This Policy",
    content: [
      {
        heading: "Policy Updates",
        text: "We may update this Privacy Policy from time to time to reflect changes in platform functionality, operational practices or applicable legal requirements.",
      },
      {
        heading: "Updated Version",
        text: "Any revised policy will be published on this page with an updated effective date. We encourage users to review this page periodically.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Apartments", href: "/apartments" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <main className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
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

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#73786F] transition hover:text-[#245C48]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/register"
            className="hidden items-center gap-2 rounded-full bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48] lg:flex"
          >
            List Your Apartment
            <ArrowUpRight size={16} />
          </Link>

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
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#73786F] hover:bg-[#E5EEE9]"
                >
                  {link.label}
                </Link>
              ))}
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
      <section className="relative overflow-hidden bg-[#123D32] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-[#245C48]/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1100px]">
          <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C5A46D] text-[#123D32]">
            <ShieldCheck size={32} />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#C5A46D]">
            Your Privacy Matters
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-6xl">
            Privacy Policy
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
            This policy explains how ApartmentHub collects, uses, stores and
            shares information when you access or use our platform.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-white/60">
            <span className="rounded-full border border-white/20 px-4 py-2">
              Effective Date: 29 December 2026
            </span>
            <span className="rounded-full border border-white/20 px-4 py-2">
              Last Updated: 29 December 2026
            </span>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[280px_1fr] lg:px-12 lg:py-20">
        {/* TABLE OF CONTENTS */}
        <aside className="h-fit rounded-[24px] border border-[#E9E2D5] bg-white p-6 lg:sticky lg:top-28">
          <h3 className="mb-5 font-bold text-[#123D32]">On This Page</h3>

          <nav className="flex flex-col gap-1">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-[#73786F] transition hover:bg-[#E5EEE9] hover:text-[#123D32]"
              >
                <span>{section.title}</span>
                <ChevronRight size={14} className="shrink-0" />
              </a>
            ))}
          </nav>

          <div className="mt-7 rounded-2xl bg-[#E5EEE9] p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#123D32] text-[#C5A46D]">
              <LockKeyhole size={19} />
            </div>
            <p className="text-sm font-bold text-[#123D32]">Need help?</p>
            <p className="mt-2 text-xs leading-6 text-[#73786F]">
              Contact our support team for privacy-related questions.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#245C48]"
            >
              Contact Us
              <ChevronRight size={14} />
            </Link>
          </div>
        </aside>

        {/* POLICY BODY */}
        <div className="min-w-0">
          <div className="mb-10 rounded-[24px] border border-[#E9E2D5] bg-white p-6 sm:p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
              <Database size={24} />
            </div>
            <h2 className="text-xl font-bold text-[#123D32]">Introduction</h2>
            <p className="mt-4 text-sm leading-8 text-[#73786F]">
              Welcome to ApartmentHub. We value your privacy and are committed
              to handling personal information responsibly. This Privacy Policy
              applies to residents, apartment administrators, owners, tenants,
              service providers and visitors who interact with our platform.
            </p>
            <p className="mt-4 text-sm leading-8 text-[#73786F]">
              By using ApartmentHub, you acknowledge that you have read this
              policy. Where consent is required under applicable law, we will
              seek it through appropriate means.
            </p>
          </div>

          <div className="space-y-6">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-[24px] border border-[#E9E2D5] bg-white p-6 sm:p-8"
              >
                <h2 className="border-b border-[#E9E2D5] pb-5 text-xl font-bold text-[#123D32] sm:text-2xl">
                  {section.title}
                </h2>

                <div className="mt-6 space-y-6">
                  {section.content.map((item) => (
                    <div key={item.heading}>
                      <h3 className="text-sm font-bold text-[#245C48]">
                        {item.heading}
                      </h3>
                      <p className="mt-2 text-sm leading-8 text-[#73786F]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* CONTACT */}
          <div className="mt-6 rounded-[24px] bg-[#123D32] p-7 text-white sm:p-9">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <UserCheck size={24} />
            </div>
            <h2 className="text-2xl font-bold">10. Contact Us About Privacy</h2>
            <p className="mt-4 text-sm leading-7 text-white/60">
              If you have questions, concerns or requests regarding this Privacy
              Policy or the handling of your personal information, please
              contact us.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <a
                href="mailto:support@apartmenthub.com"
                className="flex items-center gap-3 text-sm font-medium text-[#C5A46D] hover:underline"
              >
                <Mail size={18} />
                support@apartmenthub.com
              </a>
              <a
                href="tel:+918919273834"
                className="flex items-center gap-3 text-sm font-medium text-[#C5A46D] hover:underline"
              >
                <Phone size={18} />
                +91 89192 73834
              </a>
            </div>
          </div>

          <p className="mt-8 text-xs leading-6 text-[#92958D]">
            This is a general draft for ApartmentHub and should be reviewed by a
            qualified legal professional before publication. Update it to
            reflect your actual data collection, hosting, analytics, payment
            providers, retention practices and applicable legal obligations.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0D2F27] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-7 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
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

            <div className="flex flex-wrap gap-5 text-sm text-white/55">
              <Link href="/about" className="hover:text-white">
                About
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
              <Link href="/privacy-policy" className="text-[#C5A46D]">
                Privacy Policy
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-7 text-xs text-white/40 sm:flex-row">
            <p>
              © {new Date().getFullYear()} ApartmentHub. All rights reserved.
            </p>
            <p>Better Community Living.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
