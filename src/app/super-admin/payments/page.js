"use client";

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  Wrench,
  CreditCard,
  Receipt,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  Search,
  Download,
  Eye,
  IndianRupee,
  CheckCircle2,
  Clock,
  XCircle,
  RefreshCcw,
  CalendarDays,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  Filter,
  ShieldCheck,
  UserRound,
  FileText,
  Smartphone,
  Banknote,
  ChevronDown,
} from "lucide-react";

const menuItems = [
  { label: "Overview", href: "/super-admin/dashboard", icon: LayoutDashboard },
  {
    label: "Apartment Registrations",
    href: "/super-admin/apartments",
    icon: Building2,
  },
  { label: "Apartments", href: "/super-admin/communities", icon: Building2 },
  { label: "Residents", href: "/super-admin/residents", icon: Users },
  { label: "Service Providers", href: "/super-admin/providers", icon: Wrench },
  {
    label: "Subscriptions",
    href: "/super-admin/subscriptions",
    icon: CreditCard,
  },
  { label: "Payments", href: "/super-admin/payments", icon: Receipt },
  { label: "Reports", href: "/super-admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/super-admin/settings", icon: Settings },
];

const initialPayments = [
  {
    id: 1,
    reference: "TXN-AP-2026-001",
    customer: "Rahul Kumar",
    email: "rahul.kumar@example.com",
    phone: "9876543210",
    entity: "Green Valley Residency",
    type: "Apartment Subscription",
    amount: 499,
    method: "UPI",
    provider: "Razorpay",
    date: "29 Dec 2026",
    time: "10:32 AM",
    status: "Successful",
  },
  {
    id: 2,
    reference: "TXN-AP-2026-002",
    customer: "Suresh Reddy",
    email: "suresh.reddy@example.com",
    phone: "9876543211",
    entity: "Royal Palm Apartments",
    type: "Apartment Subscription",
    amount: 499,
    method: "Net Banking",
    provider: "Razorpay",
    date: "28 Dec 2026",
    time: "04:15 PM",
    status: "Successful",
  },
  {
    id: 3,
    reference: "TXN-REG-2026-003",
    customer: "Mohammed Ali",
    email: "mohammed.ali@example.com",
    phone: "9876543212",
    entity: "Sunrise Heights",
    type: "Apartment Registration",
    amount: 99,
    method: "UPI",
    provider: "Razorpay",
    date: "28 Dec 2026",
    time: "02:45 PM",
    status: "Pending",
  },
  {
    id: 4,
    reference: "TXN-SP-2026-004",
    customer: "Ravi Kumar",
    email: "ravi.kumar@example.com",
    phone: "9876543213",
    entity: "Ravi Plumbing Services",
    type: "Provider Subscription",
    amount: 99,
    method: "UPI",
    provider: "Razorpay",
    date: "27 Dec 2026",
    time: "11:20 AM",
    status: "Successful",
  },
  {
    id: 5,
    reference: "TXN-SP-2026-005",
    customer: "Suresh Reddy",
    email: "suresh.electrical@example.com",
    phone: "9876543214",
    entity: "Sri Sai Electrical Works",
    type: "Provider Subscription",
    amount: 99,
    method: "Card",
    provider: "Razorpay",
    date: "26 Dec 2026",
    time: "09:10 AM",
    status: "Failed",
  },
  {
    id: 6,
    reference: "TXN-AP-2026-006",
    customer: "Praveen Kumar",
    email: "praveen.kumar@example.com",
    phone: "9876543215",
    entity: "Sunrise Heights",
    type: "Apartment Subscription",
    amount: 499,
    method: "UPI",
    provider: "Razorpay",
    date: "25 Dec 2026",
    time: "05:30 PM",
    status: "Refunded",
  },
  {
    id: 7,
    reference: "TXN-REG-2026-007",
    customer: "Anil Kumar",
    email: "anil.kumar@example.com",
    phone: "9876543216",
    entity: "Lake View Homes",
    type: "Apartment Registration",
    amount: 99,
    method: "Wallet",
    provider: "Razorpay",
    date: "24 Dec 2026",
    time: "12:05 PM",
    status: "Successful",
  },
  {
    id: 8,
    reference: "TXN-SP-2026-008",
    customer: "Mohammed Imran",
    email: "imran@example.com",
    phone: "9876543217",
    entity: "FreshWash Laundry",
    type: "Provider Subscription",
    amount: 99,
    method: "UPI",
    provider: "Razorpay",
    date: "23 Dec 2026",
    time: "03:45 PM",
    status: "Pending",
  },
];

