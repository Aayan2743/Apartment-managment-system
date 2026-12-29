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
  CheckCircle2,
  Clock3,
  AlertCircle,
  CalendarDays,
  Download,
  Eye,
  Pencil,
  Trash2,
  ChevronDown,
  CreditCard,
  TrendingUp,
  FileText,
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

const initialBills = [
  {
    id: 1,
    flat: "A-1-001",
    block: "A",
    resident: "Rahul Kumar",
    month: "December 2026",
    amount: 2500,
    paid: 2500,
    dueDate: "2026-12-10",
    paidDate: "2026-12-05",
    status: "Paid",
    method: "UPI",
  },
  {
    id: 2,
    flat: "A-1-002",
    block: "A",
    resident: "Karthik Reddy",
    month: "December 2026",
    amount: 2500,
    paid: 1000,
    dueDate: "2026-12-10",
    paidDate: "2026-12-12",
    status: "Partial",
    method: "UPI",
  },
  {
    id: 3,
    flat: "A-2-003",
    block: "A",
    resident: "Suresh Reddy",
    month: "December 2026",
    amount: 3000,
    paid: 0,
    dueDate: "2026-12-10",
    paidDate: "",
    status: "Pending",
    method: "",
  },
  {
    id: 4,
    flat: "B-1-001",
    block: "B",
    resident: "Priya Sharma",
    month: "December 2026",
    amount: 2500,
    paid: 2500,
    dueDate: "2026-12-10",
    paidDate: "2026-12-04",
    status: "Paid",
    method: "Cash",
  },
  {
    id: 5,
    flat: "B-2-002",
    block: "B",
    resident: "Mohammed Ali",
    month: "December 2026",
    amount: 2800,
    paid: 0,
    dueDate: "2026-12-10",
    paidDate: "",
    status: "Pending",
    method: "",
  },
  {
    id: 6,
    flat: "C-1-001",
    block: "C",
    resident: "Praveen Kumar",
    month: "December 2026",
    amount: 2500,
    paid: 2500,
    dueDate: "2026-12-10",
    paidDate: "2026-12-06",
    status: "Paid",
    method: "Bank Transfer",
  },
  {
    id: 7,
    flat: "C-2-004",
    block: "C",
    resident: "Arun Kumar",
    month: "December 2026",
    amount: 3000,
    paid: 0,
    dueDate: "2026-12-10",
    paidDate: "",
    status: "Pending",
    method: "",
  },
  {
    id: 8,
    flat: "D-1-001",
    block: "D",
    resident: "Anil Kumar",
    month: "December 2026",
    amount: 2500,
    paid: 2500,
    dueDate: "2026-12-10",
    paidDate: "2026-12-07",
    status: "Paid",
    method: "UPI",
  },
];

const emptyForm = {
  block: "A",
  flat: "",
  resident: "",
  month: "December 2026",
  amount: "",
  dueDate: "2026-12-10",
  paid: "0",
  status: "Pending",
};

function currency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-[#E5EEE9] text-[#245C48]",
    Pending: "bg-[#F8EEDB] text-[#98733C]",
    Partial: "bg-[#F1E8E3] text-[#91604B]",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
}

