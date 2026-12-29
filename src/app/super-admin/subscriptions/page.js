"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  Users,
  Wrench,
  CreditCard,
  Receipt,
  BarChart3,
  Settings,
  Bell,
  Menu,
  X,
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  CheckCircle2,
  XCircle,
  Power,
  CalendarDays,
  IndianRupee,
  Filter,
  ChevronDown,
  Clock,
  RefreshCw,
  TrendingUp,
  Wallet,
  ShieldCheck,
  AlertCircle,
  Trash2,
} from "lucide-react";

const initialSubscriptions = [
  {
    id: 1,
    customer: "Green Valley Residency",
    owner: "Rahul Kumar",
    type: "Apartment",
    plan: "Management",
    amount: 499,
    billing: "Monthly",
    start: "01 Dec 2026",
    expiry: "01 Jan 2027",
    status: "Active",
    payment: "Paid",
    reference: "APT-2026-001",
  },
  {
    id: 2,
    customer: "Royal Palm Apartments",
    owner: "Suresh Reddy",
    type: "Apartment",
    plan: "Management",
    amount: 499,
    billing: "Monthly",
    start: "05 Dec 2026",
    expiry: "05 Jan 2027",
    status: "Active",
    payment: "Paid",
    reference: "APT-2026-002",
  },
  {
    id: 3,
    customer: "Sunrise Heights",
    owner: "Praveen Kumar",
    type: "Apartment",
    plan: "Basic",
    amount: 499,
    billing: "Monthly",
    start: "10 Dec 2026",
    expiry: "10 Jan 2027",
    status: "Active",
    payment: "Paid",
    reference: "APT-2026-003",
  },
  {
    id: 4,
    customer: "City Centre Residency",
    owner: "Mohammed Ali",
    type: "Apartment",
    plan: "Management",
    amount: 499,
    billing: "Monthly",
    start: "01 Nov 2026",
    expiry: "01 Dec 2026",
    status: "Expired",
    payment: "Unpaid",
    reference: "APT-2026-004",
  },
  {
    id: 5,
    customer: "Lake View Homes",
    owner: "Anil Kumar",
    type: "Apartment",
    plan: "Basic",
    amount: 499,
    billing: "Monthly",
    start: "20 Dec 2026",
    expiry: "20 Jan 2027",
    status: "Pending",
    payment: "Pending",
    reference: "APT-2026-005",
  },
  {
    id: 6,
    customer: "Ravi Plumbing Services",
    owner: "Ravi Kumar",
    type: "Service Provider",
    plan: "Provider",
    amount: 99,
    billing: "Monthly",
    start: "01 Dec 2026",
    expiry: "01 Jan 2027",
    status: "Active",
    payment: "Paid",
    reference: "PRO-2026-001",
  },
  {
    id: 7,
    customer: "Sri Sai Electrical Works",
    owner: "Suresh Reddy",
    type: "Service Provider",
    plan: "Provider",
    amount: 99,
    billing: "Monthly",
    start: "05 Dec 2026",
    expiry: "05 Jan 2027",
    status: "Active",
    payment: "Paid",
    reference: "PRO-2026-002",
  },
  {
    id: 8,
    customer: "FreshWash Laundry",
    owner: "Mohammed Imran",
    type: "Service Provider",
    plan: "Provider",
    amount: 99,
    billing: "Monthly",
    start: "15 Nov 2026",
    expiry: "15 Dec 2026",
    status: "Expired",
    payment: "Unpaid",
    reference: "PRO-2026-003",
  },
  {
    id: 9,
    customer: "Clean Home Experts",
    owner: "Praveen Kumar",
    type: "Service Provider",
    plan: "Provider",
    amount: 99,
    billing: "Monthly",
    start: "22 Dec 2026",
    expiry: "22 Jan 2027",
    status: "Active",
    payment: "Paid",
    reference: "PRO-2026-004",
  },
  {
    id: 10,
    customer: "SafeGuard Pest Control",
    owner: "Kiran Reddy",
    type: "Service Provider",
    plan: "Provider",
    amount: 99,
    billing: "Monthly",
    start: "25 Dec 2026",
    expiry: "25 Jan 2027",
    status: "Pending",
    payment: "Pending",
    reference: "PRO-2026-005",
  },
];