function StatCard({ title, value, subtitle, icon: Icon, tone }) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#73786F]">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-[#123D32]">{value}</h3>
          <p className="mt-1 text-xs text-[#92958D]">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${tone}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Successful: "bg-[#E5EEE9] text-[#245C48]",
    Pending: "bg-[#FFF4DD] text-[#967344]",
    Failed: "bg-[#FCEBE7] text-[#B65A45]",
    Refunded: "bg-[#F1F0EC] text-[#73786F]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-[#F1F0EC] text-[#73786F]"}`}
    >
      {status}
    </span>
  );
}

function SidebarContent({ onNavigate }) {
  return (
    <>
      <div className="flex h-[115px] items-center gap-3 border-b border-white/10 px-7">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
          <Building2 size={25} />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            ApartmentHub
          </h2>
          <p className="mt-1 text-xs text-[#D5C6A8]">Super Admin Portal</p>
        </div>
      </div>

      <div className="mx-5 my-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A46D] font-bold text-[#123D32]">
          SA
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Platform Admin</p>
          <p className="text-xs text-[#B9C9C0]">Administrator</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = item.label === "Payments";
          return (
            <a
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-[#C5A46D] text-[#123D32]"
                  : "text-[#D4E0D9] hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.label}
              {active && (
                <span className="ml-auto h-2 w-2 rounded-full bg-[#123D32]" />
              )}
            </a>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-5">
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#D4E0D9] hover:bg-white/10">
          <LogOut size={19} />
          Sign Out
        </button>
      </div>
    </>
  );
}

function Modal({ title, subtitle, onClose, children }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#17231E]/60 p-3 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#FBF8F1] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1] px-6 py-5">
          <div>
            <h2 className="font-bold text-[#123D32]">{title}</h2>
            {subtitle && (
              <p className="mt-1 text-xs text-[#73786F]">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9]"
          >
            <X size={19} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState(initialPayments);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [dateFilter, setDateFilter] = useState("All Dates");
  const [selected, setSelected] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const term = search.toLowerCase();

      const matchesSearch =
        payment.reference.toLowerCase().includes(term) ||
        payment.customer.toLowerCase().includes(term) ||
        payment.entity.toLowerCase().includes(term) ||
        payment.phone.includes(term);

      const matchesType =
        typeFilter === "All Types" || payment.type === typeFilter;
      const matchesStatus =
        statusFilter === "All Statuses" || payment.status === statusFilter;

      let matchesDate = true;
      if (dateFilter === "December 2026")
        matchesDate = payment.date.includes("Dec 2026");
      if (dateFilter === "November 2026")
        matchesDate = payment.date.includes("Nov 2026");

      return matchesSearch && matchesType && matchesStatus && matchesDate;
    });
  }, [payments, search, typeFilter, statusFilter, dateFilter]);

  const stats = useMemo(() => {
    const successful = payments.filter((p) => p.status === "Successful");
    const pending = payments.filter((p) => p.status === "Pending");
    const failed = payments.filter((p) => p.status === "Failed");
    const refunded = payments.filter((p) => p.status === "Refunded");

    return {
      collected: successful.reduce((sum, p) => sum + p.amount, 0),
      successful: successful.length,
      pending: pending.reduce((sum, p) => sum + p.amount, 0),
      failed: failed.length,
      refunded: refunded.reduce((sum, p) => sum + p.amount, 0),
      total: payments.length,
    };
  }, [payments]);

  const updatePayment = (payment, status) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === payment.id ? { ...p, status } : p)),
    );
    setConfirmAction(null);
    setSelected(null);
  };

  const exportCSV = () => {
    const headers = [
      "Transaction Reference",
      "Customer",
      "Email",
      "Phone",
      "Apartment / Provider",
      "Payment Type",
      "Amount",
      "Method",
      "Gateway",
      "Date",
      "Time",
      "Status",
    ];

    const rows = filteredPayments.map((p) => [
      p.reference,
      p.customer,
      p.email,
      p.phone,
      p.entity,
      p.type,
      p.amount,
      p.method,
      p.provider,
      p.date,
      p.time,
      p.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "apartmenthub-payments.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatAmount = (value) => `₹${value.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[285px] flex-col bg-[#123D32] lg:flex">
        <SidebarContent />
      </aside>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[285px] flex-col bg-[#123D32] transition-transform lg:hidden ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setMobileMenu(false)}
          className="absolute right-3 top-3 z-10 rounded-lg p-2 text-white hover:bg-white/10"
        >
          <X size={20} />
        </button>
        <SidebarContent onNavigate={() => setMobileMenu(false)} />
      </aside>

      <main className="min-h-screen lg:ml-[285px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E9E2D5] bg-white/95 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg p-2 text-[#123D32] hover:bg-[#E5EEE9] lg:hidden"
            >
              <Menu size={23} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-[#123D32] md:text-xl">
                Payments Management
              </h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Monitor platform transactions and payment status
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-[#E9E2D5] p-2.5 text-[#73786F] hover:bg-[#FBF8F1]">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5EEE9] text-sm font-bold text-[#245C48]">
                SA
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Super Admin</p>
                <p className="text-xs text-[#73786F]">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1600px] space-y-7 p-4 md:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#73786F]">
                <span>Super Admin</span>
                <span>/</span>
                <span className="font-semibold text-[#245C48]">Payments</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#123D32]">
                Transaction Overview
              </h2>
              <p className="mt-1 text-sm text-[#73786F]">
                View and manage all apartment and provider payments.
              </p>
            </div>
            <button
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
            >
              <Download size={17} /> Export Transactions
            </button>
          </div>

          <div className="rounded-xl border border-[#E9E2D5] bg-[#F2EBDD] px-4 py-3 text-xs text-[#75674F]">
            <strong>Frontend demo:</strong> Transactions are sample records.
            Status updates and refunds here do not contact a payment gateway or
            transfer money.
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Collected"
              value={formatAmount(stats.collected)}
              subtitle="Successful transactions"
              icon={Wallet}
              tone="bg-[#E5EEE9] text-[#245C48]"
            />
            <StatCard
              title="Successful Payments"
              value={stats.successful}
              subtitle="Completed transactions"
              icon={CheckCircle2}
              tone="bg-[#E5EEE9] text-[#245C48]"
            />
            <StatCard
              title="Pending Amount"
              value={formatAmount(stats.pending)}
              subtitle="Awaiting verification"
              icon={Clock}
              tone="bg-[#FFF4DD] text-[#967344]"
            />
            <StatCard
              title="Failed Payments"
              value={stats.failed}
              subtitle={`${formatAmount(stats.refunded)} refunded`}
              icon={XCircle}
              tone="bg-[#FCEBE7] text-[#B65A45]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <p className="text-sm text-[#73786F]">Apartment Registration</p>
              <p className="mt-2 text-2xl font-bold text-[#123D32]">₹99</p>
              <p className="mt-1 text-xs text-[#92958D]">
                One-time listing fee
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <p className="text-sm text-[#73786F]">Apartment Subscription</p>
              <p className="mt-2 text-2xl font-bold text-[#123D32]">₹499</p>
              <p className="mt-1 text-xs text-[#92958D]">
                Per apartment / month
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <p className="text-sm text-[#73786F]">Provider Subscription</p>
              <p className="mt-2 text-2xl font-bold text-[#123D32]">₹99</p>
              <p className="mt-1 text-xs text-[#92958D]">
                Per service provider / month
              </p>
            </div>
          </div>

          <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
              <div>
                <h3 className="font-bold text-[#123D32]">All Transactions</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  {filteredPayments.length} transactions found
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <div className="relative min-w-[220px] flex-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92958D]"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search transaction or customer..."
                    className="w-full rounded-xl border border-[#E9E2D5] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option>All Types</option>
                  <option>Apartment Registration</option>
                  <option>Apartment Subscription</option>
                  <option>Provider Subscription</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option>All Statuses</option>
                  <option>Successful</option>
                  <option>Pending</option>
                  <option>Failed</option>
                  <option>Refunded</option>
                </select>

                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option>All Dates</option>
                  <option>December 2026</option>
                  <option>November 2026</option>
                </select>
              </div>
            </div>

            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[1100px] text-left">
                <thead>
                  <tr className="border-y border-[#EEE9DF] bg-[#FBF8F1] text-xs uppercase tracking-wide text-[#73786F]">
                    <th className="px-4 py-4 font-semibold">Transaction</th>
                    <th className="px-4 py-4 font-semibold">Customer</th>
                    <th className="px-4 py-4 font-semibold">Payment Type</th>
                    <th className="px-4 py-4 font-semibold">Amount</th>
                    <th className="px-4 py-4 font-semibold">Method</th>
                    <th className="px-4 py-4 font-semibold">Date</th>
                    <th className="px-4 py-4 font-semibold">Status</th>
                    <th className="px-4 py-4 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE4]">
                  {filteredPayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="transition hover:bg-[#FBF8F1]/70"
                    >
                      <td className="px-4 py-4">
                        <p className="text-sm font-semibold text-[#245C48]">
                          {payment.reference}
                        </p>
                        <p className="mt-1 text-xs text-[#92958D]">
                          {payment.provider}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm font-semibold text-[#252C28]">
                          {payment.customer}
                        </p>
                        <p className="mt-1 text-xs text-[#92958D]">
                          {payment.entity}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-sm text-[#62685F]">
                        {payment.type}
                      </td>
                      <td className="px-4 py-4 text-sm font-bold text-[#123D32]">
                        {formatAmount(payment.amount)}
                      </td>
                      <td className="px-4 py-4 text-sm text-[#62685F]">
                        {payment.method}
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm text-[#62685F]">{payment.date}</p>
                        <p className="mt-1 text-xs text-[#92958D]">
                          {payment.time}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={payment.status} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end">
                          <button
                            onClick={() => setSelected(payment)}
                            className="rounded-lg p-2 text-[#245C48] hover:bg-[#E5EEE9]"
                            title="View details"
                          >
                            <Eye size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredPayments.length === 0 && (
                <div className="py-12 text-center text-sm text-[#73786F]">
                  No transactions found.
                </div>
              )}
            </div>

            <div className="space-y-3 lg:hidden">
              {filteredPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#245C48]">
                        {payment.reference}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#252C28]">
                        {payment.customer}
                      </p>
                      <p className="mt-1 text-xs text-[#73786F]">
                        {payment.entity}
                      </p>
                    </div>
                    <StatusBadge status={payment.status} />
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#EEE9DF] pt-3">
                    <div>
                      <p className="text-lg font-bold text-[#123D32]">
                        {formatAmount(payment.amount)}
                      </p>
                      <p className="mt-1 text-xs text-[#92958D]">
                        {payment.date} · {payment.method}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelected(payment)}
                      className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48]"
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                </div>
              ))}
              {filteredPayments.length === 0 && (
                <div className="py-10 text-center text-sm text-[#73786F]">
                  No transactions found.
                </div>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-[#E9E2D5] bg-[#F2EBDD] p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck size={22} className="mt-1 shrink-0 text-[#967344]" />
              <div>
                <h3 className="font-bold text-[#123D32]">
                  Payment Verification & Refund Policy
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#62685F]">
                  In production, transaction statuses must be updated from
                  verified payment gateway webhooks or trusted server-side
                  verification. Refunds must be initiated through the payment
                  gateway and recorded with their refund reference.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <div className="px-4 pb-6 text-center text-xs text-[#92958D] lg:ml-[285px]">
        ApartmentHub · Payments Management · Frontend Demo
      </div>

      {selected && (
        <Modal
          title="Transaction Details"
          subtitle={selected.reference}
          onClose={() => setSelected(null)}
        >
          <div className="mb-5 flex items-center justify-between rounded-xl bg-[#E5EEE9] p-4">
            <div>
              <p className="text-xs text-[#73786F]">Transaction Amount</p>
              <p className="mt-1 text-2xl font-bold text-[#123D32]">
                {formatAmount(selected.amount)}
              </p>
            </div>
            <StatusBadge status={selected.status} />
          </div>

          <div className="space-y-3">
            {[
              ["Transaction Reference", selected.reference],
              ["Customer", selected.customer],
              ["Email", selected.email],
              ["Phone", selected.phone],
              ["Apartment / Provider", selected.entity],
              ["Payment Type", selected.type],
              ["Payment Method", selected.method],
              ["Payment Gateway", selected.provider],
              ["Date", selected.date],
              ["Time", selected.time],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col justify-between gap-1 border-b border-[#E9E2D5] pb-3 sm:flex-row sm:gap-4"
              >
                <span className="text-xs text-[#73786F]">{label}</span>
                <span className="break-all text-sm font-semibold text-[#252C28] sm:text-right">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            {selected.status === "Pending" && (
              <>
                <button
                  onClick={() =>
                    setConfirmAction({ type: "Failed", payment: selected })
                  }
                  className="rounded-xl border border-[#F0D9D3] px-4 py-2.5 text-sm font-semibold text-[#B65A45]"
                >
                  Mark Failed
                </button>
                <button
                  onClick={() =>
                    setConfirmAction({ type: "Successful", payment: selected })
                  }
                  className="rounded-xl bg-[#245C48] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Mark Successful
                </button>
              </>
            )}
            {selected.status === "Successful" && (
              <button
                onClick={() =>
                  setConfirmAction({ type: "Refunded", payment: selected })
                }
                className="rounded-xl border border-[#DCD5C8] px-4 py-2.5 text-sm font-semibold text-[#967344]"
              >
                Initiate Refund
              </button>
            )}
          </div>
        </Modal>
      )}

      {confirmAction && (
        <Modal
          title={
            confirmAction.type === "Refunded"
              ? "Confirm Refund"
              : confirmAction.type === "Successful"
                ? "Mark Payment Successful"
                : "Mark Payment Failed"
          }
          subtitle="This action changes the demo transaction status only."
          onClose={() => setConfirmAction(null)}
        >
          <p className="text-sm leading-6 text-[#62685F]">
            {confirmAction.type === "Refunded"
              ? `Are you sure you want to mark ${confirmAction.payment.reference} as refunded for ${formatAmount(confirmAction.payment.amount)}? No actual money will be transferred.`
              : `Are you sure you want to mark ${confirmAction.payment.reference} as ${confirmAction.type.toLowerCase()}?`}
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setConfirmAction(null)}
              className="rounded-xl border border-[#DCD5C8] px-4 py-2.5 text-sm font-semibold text-[#73786F]"
            >
              Cancel
            </button>
            <button
              onClick={() =>
                updatePayment(confirmAction.payment, confirmAction.type)
              }
              className="rounded-xl bg-[#123D32] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Confirm
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
