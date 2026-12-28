"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  LayoutDashboard,
  Layers3,
  Grid3X3,
  Users,
  UserRound,
  Wallet,
  Bell,
  Settings,
  Menu,
  X,
  ChevronRight,
  ArrowUpRight,
  Plus,
  Home,
  CheckCircle2,
  Clock3,
  TrendingUp,
  CalendarDays,
  Search,
  LogOut,
  ClipboardList,
  ShieldCheck,
  Activity,
  CircleDollarSign,
} from "lucide-react";

const menuItems = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        href: "/apartment-admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "APARTMENT MANAGEMENT",
    items: [
      {
        label: "Configuration",
        href: "/apartment-admin/configuration",
        icon: Settings,
      },
      {
        label: "Blocks",
        href: "/apartment-admin/blocks",
        icon: Building2,
      },
      {
        label: "Floors",
        href: "/apartment-admin/floors",
        icon: Layers3,
      },
      {
        label: "Flats",
        href: "/apartment-admin/flats",
        icon: Grid3X3,
      },
    ],
  },
  {
    title: "PEOPLE MANAGEMENT",
    items: [
      {
        label: "Owners",
        href: "/apartment-admin/owners",
        icon: Users,
      },
      {
        label: "Tenants",
        href: "/apartment-admin/tenants",
        icon: UserRound,
      },
    ],
  },
  {
    title: "FINANCE & ACTIVITIES",
    items: [
      {
        label: "Maintenance",
        href: "/apartment-admin/maintenance",
        icon: Wallet,
      },
      {
        label: "Expenses",
        href: "/apartment-admin/expenses",
        icon: CircleDollarSign,
      },
      {
        label: "Notices",
        href: "/apartment-admin/notices",
        icon: Bell,
      },
    ],
  },
];

const stats = [
  {
    title: "Total Blocks",
    value: "04",
    description: "Apartment blocks",
    icon: Building2,
    color: "bg-[#E5EEE9]",
    iconColor: "text-[#245C48]",
    href: "/apartment-admin/blocks",
  },
  {
    title: "Total Floors",
    value: "24",
    description: "Across all blocks",
    icon: Layers3,
    color: "bg-[#F3EBDD]",
    iconColor: "text-[#A17B3D]",
    href: "/apartment-admin/floors",
  },
  {
    title: "Total Flats",
    value: "192",
    description: "Configured apartments",
    icon: Grid3X3,
    color: "bg-[#EAECE5]",
    iconColor: "text-[#526B4D]",
    href: "/apartment-admin/flats",
  },
  {
    title: "Total Owners",
    value: "156",
    description: "Registered owners",
    icon: Users,
    color: "bg-[#F2E8DF]",
    iconColor: "text-[#A16D49]",
    href: "/apartment-admin/owners",
  },
];

const activities = [
  {
    title: "New owner registered",
    description: "A new owner record was added to Block A.",
    time: "Today, 10:30 AM",
    icon: Users,
  },
  {
    title: "Maintenance payment received",
    description: "Monthly maintenance payment recorded.",
    time: "Today, 09:15 AM",
    icon: Wallet,
  },
  {
    title: "Flat details updated",
    description: "Flat A-2-104 information was updated.",
    time: "Yesterday, 04:20 PM",
    icon: Home,
  },
  {
    title: "New tenant added",
    description: "Tenant details were added to Block B.",
    time: "Yesterday, 11:45 AM",
    icon: UserRound,
  },
];

const quickActions = [
  {
    title: "Configure Apartment",
    description: "Set up blocks, floors and flats.",
    icon: Settings,
    href: "/apartment-admin/configuration",
    featured: true,
  },
  {
    title: "Add Owner",
    description: "Register a new flat owner.",
    icon: Users,
    href: "/apartment-admin/owners",
  },
  {
    title: "Add Tenant",
    description: "Add tenant information.",
    icon: UserRound,
    href: "/apartment-admin/tenants",
  },
  {
    title: "Manage Flats",
    description: "View and update flat details.",
    icon: Grid3X3,
    href: "/apartment-admin/flats",
  },
];

