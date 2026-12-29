"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Wrench,
  CreditCard,
  Bell,
  MessageSquare,
  BriefcaseBusiness,
  UserRound,
  Menu,
  X,
  MapPin,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  Wallet,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Receipt,
  Users,
  Droplets,
  Zap,
  ShieldCheck,
  Home,
  Plus,
  Eye,
} from "lucide-react";

const payments = [
  {
    id: "PAY-2026-124",
    title: "December Maintenance",
    date: "2026-12-05",
    amount: 2500,
    status: "Paid",
  },
  {
    id: "PAY-2026-098",
    title: "November Maintenance",
    date: "2026-11-05",
    amount: 2500,
    status: "Paid",
  },
  {
    id: "PAY-2026-076",
    title: "October Maintenance",
    date: "2026-10-05",
    amount: 2500,
    status: "Paid",
  },
];

const notices = [
  {
    id: 1,
    title: "Water Tank Cleaning",
    description: "Water supply may be interrupted during scheduled cleaning.",
    date: "29 Dec 2026",
    category: "Maintenance",
    color: "bg-sky-50 text-sky-700",
  },
  {
    id: 2,
    title: "Community Meeting",
    description:
      "All residents are invited to attend the monthly committee meeting.",
    date: "27 Dec 2026",
    category: "Community",
    color: "bg-amber-50 text-amber-700",
  },
  {
    id: 3,
    title: "Parking Reminder",
    description: "Please park vehicles only in your allocated parking slots.",
    date: "24 Dec 2026",
    category: "Important",
    color: "bg-rose-50 text-rose-700",
  },
];

const activities = [
  {
    id: 1,
    title: "Plumbing complaint updated",
    description: "Bathroom leakage complaint is in progress.",
    date: "Today",
    icon: Wrench,
    color: "bg-amber-50 text-amber-700",
  },
  {
    id: 2,
    title: "Maintenance payment received",
    description: "December maintenance payment of ₹2,500.",
    date: "05 Dec 2026",
    icon: CreditCard,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    id: 3,
    title: "Laundry service requested",
    description: "Your service request has been completed.",
    date: "24 Dec 2026",
    icon: BriefcaseBusiness,
    color: "bg-sky-50 text-sky-700",
  },
];

