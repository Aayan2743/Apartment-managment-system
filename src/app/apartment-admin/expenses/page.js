"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  LayoutDashboard,
  Settings2,
  Layers3,
  Grid2X2,
  Users,
  UserRound,
  Wallet,
  Receipt,
  Bell,
  Search,
  Plus,
  Filter,
  X,
  Menu,
  MapPin,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  Download,
  Eye,
  Pencil,
  Trash2,
  ChevronDown,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
  Clock3,
} from "lucide-react";

const navigation = [
  {
    label: "Overview",
    href: "/apartment-admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Configuration",
    href: "/apartment-admin/configuration",
    icon: Settings2,
  },
  { label: "Blocks", href: "/apartment-admin/blocks", icon: Building2 },
  { label: "Floors", href: "/apartment-admin/floors", icon: Layers3 },
  { label: "Flats", href: "/apartment-admin/flats", icon: Grid2X2 },
  { label: "Owners", href: "/apartment-admin/owners", icon: UserRound },
  { label: "Tenants", href: "/apartment-admin/tenants", icon: Users },
  { label: "Maintenance", href: "/apartment-admin/maintenance", icon: Wallet },
  { label: "Expenses", href: "/apartment-admin/expenses", icon: Receipt },
  { label: "Notices", href: "/apartment-admin/notices", icon: Bell },
];

const categories = [
  "Electricity",
  "Water",
  "Security",
  "Housekeeping",
  "Lift Maintenance",
  "Repairs",
  "Staff Salary",
  "Gardening",
  "Other",
];

const initialTransactions = [
  {
    id: 1,
    title: "Common Area Electricity",
    category: "Electricity",
    type: "Expense",
    amount: 12500,
    date: "2026-12-03",
    vendor: "Nellore Electricity Board",
    method: "Bank Transfer",
    reference: "ELEC-1203",
    notes: "Monthly common area electricity bill",
    status: "Paid",
  },
  {
    id: 2,
    title: "Monthly Maintenance Collection",
    category: "Maintenance Collection",
    type: "Income",
    amount: 45000,
    date: "2026-12-05",
    vendor: "Residents",
    method: "UPI",
    reference: "COL-1205",
    notes: "December maintenance collections",
    status: "Received",
  },
  {
    id: 3,
    title: "Security Staff Salary",
    category: "Staff Salary",
    type: "Expense",
    amount: 18000,
    date: "2026-12-07",
    vendor: "Security Services",
    method: "Bank Transfer",
    reference: "SAL-1207",
    notes: "Security team monthly salary",
    status: "Paid",
  },
  {
    id: 4,
    title: "Lift AMC",
    category: "Lift Maintenance",
    type: "Expense",
    amount: 8500,
    date: "2026-12-09",
    vendor: "SafeLift Services",
    method: "UPI",
    reference: "LIFT-1209",
    notes: "Monthly lift maintenance",
    status: "Paid",
  },
  {
    id: 5,
    title: "Water Tank Cleaning",
    category: "Water",
    type: "Expense",
    amount: 4500,
    date: "2026-12-11",
    vendor: "Clean Water Solutions",
    method: "Cash",
    reference: "WTR-1211",
    notes: "Overhead tank cleaning",
    status: "Paid",
  },
  {
    id: 6,
    title: "Parking Rent",
    category: "Parking Income",
    type: "Income",
    amount: 6000,
    date: "2026-12-13",
    vendor: "Residents",
    method: "UPI",
    reference: "PKG-1213",
    notes: "Parking rental collection",
    status: "Received",
  },
  {
    id: 7,
    title: "Housekeeping Supplies",
    category: "Housekeeping",
    type: "Expense",
    amount: 3200,
    date: "2026-12-15",
    vendor: "Sri Lakshmi Traders",
    method: "Cash",
    reference: "HK-1215",
    notes: "Cleaning materials",
    status: "Pending",
  },
  {
    id: 8,
    title: "Plumbing Repair",
    category: "Repairs",
    type: "Expense",
    amount: 2800,
    date: "2026-12-17",
    vendor: "Ravi Plumbing Services",
    method: "UPI",
    reference: "REP-1217",
    notes: "Common pipeline repair",
    status: "Paid",
  },
];

const emptyForm = {
  title: "",
  category: "Electricity",
  type: "Expense",
  amount: "",
  date: new Date().toISOString().slice(0, 10),
  vendor: "",
  method: "UPI",
  reference: "",
  notes: "",
  status: "Paid",
};