const navigation = [
  { name: "Overview", href: "/super-admin/dashboard", icon: LayoutDashboard },
  {
    name: "Apartment Registrations",
    href: "/super-admin/apartments",
    icon: Building2,
  },
  { name: "Apartments", href: "/super-admin/communities", icon: Building2 },
  { name: "Residents", href: "/super-admin/residents", icon: Users },
  { name: "Service Providers", href: "/super-admin/providers", icon: Wrench },
  {
    name: "Subscriptions",
    href: "/super-admin/subscriptions",
    icon: CreditCard,
  },
  { name: "Payments", href: "/super-admin/payments", icon: Receipt },
  { name: "Reports", href: "/super-admin/reports", icon: BarChart3 },
  { name: "Settings", href: "/super-admin/settings", icon: Settings },
];

const emptyForm = {
  customer: "",
  owner: "",
  type: "Apartment",
  plan: "Management",
  amount: "499",
  billing: "Monthly",
  start: "",
  expiry: "",
  status: "Pending",
  payment: "Pending",
};

function Badge({ value }) {
  const styles = {
    Active: "bg-[#E5EEE9] text-[#245C48]",
    Pending: "bg-[#FFF4DE] text-[#A66A16]",
    Expired: "bg-[#FCE8E5] text-[#B54736]",
    Suspended: "bg-[#F1F1EE] text-[#73786F]",
    Cancelled: "bg-[#FCE8E5] text-[#B54736]",
    Paid: "bg-[#E5EEE9] text-[#245C48]",
    Unpaid: "bg-[#FCE8E5] text-[#B54736]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[value] || "bg-[#F1F1EE] text-[#73786F]"}`}
    >
      <span className="mr-1.5 mt-1 h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#73786F]">{title}</p>
          <h3 className="mt-3 text-3xl font-bold">{value}</h3>
          <p className="mt-2 text-xs text-[#73786F]">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [selected, setSelected] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const filtered = useMemo(() => {
    return subscriptions.filter((s) => {
      const term = search.toLowerCase();
      const matchesSearch =
        s.customer.toLowerCase().includes(term) ||
        s.owner.toLowerCase().includes(term) ||
        s.reference.toLowerCase().includes(term);

      return (
        matchesSearch &&
        (typeFilter === "All Types" || s.type === typeFilter) &&
        (statusFilter === "All Status" || s.status === statusFilter)
      );
    });
  }, [subscriptions, search, typeFilter, statusFilter]);

  const active = subscriptions.filter((s) => s.status === "Active");
  const pending = subscriptions.filter((s) => s.status === "Pending");
  const expired = subscriptions.filter((s) => s.status === "Expired");
  const recurring = active.reduce((sum, s) => sum + Number(s.amount), 0);
  const apartmentRevenue = active
    .filter((s) => s.type === "Apartment")
    .reduce((sum, s) => sum + Number(s.amount), 0);
  const providerRevenue = active
    .filter((s) => s.type === "Service Provider")
    .reduce((sum, s) => sum + Number(s.amount), 0);

  const stats = [
    {
      title: "Total Subscriptions",
      value: subscriptions.length,
      description: "All subscription records",
      icon: CreditCard,
      color: "bg-[#E5EEE9] text-[#245C48]",
    },
    {
      title: "Active Subscriptions",
      value: active.length,
      description: "Currently active plans",
      icon: CheckCircle2,
      color: "bg-[#E5EEE9] text-[#245C48]",
    },
    {
      title: "Pending Subscriptions",
      value: pending.length,
      description: "Awaiting payment or activation",
      icon: Clock,
      color: "bg-[#FFF4DE] text-[#A66A16]",
    },
    {
      title: "Expired Subscriptions",
      value: expired.length,
      description: "Renewal required",
      icon: XCircle,
      color: "bg-[#FCE8E5] text-[#B54736]",
    },
  ];

  const openAdd = () => {
    setSelected(null);
    setForm(emptyForm);
    setModal("form");
  };

  const openEdit = (item) => {
    setSelected(item);
    setForm({
      customer: item.customer,
      owner: item.owner,
      type: item.type,
      plan: item.plan,
      amount: String(item.amount),
      billing: item.billing,
      start: item.start,
      expiry: item.expiry,
      status: item.status,
      payment: item.payment,
    });
    setMenuId(null);
    setModal("form");
  };

  const save = (e) => {
    e.preventDefault();

    if (selected) {
      setSubscriptions((items) =>
        items.map((item) =>
          item.id === selected.id
            ? { ...item, ...form, amount: Number(form.amount) }
            : item,
        ),
      );
      setMessage("Subscription updated successfully.");
    } else {
      setSubscriptions((items) => [
        {
          ...form,
          id: Date.now(),
          amount: Number(form.amount),
          reference: `SUB-${Date.now().toString().slice(-7)}`,
        },
        ...items,
      ]);
      setMessage("Subscription record added successfully.");
    }
    setModal("");
  };

  const changeStatus = (item, status) => {
    setSubscriptions((items) =>
      items.map((s) => (s.id === item.id ? { ...s, status } : s)),
    );
    setModal("");
    setMenuId(null);
    setMessage(`${item.customer} subscription marked ${status}.`);
  };

  const deleteSubscription = (item) => {
    setSubscriptions((items) => items.filter((s) => s.id !== item.id));
    setModal("");
    setMessage("Subscription removed from the demo list.");
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[285px] flex-col bg-[#123D32] text-white transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-[115px] items-center justify-between border-b border-white/10 px-7">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
                <Building2 size={21} />
              </div>
              <span className="text-xl font-bold">ApartmentHub</span>
            </div>
            <p className="ml-11 mt-1 text-[10px] uppercase tracking-[2px] text-[#C5A46D]">
              Super Admin Portal
            </p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X size={22} />
          </button>
        </div>

        <div className="mx-5 mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A46D] font-bold text-[#123D32]">
            SA
          </div>
          <div>
            <p className="text-sm font-semibold">Platform Admin</p>
            <p className="mt-0.5 text-xs text-white/50">Administrator</p>
          </div>
          <ShieldCheck className="ml-auto text-[#C5A46D]" size={18} />
        </div>

        <p className="mb-3 ml-7 mt-8 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
          Main Menu
        </p>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = item.name === "Subscriptions";
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-[#C5A46D] text-[#123D32] shadow-lg" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon size={18} />
                {item.name}
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#123D32]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/10 hover:text-white">
            <Power size={18} /> Sign Out
          </button>
          <p className="mt-3 text-center text-[10px] text-white/30">
            ApartmentHub Platform v1.0
          </p>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-[285px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E9E2D5] bg-white/95 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-[#E5EEE9] lg:hidden"
            >
              <Menu size={23} />
            </button>
            <div>
              <h1 className="text-lg font-bold sm:text-xl">Subscriptions</h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Plans, renewals and recurring revenue
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <button className="relative rounded-xl p-2 text-[#73786F] hover:bg-[#E5EEE9]">
              <Bell size={20} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C5A46D]" />
            </button>
            <div className="hidden h-8 w-px bg-[#E9E2D5] sm:block" />
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5EEE9] text-sm font-bold text-[#245C48]">
                SA
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Super Admin</p>
                <p className="text-[11px] text-[#73786F]">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs text-[#73786F]">
                Dashboard /{" "}
                <span className="text-[#245C48]">Subscriptions</span>
              </p>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Subscription Management
              </h2>
              <p className="mt-2 text-sm text-[#73786F]">
                Manage apartment and service provider subscription plans.
              </p>
            </div>
            <button
              onClick={openAdd}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#245C48]"
            >
              <Plus size={18} /> Add Subscription
            </button>
          </div>

          {message && (
            <div className="mb-5 flex items-center justify-between rounded-xl border border-[#C9DED2] bg-[#E5EEE9] px-4 py-3 text-sm text-[#245C48]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} />
                {message}
              </span>
              <button onClick={() => setMessage("")}>
                <X size={17} />
              </button>
            </div>
          )}

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          {/* Revenue Overview */}
          <div className="mb-8 grid gap-5 xl:grid-cols-3">
            <div className="rounded-2xl bg-[#123D32] p-6 text-white shadow-sm xl:col-span-1">
              <div className="flex items-center justify-between">
                <p className="text-sm text-white/70">
                  Monthly Recurring Revenue
                </p>
                <div className="rounded-xl bg-white/10 p-2 text-[#C5A46D]">
                  <Wallet size={21} />
                </div>
              </div>
              <h3 className="mt-5 text-4xl font-bold">
                ₹{recurring.toLocaleString("en-IN")}
              </h3>
              <p className="mt-2 text-xs text-white/60">
                Based on active demo subscriptions
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs text-[#D9C49A]">
                <TrendingUp size={16} /> Current recurring monthly amount
              </div>
            </div>

            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                  <Building2 size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#73786F]">
                    Apartment Subscriptions
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">
                    ₹{apartmentRevenue.toLocaleString("en-IN")}
                  </h3>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F0ECE4] pt-4">
                <span className="text-xs text-[#73786F]">Plan price</span>
                <span className="font-bold">₹499 / month</span>
              </div>
              <p className="mt-2 text-xs text-[#73786F]">
                {active.filter((s) => s.type === "Apartment").length} active
                apartment plans
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#F5F0E5] p-3 text-[#A9854D]">
                  <Wrench size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#73786F]">
                    Provider Subscriptions
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">
                    ₹{providerRevenue.toLocaleString("en-IN")}
                  </h3>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F0ECE4] pt-4">
                <span className="text-xs text-[#73786F]">Plan price</span>
                <span className="font-bold">₹99 / month</span>
              </div>
              <p className="mt-2 text-xs text-[#73786F]">
                {active.filter((s) => s.type === "Service Provider").length}{" "}
                active provider plans
              </p>
            </div>
          </div>

          {/* Plan cards */}
          <div className="mb-8">
            <div className="mb-4">
              <h3 className="text-lg font-bold">
                Available Subscription Plans
              </h3>
              <p className="mt-1 text-xs text-[#73786F]">
                Current platform pricing configuration
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#DCCBAA] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[#E5EEE9] px-3 py-1.5 text-xs font-semibold text-[#245C48]">
                    Apartment Plan
                  </span>
                  <Building2 className="text-[#A9854D]" size={22} />
                </div>
                <h4 className="mt-5 text-2xl font-bold">Management</h4>
                <p className="mt-2 text-sm text-[#73786F]">
                  Apartment administration and community management.
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-3xl font-bold">₹499</span>
                  <span className="mb-1 text-sm text-[#73786F]">/ month</span>
                </div>
                <p className="mt-3 text-xs text-[#73786F]">
                  One subscription per apartment.
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCCBAA] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[#F5F0E5] px-3 py-1.5 text-xs font-semibold text-[#A9854D]">
                    Provider Plan
                  </span>
                  <Wrench className="text-[#A9854D]" size={22} />
                </div>
                <h4 className="mt-5 text-2xl font-bold">Service Provider</h4>
                <p className="mt-2 text-sm text-[#73786F]">
                  Listing and visibility for local service businesses.
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-3xl font-bold">₹99</span>
                  <span className="mb-1 text-sm text-[#73786F]">/ month</span>
                </div>
                <p className="mt-3 text-xs text-[#73786F]">
                  One subscription per service provider.
                </p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-5 rounded-2xl border border-[#E9E2D5] bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search customer, owner or reference..."
                  className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#245C48]"
                />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Filter
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                  />
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E9E2D5] bg-white py-3 pl-9 pr-9 text-sm outline-none sm:w-48"
                  >
                    <option>All Types</option>
                    <option>Apartment</option>
                    <option>Service Provider</option>
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                  />
                </div>
                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 pr-9 text-sm outline-none sm:w-40"
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Expired</option>
                    <option>Suspended</option>
                    <option>Cancelled</option>
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Table */}
          <div className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-2 border-b border-[#E9E2D5] px-5 py-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold">Subscription Records</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  {filtered.length} subscription(s) found
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left">
                <thead className="bg-[#FBF8F1] text-xs uppercase tracking-wide text-[#73786F]">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Type / Plan</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Start Date</th>
                    <th className="px-5 py-4">Expiry Date</th>
                    <th className="px-5 py-4">Payment</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE4]">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FBF8F1]/70">
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold">{item.customer}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {item.owner}
                        </p>
                        <p className="mt-1 text-[10px] text-[#A9854D]">
                          {item.reference}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">{item.type}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {item.plan}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-bold">
                          ₹{Number(item.amount).toLocaleString("en-IN")}
                        </p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {item.billing}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-sm">{item.start || "—"}</td>
                      <td className="px-5 py-4 text-sm">
                        {item.expiry || "—"}
                      </td>
                      <td className="px-5 py-4">
                        <Badge value={item.payment} />
                      </td>
                      <td className="px-5 py-4">
                        <Badge value={item.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="relative inline-block">
                          <button
                            onClick={() =>
                              setMenuId(menuId === item.id ? null : item.id)
                            }
                            className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9]"
                          >
                            <MoreHorizontal size={20} />
                          </button>
                          {menuId === item.id && (
                            <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-[#E9E2D5] bg-white p-2 text-left shadow-xl">
                              <button
                                onClick={() => {
                                  setSelected(item);
                                  setModal("view");
                                  setMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#E5EEE9]"
                              >
                                <Eye size={15} /> View Details
                              </button>
                              <button
                                onClick={() => openEdit(item)}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#E5EEE9]"
                              >
                                <Pencil size={15} /> Edit Subscription
                              </button>
                              {item.status !== "Active" && (
                                <button
                                  onClick={() => changeStatus(item, "Active")}
                                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#245C48] hover:bg-[#E5EEE9]"
                                >
                                  <CheckCircle2 size={15} /> Activate
                                </button>
                              )}
                              {item.status === "Active" && (
                                <button
                                  onClick={() =>
                                    changeStatus(item, "Suspended")
                                  }
                                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#E5EEE9]"
                                >
                                  <Power size={15} /> Suspend
                                </button>
                              )}
                              <button
                                onClick={() => changeStatus(item, "Cancelled")}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#B54736] hover:bg-[#FCE8E5]"
                              >
                                <XCircle size={15} /> Cancel
                              </button>
                              <button
                                onClick={() => {
                                  setSelected(item);
                                  setModal("delete");
                                  setMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#B54736] hover:bg-[#FCE8E5]"
                              >
                                <Trash2 size={15} /> Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan="8" className="px-5 py-14 text-center">
                        <CreditCard
                          size={32}
                          className="mx-auto mb-3 text-[#C5A46D]"
                        />
                        <p className="font-semibold">No subscriptions found</p>
                        <p className="mt-1 text-sm text-[#73786F]">
                          Try changing your search or filters.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Renewal reminders */}
          <div className="mt-7 rounded-2xl border border-[#DCCBAA] bg-[#F5F0E5] p-5">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#C5A46D] p-2 text-[#123D32]">
                <CalendarDays size={20} />
              </div>
              <div>
                <h3 className="font-bold">Renewal Management</h3>
                <p className="mt-1 text-sm leading-6 text-[#73786F]">
                  Expired subscriptions need renewal before their associated
                  apartment or provider services can be considered active.
                  Automated reminders and payment processing will be connected
                  when the backend and payment gateway are integrated.
                </p>
                <p className="mt-2 text-xs font-semibold text-[#A9854D]">
                  {expired.length} expired · {pending.length} pending
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[#73786F]">
            ApartmentHub Super Admin · Subscription Management
          </p>
        </div>
      </main>

      {/* Add / Edit Modal */}
      {modal === "form" && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-5 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] px-6 py-5">
              <div>
                <h3 className="text-lg font-bold">
                  {selected ? "Edit Subscription" : "Add Subscription"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Configure customer and subscription information.
                </p>
              </div>
              <button
                onClick={() => setModal("")}
                className="rounded-lg p-2 hover:bg-[#E5EEE9]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={save} className="space-y-5 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  [
                    "Customer / Business Name",
                    "customer",
                    "Enter customer name",
                  ],
                  ["Owner / Contact Person", "owner", "Enter contact person"],
                ].map(([label, key, placeholder]) => (
                  <label key={key}>
                    <span className="mb-2 block text-sm font-semibold">
                      {label} *
                    </span>
                    <input
                      required
                      value={form[key]}
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                      placeholder={placeholder}
                      className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                    />
                  </label>
                ))}

                <label>
                  <span className="mb-2 block text-sm font-semibold">
                    Subscription Type
                  </span>
                  <select
                    value={form.type}
                    onChange={(e) => {
                      const type = e.target.value;
                      setForm({
                        ...form,
                        type,
                        plan: type === "Apartment" ? "Management" : "Provider",
                        amount: type === "Apartment" ? "499" : "99",
                      });
                    }}
                    className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm"
                  >
                    <option>Apartment</option>
                    <option>Service Provider</option>
                  </select>
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold">Plan</span>
                  <input
                    readOnly
                    value={form.plan}
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-4 py-3 text-sm"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold">
                    Amount (₹)
                  </span>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({ ...form, amount: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold">
                    Billing Cycle
                  </span>
                  <select
                    value={form.billing}
                    onChange={(e) =>
                      setForm({ ...form, billing: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm"
                  >
                    <option>Monthly</option>
                    <option>Yearly</option>
                  </select>
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold">
                    Start Date
                  </span>
                  <input
                    value={form.start}
                    onChange={(e) =>
                      setForm({ ...form, start: e.target.value })
                    }
                    placeholder="e.g. 01 Jan 2027"
                    className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold">
                    Expiry Date
                  </span>
                  <input
                    value={form.expiry}
                    onChange={(e) =>
                      setForm({ ...form, expiry: e.target.value })
                    }
                    placeholder="e.g. 01 Feb 2027"
                    className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold">
                    Subscription Status
                  </span>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm"
                  >
                    <option>Pending</option>
                    <option>Active</option>
                    <option>Expired</option>
                    <option>Suspended</option>
                    <option>Cancelled</option>
                  </select>
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold">
                    Payment Status
                  </span>
                  <select
                    value={form.payment}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm"
                  >
                    <option>Pending</option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                  </select>
                </label>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E2D5] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModal("")}
                  className="rounded-xl border border-[#E9E2D5] px-5 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                >
                  {selected ? "Save Changes" : "Add Subscription"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {modal === "view" && selected && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
              <h3 className="text-lg font-bold">Subscription Details</h3>
              <button
                onClick={() => setModal("")}
                className="rounded-lg p-2 hover:bg-[#E5EEE9]"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-5 rounded-xl bg-[#FBF8F1] p-4">
                <p className="text-xs text-[#73786F]">Customer</p>
                <h4 className="mt-1 text-lg font-bold">{selected.customer}</h4>
                <p className="mt-1 text-sm text-[#73786F]">{selected.owner}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Reference", selected.reference],
                  ["Type", selected.type],
                  ["Plan", selected.plan],
                  ["Amount", `₹${selected.amount}`],
                  ["Billing", selected.billing],
                  ["Start Date", selected.start || "—"],
                  ["Expiry Date", selected.expiry || "—"],
                  ["Payment", selected.payment],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#E9E2D5] p-3"
                  >
                    <p className="text-xs text-[#73786F]">{label}</p>
                    <p className="mt-1 break-words text-sm font-semibold">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm text-[#73786F]">
                  Subscription status
                </span>
                <Badge value={selected.status} />
              </div>
              <button
                onClick={() => openEdit(selected)}
                className="mt-6 w-full rounded-xl bg-[#123D32] py-3 text-sm font-semibold text-white"
              >
                Edit Subscription
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {modal === "delete" && selected && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FCE8E5] text-[#B54736]">
              <Trash2 size={22} />
            </div>
            <h3 className="text-lg font-bold">Delete Subscription?</h3>
            <p className="mt-2 text-sm leading-6 text-[#73786F]">
              Are you sure you want to delete the subscription for{" "}
              {selected.customer}?
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setModal("")}
                className="flex-1 rounded-xl border border-[#E9E2D5] py-3 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteSubscription(selected)}
                className="flex-1 rounded-xl bg-[#B54736] py-3 text-sm font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