function ResidentSidebar({ mobileOpen, setMobileOpen }) {
  const menuItems = [
    { label: "Dashboard", href: "/resident/dashboard", icon: LayoutDashboard },
    { label: "My Apartment", href: "/resident/apartment", icon: Building2 },
    { label: "Maintenance", href: "/resident/maintenance", icon: Wrench },
    { label: "Payment History", href: "/resident/payments", icon: CreditCard },
    { label: "Notices", href: "/resident/notices", icon: Bell },
    { label: "Complaints", href: "/resident/complaints", icon: MessageSquare },
    {
      label: "Service Requests",
      href: "/resident/services",
      icon: BriefcaseBusiness,
    },
    { label: "My Profile", href: "/resident/profile", icon: UserRound },
  ];

  return (
    <>
      {mobileOpen && (
        <button
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[303px] flex-col bg-[#123D32] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[132px] items-center justify-between border-b border-white/10 px-7">
          <a href="/resident/dashboard" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={25} />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">ApartmentHub</h2>
              <p className="mt-1 text-xs text-white/55">Resident Portal</p>
            </div>
          </a>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-white/10 px-6 py-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
            Your Community
          </p>
          <h3 className="text-sm font-semibold">Green Valley Residency</h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-white/55">
            <MapPin size={13} />
            Nellore, Andhra Pradesh
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
            Resident Menu
          </p>

          <div className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = item.href === "/resident/dashboard";

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium transition ${
                    active
                      ? "bg-[#C5A46D] text-[#123D32] shadow-lg shadow-black/10"
                      : "text-white/65 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                  {active && <ChevronRight className="ml-auto" size={16} />}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-white/10 p-5">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.07] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A46D] text-sm font-bold text-[#123D32]">
              RK
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Rahul Kumar</p>
              <p className="mt-0.5 text-xs text-white/50">Resident</p>
            </div>
            <ChevronDown size={16} className="text-white/50" />
          </div>
        </div>
      </aside>
    </>
  );
}

function ResidentHeader({ setMobileOpen }) {
  return (
    <header className="sticky top-0 z-30 flex h-[94px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-5 backdrop-blur md:px-8 lg:px-10">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-xl border border-[#E9E2D5] bg-white p-2.5 text-[#123D32] lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div>
          <p className="text-xs font-medium text-[#73786F]">
            Resident Portal / Overview
          </p>
          <h1 className="mt-1 text-xl font-bold text-[#252C28] md:text-2xl">
            Dashboard
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="/resident/notices"
          className="relative rounded-xl border border-[#E9E2D5] bg-white p-3 text-[#123D32]"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
        </a>

        <div className="hidden items-center gap-3 border-l border-[#E9E2D5] pl-4 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE9] text-sm font-bold text-[#123D32]">
            RK
          </div>
          <div>
            <p className="text-sm font-semibold text-[#252C28]">Rahul Kumar</p>
            <p className="text-xs text-[#73786F]">Flat A-2-005</p>
          </div>
        </div>
      </div>
    </header>
  );
}

function StatCard({ title, value, description, icon: Icon, iconColor, href }) {
  return (
    <a
      href={href}
      className="group rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#73786F]">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-[#252C28]">{value}</h3>
          <p className="mt-2 text-xs text-[#73786F]">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${iconColor}`}>
          <Icon size={21} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#245C48]">
        View details
        <ArrowUpRight
          size={14}
          className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </a>
  );
}

function SectionHeading({ title, subtitle, href, linkText = "View all" }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-[#252C28]">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-[#73786F]">{subtitle}</p>}
      </div>
      {href && (
        <a
          href={href}
          className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#245C48] hover:underline"
        >
          {linkText}
          <ChevronRight size={15} />
        </a>
      )}
    </div>
  );
}

export default function ResidentDashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBF8F1]">
      <ResidentSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="min-h-screen lg:ml-[303px]">
        <ResidentHeader setMobileOpen={setMobileOpen} />

        <main className="mx-auto max-w-[1500px] space-y-8 p-5 md:p-8 lg:p-10">
          {/* Welcome section */}
          <section className="relative overflow-hidden rounded-3xl bg-[#123D32] p-7 text-white md:p-9">
            <div className="relative z-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#C5A46D]">
                Monday, 29 December 2026
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Welcome back, Rahul!
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                Manage your apartment, pay maintenance, follow community updates
                and access local services from one place.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/resident/maintenance"
                  className="rounded-xl bg-[#C5A46D] px-5 py-3 text-sm font-bold text-[#123D32] transition hover:bg-[#d6b987]"
                >
                  Pay Maintenance
                </a>
                <a
                  href="/resident/complaints"
                  className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Submit Complaint
                </a>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-12 -top-20 hidden h-80 w-80 rounded-full border-[40px] border-white/[0.05] md:block" />
            <div className="pointer-events-none absolute -bottom-32 right-20 hidden h-72 w-72 rounded-full bg-[#C5A46D]/10 md:block" />
            <div className="pointer-events-none absolute right-20 top-12 hidden text-[#C5A46D]/25 md:block">
              <Building2 size={130} strokeWidth={1} />
            </div>
          </section>

          {/* Apartment details */}
          <section className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 lg:col-span-2">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
                    <Home size={26} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#252C28]">
                      Green Valley Residency
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#73786F]">
                      <MapPin size={13} />
                      Nellore, Andhra Pradesh
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={13} className="mr-1 inline" />
                  Active Resident
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E9E2D5] pt-5 sm:grid-cols-4">
                {[
                  ["Block", "A"],
                  ["Floor", "Second"],
                  ["Flat Number", "A-2-005"],
                  ["Type", "3 BHK"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-[#73786F]">{label}</p>
                    <p className="mt-2 text-sm font-bold text-[#252C28]">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#73786F]">
                  Maintenance Due
                </p>
                <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700">
                  <Wallet size={20} />
                </div>
              </div>
              <h3 className="mt-5 text-3xl font-bold text-[#252C28]">₹2,500</h3>
              <p className="mt-2 text-xs text-[#73786F]">
                January 2027 maintenance
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-amber-700">
                <AlertCircle size={15} />
                Payment pending
              </div>
              <a
                href="/resident/maintenance"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#123D32] py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
              >
                Pay Now
                <ArrowUpRight size={15} />
              </a>
            </div>
          </section>

          {/* Stats */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Maintenance Paid"
              value="₹7,500"
              description="Last 3 months"
              icon={CreditCard}
              iconColor="bg-emerald-50 text-emerald-700"
              href="/resident/payments"
            />
            <StatCard
              title="Open Complaints"
              value="02"
              description="1 currently in progress"
              icon={MessageSquare}
              iconColor="bg-amber-50 text-amber-700"
              href="/resident/complaints"
            />
            <StatCard
              title="Service Requests"
              value="02"
              description="1 pending request"
              icon={BriefcaseBusiness}
              iconColor="bg-sky-50 text-sky-700"
              href="/resident/services"
            />
            <StatCard
              title="Community Notices"
              value="03"
              description="Latest announcements"
              icon={Bell}
              iconColor="bg-orange-50 text-orange-700"
              href="/resident/notices"
            />
          </section>

          {/* Payments and activities */}
          <section className="grid gap-6 xl:grid-cols-5">
            <div className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white xl:col-span-3">
              <div className="p-5 md:p-6">
                <SectionHeading
                  title="Recent Payments"
                  subtitle="Your latest maintenance transactions"
                  href="/resident/payments"
                />

                <div className="space-y-4">
                  {payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex flex-col justify-between gap-3 border-b border-[#E9E2D5] pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                          <Receipt size={19} />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#252C28]">
                            {payment.title}
                          </h4>
                          <p className="mt-1 text-xs text-[#73786F]">
                            {payment.id} ·{" "}
                            {new Date(
                              payment.date + "T00:00:00",
                            ).toLocaleDateString("en-IN")}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <p className="text-sm font-bold text-[#252C28]">
                          ₹{payment.amount.toLocaleString("en-IN")}
                        </p>
                        <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 size={12} className="mr-1 inline" />
                          {payment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 md:p-6 xl:col-span-2">
              <SectionHeading
                title="Recent Activity"
                subtitle="Latest updates from your account"
              />

              <div className="space-y-5">
                {activities.map((activity, index) => {
                  const Icon = activity.icon;

                  return (
                    <div key={activity.id} className="flex gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.color}`}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-[#252C28]">
                          {activity.title}
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-[#73786F]">
                          {activity.description}
                        </p>
                        <p className="mt-2 text-[11px] text-[#987C4D]">
                          {activity.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Notices */}
          <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 md:p-6">
            <SectionHeading
              title="Latest Community Notices"
              subtitle="Stay informed about your apartment community"
              href="/resident/notices"
            />

            <div className="grid gap-4 lg:grid-cols-3">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  className="rounded-xl border border-[#E9E2D5] p-4 transition hover:border-[#C5A46D]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${notice.color}`}
                    >
                      {notice.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-[#73786F]">
                      <CalendarDays size={12} />
                      {notice.date}
                    </span>
                  </div>
                  <h3 className="mt-4 font-bold text-[#252C28]">
                    {notice.title}
                  </h3>
                  <p className="mt-2 text-sm leading-5 text-[#73786F]">
                    {notice.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Quick actions */}
          <section>
            <SectionHeading
              title="Quick Actions"
              subtitle="Frequently used resident services"
            />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Pay Maintenance",
                  description: "View dues and payment history",
                  icon: Wallet,
                  href: "/resident/maintenance",
                },
                {
                  title: "Raise Complaint",
                  description: "Report an apartment issue",
                  icon: MessageSquare,
                  href: "/resident/complaints",
                },
                {
                  title: "Find Local Services",
                  description: "Discover nearby professionals",
                  icon: BriefcaseBusiness,
                  href: "/resident/services",
                },
                {
                  title: "View My Apartment",
                  description: "Check flat and family details",
                  icon: Building2,
                  href: "/resident/apartment",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    className="group flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                      <Icon size={21} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-[#252C28]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#73786F]">
                        {item.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#987C4D] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>
                );
              })}
            </div>
          </section>

          <div className="rounded-xl border border-[#E9E2D5] bg-[#E5EEE9]/60 px-5 py-4 text-xs leading-5 text-[#73786F]">
            <strong className="text-[#245C48]">Demo notice:</strong> Dashboard
            values, payment records, notices and activities are sample data.
            They are not connected to the Laravel backend yet.
          </div>
        </main>
      </div>
    </div>
  );
}