export default function MaintenancePage() {
  const [bills, setBills] = useState(initialBills);
  const [search, setSearch] = useState("");
  const [blockFilter, setBlockFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [monthFilter, setMonthFilter] = useState("December 2026");
  const [modal, setModal] = useState(null);
  const [selectedBill, setSelectedBill] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const months = [...new Set(bills.map((bill) => bill.month))];

  const filteredBills = useMemo(() => {
    return bills.filter((bill) => {
      const query = search.toLowerCase();

      return (
        (bill.flat.toLowerCase().includes(query) ||
          bill.resident.toLowerCase().includes(query)) &&
        (blockFilter === "All" || bill.block === blockFilter) &&
        (statusFilter === "All" || bill.status === statusFilter) &&
        (monthFilter === "All" || bill.month === monthFilter)
      );
    });
  }, [bills, search, blockFilter, statusFilter, monthFilter]);

  const monthlyBills = bills.filter((bill) => bill.month === monthFilter);
  const totalBilled = monthlyBills.reduce((sum, bill) => sum + bill.amount, 0);
  const totalCollected = monthlyBills.reduce((sum, bill) => sum + bill.paid, 0);
  const totalPending = totalBilled - totalCollected;
  const paidCount = monthlyBills.filter(
    (bill) => bill.status === "Paid",
  ).length;
  const pendingCount = monthlyBills.filter(
    (bill) => bill.status === "Pending",
  ).length;
  const partialCount = monthlyBills.filter(
    (bill) => bill.status === "Partial",
  ).length;

  function updateForm(field, value) {
    setForm((previous) => {
      const updated = { ...previous, [field]: value };

      if (field === "paid" || field === "amount") {
        const amount = Number(updated.amount || 0);
        const paid = Number(updated.paid || 0);
        updated.status =
          paid <= 0 ? "Pending" : paid >= amount ? "Paid" : "Partial";
      }

      return updated;
    });
  }

  function openAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModal("form");
  }

  function openEdit(bill) {
    setEditingId(bill.id);
    setForm({
      block: bill.block,
      flat: bill.flat,
      resident: bill.resident,
      month: bill.month,
      amount: String(bill.amount),
      dueDate: bill.dueDate,
      paid: String(bill.paid),
      status: bill.status,
    });
    setError("");
    setModal("form");
  }

  function saveBill(event) {
    event.preventDefault();

    const amount = Number(form.amount);
    const paid = Number(form.paid);

    if (!form.flat.trim() || !form.resident.trim()) {
      setError("Please enter flat number and resident name.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Enter a valid maintenance amount.");
      return;
    }

    if (!Number.isFinite(paid) || paid < 0 || paid > amount) {
      setError("Paid amount must be between zero and the total bill amount.");
      return;
    }

    const duplicate = bills.some(
      (bill) =>
        bill.id !== editingId &&
        bill.flat.toLowerCase() === form.flat.trim().toLowerCase() &&
        bill.month === form.month,
    );

    if (duplicate) {
      setError("A maintenance bill already exists for this flat and month.");
      return;
    }

    const status = paid === 0 ? "Pending" : paid >= amount ? "Paid" : "Partial";

    const data = {
      ...form,
      flat: form.flat.trim(),
      resident: form.resident.trim(),
      amount,
      paid,
      status,
      paidDate: paid > 0 ? new Date().toISOString().slice(0, 10) : "",
      method: paid > 0 ? "Manual Entry" : "",
    };

    if (editingId) {
      setBills((previous) =>
        previous.map((bill) =>
          bill.id === editingId ? { ...bill, ...data } : bill,
        ),
      );
    } else {
      setBills((previous) => [{ ...data, id: Date.now() }, ...previous]);
    }

    setModal(null);
    setEditingId(null);
    setForm(emptyForm);
  }

  function deleteBill(id) {
    if (!window.confirm("Delete this maintenance bill?")) return;
    setBills((previous) => previous.filter((bill) => bill.id !== id));
    setModal(null);
  }

  function openView(bill) {
    setSelectedBill(bill);
    setModal("view");
  }

  function exportCSV() {
    const rows = [
      ["Flat", "Block", "Resident", "Month", "Amount", "Paid", "Due", "Status"],
      ...filteredBills.map((bill) => [
        bill.flat,
        bill.block,
        bill.resident,
        bill.month,
        bill.amount,
        bill.paid,
        bill.dueDate,
        bill.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "maintenance-bills.csv";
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
                    item.label === "Maintenance"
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
                  Maintenance Management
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
                        item.label === "Maintenance"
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
                <h2 className="text-2xl font-bold">Maintenance Collection</h2>
                <p className="mt-1 text-sm text-[#73786F]">
                  Create bills, record payments and monitor outstanding
                  balances.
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
                  <Plus size={18} /> Create Maintenance Bill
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
                    Bills and payment entries are stored only in this
                    page&apos;s temporary state. No actual payment is collected
                    and no resident is notified. Payment gateway and Laravel API
                    integration will be added later.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <CalendarDays size={18} className="text-[#245C48]" />
                Billing Period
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
                      {month}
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
                  label: "Total Billed",
                  value: currency(totalBilled),
                  note: "Selected billing period",
                  icon: FileText,
                },
                {
                  label: "Total Collected",
                  value: currency(totalCollected),
                  note: `${paidCount} fully paid bills`,
                  icon: CheckCircle2,
                },
                {
                  label: "Outstanding Amount",
                  value: currency(totalPending),
                  note: `${pendingCount + partialCount} bills need attention`,
                  icon: Clock3,
                },
                {
                  label: "Collection Rate",
                  value: `${totalBilled ? Math.round((totalCollected / totalBilled) * 100) : 0}%`,
                  note: "Based on selected period",
                  icon: TrendingUp,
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
                    <p className="mt-4 text-2xl font-bold">{stat.value}</p>
                    <p className="mt-1 text-xs text-[#73786F]">{stat.note}</p>
                  </div>
                );
              })}
            </section>

            <section className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#73786F]">Fully Paid</p>
                  <CheckCircle2 size={19} className="text-[#245C48]" />
                </div>
                <p className="mt-2 text-2xl font-bold">{paidCount}</p>
                <p className="mt-1 text-xs text-[#73786F]">Bills settled</p>
              </div>
              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#73786F]">Partially Paid</p>
                  <IndianRupee size={19} className="text-[#91604B]" />
                </div>
                <p className="mt-2 text-2xl font-bold">{partialCount}</p>
                <p className="mt-1 text-xs text-[#73786F]">
                  Bills with remaining balance
                </p>
              </div>
              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#73786F]">Pending</p>
                  <Clock3 size={19} className="text-[#98733C]" />
                </div>
                <p className="mt-2 text-2xl font-bold">{pendingCount}</p>
                <p className="mt-1 text-xs text-[#73786F]">
                  No payment recorded
                </p>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
              <div className="border-b border-[#E9E2D5] p-5">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                  <div>
                    <h3 className="font-bold">Maintenance Bills</h3>
                    <p className="mt-1 text-xs text-[#73786F]">
                      {filteredBills.length} records found
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative sm:w-64">
                      <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                      />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search flat or resident..."
                        className="w-full rounded-xl border border-[#E9E2D5] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#245C48]"
                      />
                    </div>
                    <div className="relative">
                      <Filter
                        size={15}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                      />
                      <select
                        value={blockFilter}
                        onChange={(e) => setBlockFilter(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-[#E9E2D5] py-2.5 pl-9 pr-9 text-sm outline-none sm:w-32"
                      >
                        <option value="All">All Blocks</option>
                        {["A", "B", "C", "D"].map((block) => (
                          <option key={block} value={block}>
                            Block {block}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="relative">
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-[#E9E2D5] px-3 py-2.5 pr-9 text-sm outline-none sm:w-36"
                      >
                        <option value="All">All Status</option>
                        <option value="Paid">Paid</option>
                        <option value="Partial">Partial</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[1050px] text-left">
                  <thead className="bg-[#F8F6F0] text-xs uppercase tracking-wider text-[#73786F]">
                    <tr>
                      <th className="px-5 py-4 font-semibold">
                        Flat / Resident
                      </th>
                      <th className="px-5 py-4 font-semibold">Billing Month</th>
                      <th className="px-5 py-4 font-semibold">Bill Amount</th>
                      <th className="px-5 py-4 font-semibold">Paid</th>
                      <th className="px-5 py-4 font-semibold">Balance</th>
                      <th className="px-5 py-4 font-semibold">Due Date</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE3]">
                    {filteredBills.map((bill) => (
                      <tr
                        key={bill.id}
                        className="transition hover:bg-[#FBF8F1]/70"
                      >
                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold">{bill.flat}</p>
                          <p className="mt-1 text-xs text-[#73786F]">
                            {bill.resident}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-sm">{bill.month}</td>
                        <td className="px-5 py-4 text-sm font-semibold">
                          {currency(bill.amount)}
                        </td>
                        <td className="px-5 py-4 text-sm text-[#245C48]">
                          {currency(bill.paid)}
                        </td>
                        <td className="px-5 py-4 text-sm font-semibold text-[#91604B]">
                          {currency(bill.amount - bill.paid)}
                        </td>
                        <td className="px-5 py-4 text-sm">{bill.dueDate}</td>
                        <td className="px-5 py-4">
                          <StatusBadge status={bill.status} />
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              onClick={() => openView(bill)}
                              title="View"
                              className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                            >
                              <Eye size={17} />
                            </button>
                            <button
                              onClick={() => openEdit(bill)}
                              title="Edit"
                              className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                            >
                              <Pencil size={17} />
                            </button>
                            <button
                              onClick={() => deleteBill(bill.id)}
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
                {filteredBills.map((bill) => (
                  <div key={bill.id} className="space-y-4 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{bill.flat}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {bill.resident}
                        </p>
                      </div>
                      <StatusBadge status={bill.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#FBF8F1] p-3 text-sm">
                      <div>
                        <p className="text-xs text-[#73786F]">Bill Amount</p>
                        <p className="mt-1 font-semibold">
                          {currency(bill.amount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Paid</p>
                        <p className="mt-1 font-semibold text-[#245C48]">
                          {currency(bill.paid)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Balance</p>
                        <p className="mt-1 font-semibold text-[#91604B]">
                          {currency(bill.amount - bill.paid)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Due Date</p>
                        <p className="mt-1 font-semibold">{bill.dueDate}</p>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openView(bill)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48]"
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        onClick={() => openEdit(bill)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48]"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => deleteBill(bill.id)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#91604B]"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredBills.length === 0 && (
                <div className="px-5 py-16 text-center">
                  <Wallet size={35} className="mx-auto text-[#C5A46D]" />
                  <p className="mt-3 font-semibold">
                    No maintenance bills found
                  </p>
                  <p className="mt-1 text-sm text-[#73786F]">
                    Try changing your filters.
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
                  {editingId
                    ? "Edit Maintenance Bill"
                    : "Create Maintenance Bill"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Enter billing and payment details.
                </p>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 hover:bg-[#F8F6F0]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveBill} className="overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Block *">
                  <select
                    required
                    value={form.block}
                    onChange={(e) => updateForm("block", e.target.value)}
                    className="form-input"
                  >
                    {["A", "B", "C", "D"].map((block) => (
                      <option key={block} value={block}>
                        Block {block}
                      </option>
                    ))}
                  </select>
                </FormField>
                <FormField label="Flat Number *">
                  <input
                    required
                    value={form.flat}
                    onChange={(e) => updateForm("flat", e.target.value)}
                    placeholder="A-1-001"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Resident Name *">
                  <input
                    required
                    value={form.resident}
                    onChange={(e) => updateForm("resident", e.target.value)}
                    placeholder="Resident name"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Billing Month *">
                  <input
                    required
                    value={form.month}
                    onChange={(e) => updateForm("month", e.target.value)}
                    placeholder="December 2026"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Maintenance Amount (₹) *">
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.amount}
                    onChange={(e) => updateForm("amount", e.target.value)}
                    placeholder="2500"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Paid Amount (₹)">
                  <input
                    type="number"
                    min="0"
                    value={form.paid}
                    onChange={(e) => updateForm("paid", e.target.value)}
                    placeholder="0"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Due Date *">
                  <input
                    required
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => updateForm("dueDate", e.target.value)}
                    className="form-input"
                  />
                </FormField>
                <FormField label="Payment Status">
                  <input
                    readOnly
                    value={form.status}
                    className="form-input bg-[#F8F6F0]"
                  />
                </FormField>
              </div>

              <div className="mt-5 rounded-xl bg-[#E5EEE9] p-4">
                <p className="text-xs text-[#73786F]">Remaining Balance</p>
                <p className="mt-1 text-2xl font-bold text-[#245C48]">
                  {currency(
                    Math.max(
                      0,
                      Number(form.amount || 0) - Number(form.paid || 0),
                    ),
                  )}
                </p>
                <p className="mt-1 text-xs text-[#73786F]">
                  Calculated automatically from bill amount and paid amount.
                </p>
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
                  {editingId ? "Update Bill" : "Save Bill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === "view" && selectedBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#123D32] p-5 text-white">
              <div>
                <p className="text-xs text-white/60">Maintenance Bill</p>
                <h3 className="mt-1 text-xl font-bold">{selectedBill.flat}</h3>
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
                  <p className="text-xs text-[#73786F]">Payment Status</p>
                  <div className="mt-2">
                    <StatusBadge status={selectedBill.status} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#73786F]">Total Bill</p>
                  <p className="mt-1 text-2xl font-bold">
                    {currency(selectedBill.amount)}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Detail label="Resident" value={selectedBill.resident} />
                <Detail label="Block" value={selectedBill.block} />
                <Detail label="Billing Month" value={selectedBill.month} />
                <Detail label="Due Date" value={selectedBill.dueDate} />
                <Detail
                  label="Paid Amount"
                  value={currency(selectedBill.paid)}
                />
                <Detail
                  label="Balance"
                  value={currency(selectedBill.amount - selectedBill.paid)}
                />
                <Detail
                  label="Payment Date"
                  value={selectedBill.paidDate || "Not paid"}
                />
                <Detail
                  label="Payment Method"
                  value={selectedBill.method || "—"}
                />
              </div>
              <div className="flex justify-end border-t border-[#E9E2D5] pt-5">
                <button
                  onClick={() => openEdit(selectedBill)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white"
                >
                  <Pencil size={16} /> Edit Bill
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
