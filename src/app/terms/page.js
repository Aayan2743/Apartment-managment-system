"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Menu,
  X,
  ChevronRight,
  ArrowUpRight,
  ShieldCheck,
  UserCheck,
  CreditCard,
  FileText,
  Users,
  BriefcaseBusiness,
  AlertCircle,
  Scale,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    icon: FileText,
    content: [
      {
        heading: "Agreement to these terms",
        text: "These Terms & Conditions govern your access to and use of the ApartmentHub website, platform, and related services. By accessing the platform, creating an account, or using any service, you acknowledge that you have read and understood these terms.",
      },
      {
        heading: "Changes to the terms",
        text: "ApartmentHub may update these terms when required. Updated terms will be published on this page with a revised effective date. Continued use of the platform after changes are published may indicate acceptance of the updated terms, subject to applicable law.",
      },
    ],
  },
  {
    id: "accounts",
    title: "2. Account Registration",
    icon: UserCheck,
    content: [
      {
        heading: "Accurate information",
        text: "You agree to provide accurate, complete, and current information when registering an account. You are responsible for keeping your contact details and other account information updated.",
      },
      {
        heading: "Account security",
        text: "You are responsible for maintaining the confidentiality of your login credentials and for activity carried out through your account. Please notify us promptly if you suspect unauthorized access.",
      },
      {
        heading: "Account eligibility",
        text: "You must have the legal capacity to enter into an agreement under applicable law. Where an account is created on behalf of an apartment association, business, or other organization, you confirm that you are authorized to act for that organization.",
      },
    ],
  },
  {
    id: "roles",
    title: "3. User Roles and Responsibilities",
    icon: Users,
    content: [
      {
        heading: "Apartment administrators",
        text: "Apartment administrators are responsible for managing apartment information, blocks, floors, flats, resident records, notices, maintenance information, and other administrative activities within their authorized access.",
      },
      {
        heading: "Residents, owners and tenants",
        text: "Residents should provide correct information, use the platform responsibly, follow applicable apartment community rules, and raise maintenance or service requests through the available platform features.",
      },
      {
        heading: "Service providers",
        text: "Service providers must provide accurate business details, offer services lawfully, maintain appropriate professional standards, and communicate honestly about service availability, pricing, and delivery.",
      },
      {
        heading: "Platform administrators",
        text: "ApartmentHub platform administrators may review registrations, manage platform listings, administer subscriptions, and take reasonable steps to maintain platform integrity.",
      },
    ],
  },
  {
    id: "listings",
    title: "4. Apartment Listings and Approval",
    icon: Building2,
    content: [
      {
        heading: "Apartment registration",
        text: "Apartment representatives may submit apartment details for listing on ApartmentHub. A registration submission does not automatically guarantee approval or access to all management features.",
      },
      {
        heading: "Approval process",
        text: "Apartment listings may be reviewed by the platform administration before approval. ApartmentHub may request clarification or decline a listing where information is incomplete, inaccurate, or otherwise unsuitable.",
      },
      {
        heading: "Listing accuracy",
        text: "The person submitting a listing is responsible for ensuring that they are authorized to submit the information and that property descriptions, images, location details, and contact information are accurate.",
      },
      {
        heading: "Property transactions",
        text: "ApartmentHub may display property information for discovery purposes. Unless a specific transaction service is expressly provided, ApartmentHub is not a party to any sale, lease, rental, or property agreement between users.",
      },
    ],
  },
  {
    id: "providers",
    title: "5. Service Providers and Service Requests",
    icon: BriefcaseBusiness,
    content: [
      {
        heading: "Provider information",
        text: "Service providers are responsible for the accuracy of their business profiles, qualifications, service descriptions, availability, and contact details.",
      },
      {
        heading: "Independent service providers",
        text: "Service providers listed on the platform may operate independently. Their listing does not automatically mean that ApartmentHub employs, represents, certifies, or guarantees their services.",
      },
      {
        heading: "Service arrangements",
        text: "Users should independently confirm service scope, pricing, timelines, warranties, and other arrangements before engaging a provider. Any agreement for services is generally between the user and the provider.",
      },
      {
        heading: "Complaints",
        text: "Users may report concerns through available platform channels. ApartmentHub may review reports and take appropriate platform-level action, but cannot guarantee a particular outcome in disputes between users and providers.",
      },
    ],
  },
  {
    id: "pricing",
    title: "6. Pricing and Subscriptions",
    icon: CreditCard,
    content: [
      {
        heading: "Published prices",
        text: "Platform registration charges and subscription prices will be displayed on the relevant pricing or purchase page. The amount, billing period, applicable taxes, and included features should be reviewed before purchase.",
      },
      {
        heading: "Current indicative plans",
        text: "The platform currently presents an apartment registration charge of ₹99 as a one-time listing fee, an apartment management plan of ₹499 per month, and a service provider plan of ₹99 per month. The applicable price and plan details at checkout will govern the relevant purchase.",
      },
      {
        heading: "Subscription renewal",
        text: "Where recurring subscriptions are offered, the billing frequency, renewal terms, and cancellation process will be communicated through the relevant subscription flow. Users should review those details before subscribing.",
      },
      {
        heading: "Taxes and price changes",
        text: "Applicable taxes or additional charges will be communicated where required. ApartmentHub may revise prices or plan features prospectively, subject to applicable law and any commitments already made for an active billing period.",
      },
      {
        heading: "Refunds and cancellations",
        text: "Refunds, cancellations, and adjustments will be handled according to the policy disclosed at the time of purchase and applicable law. Please contact support if you have a billing concern.",
      },
    ],
  },
  {
    id: "payments",
    title: "7. Payments and Transactions",
    icon: CreditCard,
    content: [
      {
        heading: "Payment information",
        text: "Payments may be handled through payment services made available on the platform. Payment processing may be subject to the payment provider's own terms, conditions, and privacy practices.",
      },
      {
        heading: "Transaction confirmation",
        text: "A payment should be treated as completed only when confirmation is provided by the applicable payment system or platform. Users should retain transaction references and receipts for their records.",
      },
      {
        heading: "Payment disputes",
        text: "If you identify an incorrect charge, duplicate transaction, or other payment issue, contact ApartmentHub with the relevant transaction details so that the matter can be reviewed.",
      },
    ],
  },
  {
    id: "conduct",
    title: "8. Acceptable Use",
    icon: ShieldCheck,
    content: [
      {
        heading: "Prohibited activities",
        text: "You must not use ApartmentHub to commit unlawful acts, impersonate another person, misrepresent property or business information, harass other users, distribute harmful software, or interfere with platform security.",
      },
      {
        heading: "Respectful communication",
        text: "Users must communicate respectfully and must not upload content that is threatening, defamatory, discriminatory, fraudulent, or otherwise unlawful.",
      },
      {
        heading: "Platform integrity",
        text: "You must not attempt unauthorized access to accounts, systems, APIs, or data. You must not disrupt the availability or proper operation of the platform.",
      },
    ],
  },
  {
    id: "content",
    title: "9. User Content and Information",
    icon: FileText,
    content: [
      {
        heading: "Responsibility for submitted content",
        text: "You remain responsible for information, images, documents, notices, reviews, and other content that you submit or publish through the platform.",
      },
      {
        heading: "Permission to display content",
        text: "By submitting content for use on ApartmentHub, you grant the platform permission to host, process, display, and use that content as reasonably necessary to provide the requested platform services, subject to applicable law and our Privacy Policy.",
      },
      {
        heading: "Third-party information",
        text: "You should only upload or share another person's personal information where you have the necessary authority or lawful basis to do so.",
      },
      {
        heading: "Privacy",
        text: "Personal information is handled in accordance with the ApartmentHub Privacy Policy and applicable data protection requirements.",
      },
    ],
  },
  {
    id: "availability",
    title: "10. Platform Availability and Changes",
    icon: AlertCircle,
    content: [
      {
        heading: "Service availability",
        text: "ApartmentHub aims to provide a reliable platform, but uninterrupted availability cannot be guaranteed. Access may occasionally be affected by maintenance, technical issues, connectivity problems, or circumstances beyond our reasonable control.",
      },
      {
        heading: "Feature changes",
        text: "Features, layouts, integrations, and platform services may be modified, improved, suspended, or discontinued as the platform develops, subject to applicable law and relevant contractual commitments.",
      },
      {
        heading: "Third-party services",
        text: "The platform may contain links to or integrations with third-party services. ApartmentHub is not responsible for the independent content, policies, or availability of those services.",
      },
    ],
  },
  {
    id: "suspension",
    title: "11. Suspension and Termination",
    icon: AlertCircle,
    content: [
      {
        heading: "User-requested closure",
        text: "You may contact ApartmentHub to request account closure or assistance with access termination. Certain records may need to be retained where required by law or for legitimate operational purposes.",
      },
      {
        heading: "Restriction of access",
        text: "ApartmentHub may investigate suspected misuse and may restrict or suspend access where reasonably necessary to protect users, the platform, or comply with legal requirements.",
      },
      {
        heading: "Effect of termination",
        text: "Following termination, access to certain platform features may no longer be available. Outstanding payment obligations and provisions that by their nature should continue may remain applicable, subject to law.",
      },
    ],
  },
  {
    id: "liability",
    title: "12. Disclaimers and Limitation of Liability",
    icon: Scale,
    content: [
      {
        heading: "Platform information",
        text: "ApartmentHub provides tools for apartment administration, resident communication, property discovery, and service-provider discovery. Users should independently verify important information before relying on it.",
      },
      {
        heading: "Third-party conduct",
        text: "ApartmentHub does not automatically guarantee the conduct, quality, availability, qualifications, or performance of independent users, property owners, tenants, or service providers.",
      },
      {
        heading: "Liability",
        text: "To the extent permitted by applicable law, ApartmentHub will not be responsible for indirect or consequential losses arising from platform use, third-party conduct, or temporary service interruption. Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited.",
      },
    ],
  },
  {
    id: "indemnity",
    title: "13. Indemnity",
    icon: ShieldCheck,
    content: [
      {
        heading: "User responsibility",
        text: "To the extent permitted by applicable law, you may be responsible for losses, claims, or expenses arising from your unlawful use of the platform, violation of these terms, infringement of another person's rights, or content you submit.",
      },
    ],
  },
  {
    id: "law",
    title: "14. Governing Law and Disputes",
    icon: Scale,
    content: [
      {
        heading: "Applicable law",
        text: "These terms are intended to be governed by the laws of India, subject to applicable mandatory legal requirements and review of the final agreement.",
      },
      {
        heading: "Dispute resolution",
        text: "If you have a concern, please contact ApartmentHub first so that we can attempt to resolve it. Any formal dispute will be handled through the appropriate process and jurisdiction determined in accordance with applicable law.",
      },
    ],
  },
  {
    id: "contact",
    title: "15. Contact Us",
    icon: Mail,
    content: [
      {
        heading: "Questions about these terms",
        text: "If you have questions about these Terms & Conditions, pricing, account access, or platform services, contact the ApartmentHub support team.",
      },
    ],
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["Apartments", "/apartments"],
    ["Services", "/services"],
    ["Pricing", "/pricing"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#E9E2D5] bg-[#FBF8F1]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#123D32] text-[#C5A46D]">
            <Building2 size={23} />
          </div>
          <div>
            <p className="text-xl font-bold tracking-tight text-[#123D32]">
              Apartment<span className="text-[#C5A46D]">Hub</span>
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[2.5px] text-[#73786F]">
              Better Community Living
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition ${
                href === "/terms"
                  ? "text-[#123D32]"
                  : "text-[#73786F] hover:text-[#123D32]"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/register"
          className="hidden items-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48] sm:flex"
        >
          List Your Apartment <ArrowUpRight size={16} />
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-[#E9E2D5] p-2.5 text-[#123D32] lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E9E2D5] bg-[#FBF8F1] px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#252C28] hover:bg-[#E5EEE9]"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-[#123D32] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              List Your Apartment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#123D32] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={23} />
            </div>
            <span className="text-2xl font-bold">
              Apartment<span className="text-[#C5A46D]">Hub</span>
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
            A smarter way to manage apartment communities, connect residents,
            and discover trusted local services.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-[#C5A46D]">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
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
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-[#C5A46D]">Legal & Support</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
            <Link href="/terms" className="text-white">
              Terms & Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <a
              href="mailto:support@apartmenthub.com"
              className="hover:text-white"
            >
              support@apartmenthub.com
            </a>
            <a href="tel:+918919273834" className="hover:text-white">
              +91 89192 73834
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 text-xs text-white/50 sm:flex-row lg:px-8">
          <p>© 2026 ApartmentHub. All rights reserved.</p>
          <p>Designed for better community living.</p>
        </div>
      </div>
    </footer>
  );
}

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState("acceptance");

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123D32]">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-5 -top-16 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#C5A46D]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#D9BD8C]">
              <Scale size={15} /> Legal Information
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Terms & <span className="text-[#C5A46D]">Conditions</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              Please read these terms carefully before using ApartmentHub. They
              explain the responsibilities and conditions that apply when you
              use our platform and services.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <Clock size={16} className="text-[#C5A46D]" />
                Effective date: 29 December 2026
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-[#C5A46D] sm:block" />
              <span>15 sections</span>
            </div>
          </div>
        </div>
      </section>

      {/* Notice */}
      <section className="mx-auto max-w-7xl px-5 pt-10 lg:px-8">
        <div className="flex gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#123D32]">
            <AlertCircle size={22} />
          </div>
          <div>
            <h2 className="font-semibold text-[#123D32]">
              Important information
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#73786F]">
              This page is a general draft for ApartmentHub. It is not a
              substitute for legal advice. Before publishing, have a qualified
              legal professional review it and adapt it to your actual business
              operations, payment arrangements, subscription rules, and
              applicable Indian laws.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[290px_minmax(0,1fr)] lg:px-8 lg:py-16">
        <aside className="h-fit lg:sticky lg:top-28">
          <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[1.8px] text-[#73786F]">
              On this page
            </h2>
            <nav className="max-h-[65vh] space-y-1 overflow-y-auto pr-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-medium transition ${
                      active
                        ? "bg-[#E5EEE9] text-[#123D32]"
                        : "text-[#73786F] hover:bg-[#FBF8F1] hover:text-[#123D32]"
                    }`}
                  >
                    <Icon size={16} className="shrink-0" />
                    <span className="flex-1">{section.title}</span>
                    {active && <ChevronRight size={14} />}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-5 rounded-2xl bg-[#123D32] p-5 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D]/20 text-[#C5A46D]">
              <Mail size={19} />
            </div>
            <h3 className="mt-4 font-semibold">Need clarification?</h3>
            <p className="mt-2 text-xs leading-6 text-white/65">
              Contact our support team if you have questions about these terms.
            </p>
            <a
              href="mailto:support@apartmenthub.com"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#D9BD8C]"
            >
              Contact Support <ArrowUpRight size={14} />
            </a>
          </div>
        </aside>

        <div className="min-w-0 space-y-6">
          {sections.map((section, index) => {
            const Icon = section.icon;

            return (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-2xl border border-[#E9E2D5] bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#123D32]">
                    <Icon size={21} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#C5A46D]">
                      Section {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-[#123D32] sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-7 space-y-6">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <h3 className="text-sm font-semibold text-[#252C28]">
                        {item.heading}
                      </h3>
                      <p className="mt-2 text-sm leading-8 text-[#73786F]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {section.id === "contact" && (
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    <a
                      href="mailto:support@apartmenthub.com"
                      className="flex items-center gap-3 rounded-xl bg-[#FBF8F1] p-4 transition hover:bg-[#E5EEE9]"
                    >
                      <Mail size={19} className="text-[#C5A46D]" />
                      <div className="min-w-0">
                        <p className="text-xs text-[#73786F]">Email</p>
                        <p className="break-all text-sm font-semibold text-[#123D32]">
                          support@apartmenthub.com
                        </p>
                      </div>
                    </a>
                    <a
                      href="tel:+918919273834"
                      className="flex items-center gap-3 rounded-xl bg-[#FBF8F1] p-4 transition hover:bg-[#E5EEE9]"
                    >
                      <Phone size={19} className="text-[#C5A46D]" />
                      <div>
                        <p className="text-xs text-[#73786F]">Phone</p>
                        <p className="text-sm font-semibold text-[#123D32]">
                          +91 89192 73834
                        </p>
                      </div>
                    </a>
                  </div>
                )}
              </article>
            );
          })}

          <div className="rounded-2xl border border-[#C5A46D]/30 bg-[#E5EEE9]/60 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <CheckCircle2
                size={22}
                className="mt-0.5 shrink-0 text-[#245C48]"
              />
              <div>
                <h3 className="font-semibold text-[#123D32]">
                  Thank you for using ApartmentHub
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#73786F]">
                  By using ApartmentHub, you help us build a more connected,
                  organized, and convenient apartment community experience.
                  Please review these terms periodically for updates.
                </p>
                <Link
                  href="/privacy-policy"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#123D32] hover:text-[#C5A46D]"
                >
                  Read our Privacy Policy <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#123D32] p-8 sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[2px] text-[#C5A46D]">
              ApartmentHub Support
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Have questions about our terms?
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Our team is here to help clarify platform policies and services.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C5A46D] px-6 py-3.5 text-sm font-bold text-[#123D32] transition hover:bg-[#D9BD8C]"
          >
            Contact Us <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