export default function ApartmentAdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#123D32] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={25} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide">ApartmentHub</h1>
              <p className="text-[10px] uppercase tracking-[2px] text-white/50">
                Management Portal
              </p>
            </div>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Apartment info */}
        <div className="mx-4 mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Home size={20} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                Green Valley Residency
              </p>
              <p className="mt-1 text-xs text-white/50">
                Nellore, Andhra Pradesh
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs text-white/60">Account Status</span>

            <span className="flex items-center gap-1.5 rounded-full bg-[#245C48] px-2.5 py-1 text-[10px] font-semibold text-[#D9F2DF]">
              <CheckCircle2 size={12} />
              Approved
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-7 flex-1 space-y-7 overflow-y-auto px-4 pb-6">
          {menuItems.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.8px] text-white/35">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = item.href === "/apartment-admin/dashboard";

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm transition ${
                        active
                          ? "bg-[#C5A46D] font-semibold text-[#123D32]"
                          : "text-white/65 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={18} />
                        {item.label}
                      </span>

                      {active && <ChevronRight size={16} />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar bottom */}
        <div className="border-t border-white/10 p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            Back to Website
          </Link>

          <p className="mt-3 text-center text-[10px] text-white/30">
            ApartmentHub © 2026
          </p>
        </div>
      </aside>

      {/* Main content */}
      <div className="min-h-screen lg:pl-[270px]">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#E9E2D5] p-2.5 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div>
              <h2 className="text-lg font-bold sm:text-xl">Dashboard</h2>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Manage your apartment community.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-2.5">
              <Bell size={19} className="text-[#526056]" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
            </button>

            <div className="hidden items-center gap-3 border-l border-[#E9E2D5] pl-4 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#245C48] text-sm font-bold text-white">
                GA
              </div>

              <div>
                <p className="text-sm font-semibold">Apartment Admin</p>
                <p className="text-xs text-[#73786F]">Administrator</p>
              </div>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#245C48] text-xs font-bold text-white sm:hidden">
              GA
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-7 lg:p-9">
          {/* Welcome */}
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-[#A17B3D]">
                MONDAY, DECEMBER 28, 2026
              </p>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Welcome back, Admin!
              </h1>

              <p className="mt-2 text-sm text-[#73786F]">
                Here is what is happening in your apartment community.
              </p>
            </div>

            <Link
              href="/apartment-admin/configuration"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#123D32]/10 transition hover:bg-[#245C48]"
            >
              <Plus size={18} />
              Configure Apartment
            </Link>
          </section>

          {/* Demo notice */}
          <div className="flex items-start gap-3 rounded-xl border border-[#E7D9BB] bg-[#F5EFDF] p-4">
            <Activity size={19} className="mt-0.5 shrink-0 text-[#A17B3D]" />

            <div>
              <p className="text-sm font-semibold text-[#604C2D]">
                Dashboard preview
              </p>
              <p className="mt-1 text-xs leading-5 text-[#78684D]">
                The figures and activities below are sample demo data. Live
                apartment information will be connected through Laravel APIs.
              </p>
            </div>
          </div>

          {/* Stats */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Community Overview</h2>
                <p className="mt-1 text-xs text-[#73786F]">
                  Your apartment at a glance
                </p>
              </div>

              <span className="rounded-full bg-[#E5EEE9] px-3 py-1.5 text-[10px] font-semibold text-[#245C48]">
                DEMO DATA
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <Link
                    href={stat.href}
                    key={stat.title}
                    className="group rounded-2xl border border-[#E9E2D5] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#123D32]/5"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                      >
                        <Icon size={23} className={stat.iconColor} />
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="text-[#B9B7AD] transition group-hover:text-[#245C48]"
                      />
                    </div>

                    <p className="mt-5 text-sm text-[#73786F]">{stat.title}</p>

                    <h3 className="mt-1 text-3xl font-bold tracking-tight">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs text-[#A2A197]">
                      {stat.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Secondary stats */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex items-center justify-between rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div>
                <p className="text-xs text-[#73786F]">Occupied Flats</p>
                <h3 className="mt-2 text-2xl font-bold">142</h3>
                <p className="mt-1 text-xs text-[#245C48]">74% occupancy</p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                <Home size={23} />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div>
                <p className="text-xs text-[#73786F]">Total Tenants</p>
                <h3 className="mt-2 text-2xl font-bold">86</h3>
                <p className="mt-1 text-xs text-[#73786F]">Sample records</p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EBDD] text-[#A17B3D]">
                <UserRound size={23} />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div>
                <p className="text-xs text-[#73786F]">Pending Payments</p>
                <h3 className="mt-2 text-2xl font-bold">12</h3>
                <p className="mt-1 text-xs text-[#A16D49]">
                  Sample outstanding records
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2E8DF] text-[#A16D49]">
                <Clock3 size={23} />
              </div>
            </div>
          </section>

          {/* Quick actions */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-bold">Quick Actions</h2>
              <p className="mt-1 text-xs text-[#73786F]">
                Common apartment management activities
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    href={action.href}
                    key={action.title}
                    className={`group rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-lg ${
                      action.featured
                        ? "border-[#123D32] bg-[#123D32] text-white"
                        : "border-[#E9E2D5] bg-white text-[#252C28]"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        action.featured
                          ? "bg-[#C5A46D] text-[#123D32]"
                          : "bg-[#E5EEE9] text-[#245C48]"
                      }`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold">{action.title}</h3>
                      <ArrowUpRight
                        size={17}
                        className={
                          action.featured ? "text-white/60" : "text-[#A2A197]"
                        }
                      />
                    </div>

                    <p
                      className={`mt-2 text-xs leading-5 ${
                        action.featured ? "text-white/60" : "text-[#73786F]"
                      }`}
                    >
                      {action.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Bottom section */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Recent activities */}
            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-6 xl:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Recent Activities</h2>
                  <p className="mt-1 text-xs text-[#73786F]">
                    Latest community updates
                  </p>
                </div>

                <button className="text-xs font-semibold text-[#245C48]">
                  View All
                </button>
              </div>

              <div className="mt-6 divide-y divide-[#F0EDE5]">
                {activities.map((activity, index) => {
                  const Icon = activity.icon;

                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold">
                          {activity.title}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-[#73786F]">
                          {activity.description}
                        </p>

                        <p className="mt-2 text-[10px] text-[#A2A197]">
                          {activity.time}
                        </p>
                      </div>

                      <ChevronRight
                        size={17}
                        className="mt-2 shrink-0 text-[#B9B7AD]"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Apartment status */}
            <div className="rounded-2xl bg-[#245C48] p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <ShieldCheck size={23} className="text-[#E6D2AA]" />
                </div>

                <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-[#E6D2AA]">
                  APPROVED
                </span>
              </div>

              <h2 className="mt-6 text-xl font-bold">Apartment Profile</h2>

              <p className="mt-2 text-sm leading-6 text-white/60">
                Your apartment registration has been approved. Continue setting
                up your community.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/15 pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">Registration</span>
                  <span className="font-semibold">Completed</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">Account Status</span>
                  <span className="font-semibold">Active</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">Configuration</span>
                  <span className="font-semibold text-[#E6D2AA]">
                    Demo Pending
                  </span>
                </div>
              </div>

              <Link
                href="/apartment-admin/configuration"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C5A46D] px-4 py-3 text-sm font-bold text-[#123D32] transition hover:bg-[#D5B985]"
              >
                Start Configuration
                <ChevronRight size={17} />
              </Link>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-[#E9E2D5] pt-6 text-center text-xs text-[#A2A197]">
            © 2026 ApartmentHub. All rights reserved.
            <span className="mx-2">·</span>
            Built for smarter communities.
          </footer>
        </main>
      </div>
    </div>
  );
}