function currency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-[#E5EEE9] text-[#245C48]",
    Received: "bg-[#E5EEE9] text-[#245C48]",
    Pending: "bg-[#F8EEDB] text-[#98733C]",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
}

export default function ExpensesPage() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [monthFilter, setMonthFilter] = useState("2026-12");
  const [modal, setModal] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const months = [...new Set(transactions.map((item) => item.date.slice(0, 7)))]
    .sort()
    .reverse();

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const query = search.toLowerCase();

      return (
        (item.title.toLowerCase().includes(query) ||
          item.vendor.toLowerCase().includes(query) ||
          item.reference.toLowerCase().includes(query)) &&
        (typeFilter === "All" || item.type === typeFilter) &&
        (categoryFilter === "All" || item.category === categoryFilter) &&
        (monthFilter === "All" || item.date.slice(0, 7) === monthFilter)
      );
    });
  }, [transactions, search, typeFilter, categoryFilter, monthFilter]);

  const monthlyTransactions = transactions.filter(
    (item) => monthFilter === "All" || item.date.slice(0, 7) === monthFilter,
  );

  const totalIncome = monthlyTransactions
    .filter((item) => item.type === "Income" && item.status === "Received")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = monthlyTransactions
    .filter((item) => item.type === "Expense" && item.status === "Paid")
    .reduce((sum, item) => sum + item.amount, 0);

  const pendingExpenses = monthlyTransactions
    .filter((item) => item.type === "Expense" && item.status === "Pending")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpenses;

  function updateForm(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function openAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModal("form");
  }

  function openEdit(item) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      type: item.type,
      amount: String(item.amount),
      date: item.date,
      vendor: item.vendor,
      method: item.method,
      reference: item.reference,
      notes: item.notes,
      status: item.status,
    });
    setError("");
    setModal("form");
  }

  function saveTransaction(event) {
    event.preventDefault();

    const amount = Number(form.amount);

    if (!form.title.trim() || !form.vendor.trim()) {
      setError("Please enter transaction title and vendor/source.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Enter a valid transaction amount.");
      return;
    }

    const status =
      form.type === "Income"
        ? form.status === "Pending"
          ? "Pending"
          : "Received"
        : form.status === "Received"
          ? "Paid"
          : form.status;

    const data = {
      ...form,
      title: form.title.trim(),
      vendor: form.vendor.trim(),
      amount,
      status,
    };

    if (editingId) {
      setTransactions((previous) =>
        previous.map((item) =>
          item.id === editingId ? { ...item, ...data } : item,
        ),
      );
    } else {
      setTransactions((previous) => [{ ...data, id: Date.now() }, ...previous]);
    }

    setModal(null);
    setEditingId(null);
    setForm(emptyForm);
  }

  function deleteTransaction(id) {
    if (!window.confirm("Are you sure you want to delete this transaction?"))
      return;

    setTransactions((previous) => previous.filter((item) => item.id !== id));
    setModal(null);
  }

  function openView(item) {
    setSelectedTransaction(item);
    setModal("view");
  }

  function exportCSV() {
    const rows = [
      [
        "Title",
        "Type",
        "Category",
        "Amount",
        "Date",
        "Vendor",
        "Method",
        "Reference",
        "Status",
      ],
      ...filteredTransactions.map((item) => [
        item.title,
        item.type,
        item.category,
        item.amount,
        item.date,
        item.vendor,
        item.method,
        item.reference,
        item.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "apartment-financial-transactions.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[260px] shrink-0 flex-col bg-[#123D32] text-white lg:flex">
          <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={23} />
            </div>
            <div>
              <p className="text-lg font-bold">ApartmentHub</p>
              <p className="text-xs text-white/55">Community Management</p>
            </div>
          </div>

          <div className="border-b border-white/10 px-6 py-5">
            <p className="text-xs uppercase tracking-wider text-white/45">
              Current Apartment
            </p>
            <p className="mt-2 font-semibold">Green Valley Residency</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-white/60">
              <MapPin size={12} /> Nellore, Andhra Pradesh
            </p>
          </div>

          <nav className="flex-1 space-y-1 px-4 py-5">
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Main Menu
            </p>
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                    item.label === "Expenses"
                      ? "bg-[#C5A46D] font-semibold text-[#123D32]"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={18} /> {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 font-semibold">
                GA
              </div>
              <div>
                <p className="text-sm font-semibold">Apartment Admin</p>
                <p className="text-xs text-white/50">Approved Account</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-lg border border-[#E9E2D5] p-2 lg:hidden"
                aria-label="Toggle menu"
              >
                <Menu size={20} />
              </button>
              <div>
                <p className="text-xs text-[#73786F]">Apartment Management</p>
                <h1 className="text-lg font-bold sm:text-xl">
                  Expenses Management
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-2.5">
                <Bell size={19} className="text-[#245C48]" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
              </button>
              <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48] sm:flex">
                GA
              </div>
            </div>
          </header>

          {menuOpen && (
            <div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMenuOpen(false)}
            >
              <div
                className="h-full w-[280px] overflow-y-auto bg-[#123D32] p-5 text-white"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-bold">ApartmentHub</span>
                  <button onClick={() => setMenuOpen(false)}>
                    <X />
                  </button>
                </div>
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${
                        item.label === "Expenses"
                          ? "bg-[#C5A46D] text-[#123D32]"
                          : "text-white/75"
                      }`}
                    >
                      <Icon size={18} /> {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <main className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-7 lg:p-9">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold">Financial Overview</h2>
                <p className="mt-1 text-sm text-[#73786F]">
                  Track apartment income, expenses and financial balance.
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  onClick={exportCSV}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm font-semibold text-[#245C48]"
                >
                  <Download size={17} /> Export CSV
                </button>
                <button
                  onClick={openAdd}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                >
                  <Plus size={18} /> Add Transaction
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-[#E9E2D5] bg-[#F8EEDB] p-4">
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-[#98733C]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#765C34]">
                    Frontend demo data
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#806D4E]">
                    Transactions are stored only in this page&apos;s temporary
                    frontend state. They are not connected to maintenance
                    collections or a bank account. No actual payment or
                    accounting entry is made.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <CalendarDays size={18} className="text-[#245C48]" />
                Report Period
              </div>
              <div className="relative w-full sm:w-56">
                <select
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 pr-9 text-sm outline-none focus:border-[#245C48]"
                >
                  <option value="All">All Months</option>
                  {months.map((month) => (
                    <option key={month} value={month}>
                      {new Date(`${month}-01T00:00:00`).toLocaleDateString(
                        "en-IN",
                        { month: "long", year: "numeric" },
                      )}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                />
              </div>
            </div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: "Total Income",
                  value: currency(totalIncome),
                  note: "Received in selected period",
                  icon: TrendingUp,
                  color: "text-[#245C48]",
                },
                {
                  label: "Total Expenses",
                  value: currency(totalExpenses),
                  note: "Paid in selected period",
                  icon: TrendingDown,
                  color: "text-[#91604B]",
                },
                {
                  label: "Available Balance",
                  value: currency(balance),
                  note: "Income minus paid expenses",
                  icon: Wallet,
                  color: "text-[#245C48]",
                },
                {
                  label: "Pending Expenses",
                  value: currency(pendingExpenses),
                  note: "Expenses awaiting payment",
                  icon: Clock3,
                  color: "text-[#98733C]",
                },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#73786F]">
                        {stat.label}
                      </span>
                      <span className="rounded-xl bg-[#E5EEE9] p-2.5 text-[#245C48]">
                        <Icon size={19} />
                      </span>
                    </div>
                    <p className={`mt-4 text-2xl font-bold ${stat.color}`}>
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-[#73786F]">{stat.note}</p>
                  </div>
                );
              })}
            </section>

            <section className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Income Overview</p>
                    <p className="mt-1 text-xs text-[#73786F]">
                      Received income for selected period
                    </p>
                  </div>
                  <span className="rounded-xl bg-[#E5EEE9] p-2 text-[#245C48]">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <p className="mt-5 text-3xl font-bold text-[#245C48]">
                  {currency(totalIncome)}
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#E5EEE9]">
                  <div
                    className="h-full rounded-full bg-[#245C48]"
                    style={{
                      width: `${totalIncome + totalExpenses ? (totalIncome / (totalIncome + totalExpenses)) * 100 : 0}%`,
                    }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#73786F]">
                  Income share of total recorded cash flow
                </p>
              </div>

              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Expense Overview</p>
                    <p className="mt-1 text-xs text-[#73786F]">
                      Paid expenses for selected period
                    </p>
                  </div>
                  <span className="rounded-xl bg-[#F1E8E3] p-2 text-[#91604B]">
                    <ArrowDownRight size={20} />
                  </span>
                </div>
                <p className="mt-5 text-3xl font-bold text-[#91604B]">
                  {currency(totalExpenses)}
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#F1E8E3]">
                  <div
                    className="h-full rounded-full bg-[#91604B]"
                    style={{
                      width: `${totalIncome + totalExpenses ? (totalExpenses / (totalIncome + totalExpenses)) * 100 : 0}%`,
                    }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#73786F]">
                  Expense share of total recorded cash flow
                </p>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
              <div className="border-b border-[#E9E2D5] p-5">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                  <div>
                    <h3 className="font-bold">Transaction History</h3>
                    <p className="mt-1 text-xs text-[#73786F]">
                      {filteredTransactions.length} records found
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <div className="relative sm:w-56">
                      <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                      />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search transactions..."
                        className="w-full rounded-xl border border-[#E9E2D5] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#245C48]"
                      />
                    </div>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="rounded-xl border border-[#E9E2D5] px-3 py-2.5 text-sm outline-none"
                    >
                      <option value="All">All Types</option>
                      <option value="Income">Income</option>
                      <option value="Expense">Expense</option>
                    </select>
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="rounded-xl border border-[#E9E2D5] px-3 py-2.5 text-sm outline-none"
                    >
                      <option value="All">All Categories</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                      <option value="Maintenance Collection">
                        Maintenance Collection
                      </option>
                      <option value="Parking Income">Parking Income</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[1050px] text-left">
                  <thead className="bg-[#F8F6F0] text-xs uppercase tracking-wider text-[#73786F]">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Transaction</th>
                      <th className="px-5 py-4 font-semibold">Category</th>
                      <th className="px-5 py-4 font-semibold">Date</th>
                      <th className="px-5 py-4 font-semibold">
                        Vendor / Source
                      </th>
                      <th className="px-5 py-4 font-semibold">Amount</th>
                      <th className="px-5 py-4 font-semibold">Type</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE3]">
                    {filteredTransactions.map((item) => (
                      <tr
                        key={item.id}
                        className="transition hover:bg-[#FBF8F1]/70"
                      >
                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold">{item.title}</p>
                          <p className="mt-1 text-xs text-[#73786F]">
                            {item.reference || "No reference"}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-sm">{item.category}</td>
                        <td className="px-5 py-4 text-sm">{item.date}</td>
                        <td className="px-5 py-4 text-sm">{item.vendor}</td>
                        <td
                          className={`px-5 py-4 text-sm font-bold ${item.type === "Income" ? "text-[#245C48]" : "text-[#91604B]"}`}
                        >
                          {item.type === "Income" ? "+" : "−"}
                          {currency(item.amount)}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`text-xs font-semibold ${item.type === "Income" ? "text-[#245C48]" : "text-[#91604B]"}`}
                          >
                            {item.type}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              onClick={() => openView(item)}
                              title="View"
                              className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                            >
                              <Eye size={17} />
                            </button>
                            <button
                              onClick={() => openEdit(item)}
                              title="Edit"
                              className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                            >
                              <Pencil size={17} />
                            </button>
                            <button
                              onClick={() => deleteTransaction(item.id)}
                              title="Delete"
                              className="rounded-lg p-2 text-[#91604B] hover:bg-[#F1E8E3]"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-[#F0ECE3] md:hidden">
                {filteredTransactions.map((item) => (
                  <div key={item.id} className="space-y-4 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {item.vendor}
                        </p>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#FBF8F1] p-3 text-sm">
                      <div>
                        <p className="text-xs text-[#73786F]">Type</p>
                        <p className="mt-1 font-semibold">{item.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Category</p>
                        <p className="mt-1 font-semibold">{item.category}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Amount</p>
                        <p className="mt-1 font-semibold">
                          {currency(item.amount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Date</p>
                        <p className="mt-1 font-semibold">{item.date}</p>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openView(item)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48]"
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        onClick={() => openEdit(item)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48]"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => deleteTransaction(item.id)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#91604B]"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredTransactions.length === 0 && (
                <div className="px-5 py-16 text-center">
                  <Receipt size={35} className="mx-auto text-[#C5A46D]" />
                  <p className="mt-3 font-semibold">No transactions found</p>
                  <p className="mt-1 text-sm text-[#73786F]">
                    Try changing your filters or search.
                  </p>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>

      {modal === "form" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5 sm:px-7">
              <div>
                <h3 className="text-lg font-bold">
                  {editingId ? "Edit Transaction" : "Add Transaction"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Record apartment income or expense.
                </p>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 hover:bg-[#F8F6F0]"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={saveTransaction}
              className="overflow-y-auto p-5 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Transaction Type *">
                  <select
                    required
                    value={form.type}
                    onChange={(e) => updateForm("type", e.target.value)}
                    className="form-input"
                  >
                    <option value="Expense">Expense</option>
                    <option value="Income">Income</option>
                  </select>
                </FormField>
                <FormField label="Category *">
                  <select
                    required
                    value={form.category}
                    onChange={(e) => updateForm("category", e.target.value)}
                    className="form-input"
                  >
                    {categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                    <option>Maintenance Collection</option>
                    <option>Parking Income</option>
                  </select>
                </FormField>
                <FormField label="Transaction Title *">
                  <input
                    required
                    value={form.title}
                    onChange={(e) => updateForm("title", e.target.value)}
                    placeholder="e.g. Electricity bill"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Amount (₹) *">
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.amount}
                    onChange={(e) => updateForm("amount", e.target.value)}
                    placeholder="Enter amount"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Date *">
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => updateForm("date", e.target.value)}
                    className="form-input"
                  />
                </FormField>
                <FormField label="Vendor / Income Source *">
                  <input
                    required
                    value={form.vendor}
                    onChange={(e) => updateForm("vendor", e.target.value)}
                    placeholder="Vendor or income source"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Payment Method">
                  <select
                    value={form.method}
                    onChange={(e) => updateForm("method", e.target.value)}
                    className="form-input"
                  >
                    <option>UPI</option>
                    <option>Cash</option>
                    <option>Bank Transfer</option>
                    <option>Cheque</option>
                    <option>Card</option>
                  </select>
                </FormField>
                <FormField label="Reference Number">
                  <input
                    value={form.reference}
                    onChange={(e) => updateForm("reference", e.target.value)}
                    placeholder="Transaction reference"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Payment Status">
                  <select
                    value={form.status}
                    onChange={(e) => updateForm("status", e.target.value)}
                    className="form-input"
                  >
                    <option value="Paid">
                      {form.type === "Income" ? "Received" : "Paid"}
                    </option>
                    <option value="Pending">Pending</option>
                  </select>
                </FormField>
                <div className="sm:col-span-2">
                  <FormField label="Notes">
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => updateForm("notes", e.target.value)}
                      placeholder="Additional transaction details..."
                      className="form-input resize-none"
                    />
                  </FormField>
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-[#F1E8E3] p-3 text-sm text-[#91604B]">
                  {error}
                </div>
              )}

              <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#E9E2D5] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="rounded-xl border border-[#E9E2D5] px-5 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                >
                  {editingId ? "Update Transaction" : "Save Transaction"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === "view" && selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#123D32] p-5 text-white">
              <div>
                <p className="text-xs text-white/60">Transaction Details</p>
                <h3 className="mt-1 text-xl font-bold">
                  {selectedTransaction.title}
                </h3>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-5 p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#73786F]">Transaction Type</p>
                  <p
                    className={`mt-2 font-bold ${selectedTransaction.type === "Income" ? "text-[#245C48]" : "text-[#91604B]"}`}
                  >
                    {selectedTransaction.type}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#73786F]">Amount</p>
                  <p className="mt-1 text-2xl font-bold">
                    {currency(selectedTransaction.amount)}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Detail label="Category" value={selectedTransaction.category} />
                <Detail label="Date" value={selectedTransaction.date} />
                <Detail
                  label="Vendor / Source"
                  value={selectedTransaction.vendor}
                />
                <Detail
                  label="Payment Method"
                  value={selectedTransaction.method}
                />
                <Detail
                  label="Reference"
                  value={selectedTransaction.reference || "—"}
                />
                <Detail label="Status" value={selectedTransaction.status} />
              </div>
              <div className="rounded-xl bg-[#FBF8F1] p-4">
                <p className="text-xs text-[#73786F]">Notes</p>
                <p className="mt-2 text-sm">
                  {selectedTransaction.notes || "No additional notes."}
                </p>
              </div>
              <div className="flex justify-end border-t border-[#E9E2D5] pt-5">
                <button
                  onClick={() => openEdit(selectedTransaction)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white"
                >
                  <Pencil size={16} /> Edit Transaction
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .form-input {
          width: 100%;
          border: 1px solid #e9e2d5;
          border-radius: 10px;
          padding: 11px 13px;
          font-size: 14px;
          outline: none;
          background: white;
          color: #252c28;
        }
        .form-input:focus {
          border-color: #245c48;
          box-shadow: 0 0 0 3px rgba(36, 92, 72, 0.08);
        }
        .form-input::placeholder {
          color: #a1a49c;
        }
      `}</style>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-[#555D55]">
        {label}
      </span>
      {children}
    </label>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-xs text-[#73786F]">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold">{value || "—"}</p>
    </div>
  );
}
