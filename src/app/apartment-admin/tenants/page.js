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
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  IndianRupee,
  ChevronDown,
  Menu,
  Home,
  CheckCircle2,
  Clock3,
  UserX,
  FileText,
  AlertCircle,
} from "lucide-react";

const initialTenants = [
  {
    id: 1,
    name: "Karthik Reddy",
    phone: "9876543210",
    email: "karthik@gmail.com",
    block: "A",
    flat: "A-1-001",
    owner: "Rahul Kumar",
    rent: 15000,
    deposit: 50000,
    leaseStart: "2026-01-01",
    leaseEnd: "2026-12-31",
    status: "Active",
  },
  {
    id: 2,
    name: "Mohammed Sameer",
    phone: "9876543211",
    email: "sameer@gmail.com",
    block: "A",
    flat: "A-2-003",
    owner: "Suresh Reddy",
    rent: 18000,
    deposit: 60000,
    leaseStart: "2026-03-01",
    leaseEnd: "2027-02-28",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Sharma",
    phone: "9876543212",
    email: "priya@gmail.com",
    block: "B",
    flat: "B-1-002",
    owner: "Mohammed Ali",
    rent: 12000,
    deposit: 40000,
    leaseStart: "2025-08-01",
    leaseEnd: "2026-07-31",
    status: "Notice Period",
  },
  {
    id: 4,
    name: "Arun Kumar",
    phone: "9876543213",
    email: "arun@gmail.com",
    block: "C",
    flat: "C-2-004",
    owner: "Praveen Kumar",
    rent: 20000,
    deposit: 80000,
    leaseStart: "2026-06-01",
    leaseEnd: "2027-05-31",
    status: "Active",
  },
  {
    id: 5,
    name: "Imran Ahmed",
    phone: "9876543214",
    email: "imran@gmail.com",
    block: "D",
    flat: "D-1-001",
    owner: "Anil Kumar",
    rent: 14000,
    deposit: 45000,
    leaseStart: "2025-01-01",
    leaseEnd: "2025-12-31",
    status: "Vacated",
  },
];

const owners = [
  { name: "Rahul Kumar", block: "A", flat: "A-1-001" },
  { name: "Suresh Reddy", block: "A", flat: "A-2-003" },
  { name: "Mohammed Ali", block: "B", flat: "B-1-002" },
  { name: "Praveen Kumar", block: "C", flat: "C-2-004" },
  { name: "Anil Kumar", block: "D", flat: "D-1-001" },
  { name: "Vijay Kumar", block: "B", flat: "B-2-001" },
  { name: "Kiran Kumar", block: "C", flat: "C-1-003" },
];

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

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  block: "",
  flat: "",
  owner: "",
  rent: "",
  deposit: "",
  leaseStart: "",
  leaseEnd: "",
  status: "Active",
};

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function formatDate(value) {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-[#E5EEE9] text-[#245C48]",
    "Notice Period": "bg-[#F8EEDB] text-[#98733C]",
    Vacated: "bg-[#F1E8E3] text-[#91604B]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
}

export default function TenantsPage() {
  const [tenants, setTenants] = useState(initialTenants);
  const [search, setSearch] = useState("");
  const [blockFilter, setBlockFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [selectedTenant, setSelectedTenant] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");

  const filteredTenants = useMemo(() => {
    return tenants.filter((tenant) => {
      const query = search.toLowerCase();

      const matchesSearch =
        tenant.name.toLowerCase().includes(query) ||
        tenant.phone.includes(query) ||
        tenant.email.toLowerCase().includes(query) ||
        tenant.flat.toLowerCase().includes(query) ||
        tenant.owner.toLowerCase().includes(query);

      const matchesBlock =
        blockFilter === "All" || tenant.block === blockFilter;

      const matchesStatus =
        statusFilter === "All" || tenant.status === statusFilter;

      return matchesSearch && matchesBlock && matchesStatus;
    });
  }, [tenants, search, blockFilter, statusFilter]);

  const activeCount = tenants.filter((t) => t.status === "Active").length;
  const noticeCount = tenants.filter(
    (t) => t.status === "Notice Period",
  ).length;
  const vacatedCount = tenants.filter((t) => t.status === "Vacated").length;
  const totalRent = tenants
    .filter((t) => t.status === "Active")
    .reduce((sum, t) => sum + Number(t.rent || 0), 0);

  const availableOwners = owners.filter(
    (owner) =>
      !tenants.some(
        (tenant) =>
          tenant.block === owner.block &&
          tenant.flat === owner.flat &&
          tenant.id !== editingId &&
          tenant.status !== "Vacated",
      ),
  );

  const availableFlats = availableOwners.filter(
    (owner) => !form.block || owner.block === form.block,
  );

  function updateForm(field, value) {
    setForm((previous) => {
      const updated = { ...previous, [field]: value };

      if (field === "block") {
        updated.flat = "";
        updated.owner = "";
      }

      if (field === "flat") {
        const matchedOwner = owners.find(
          (owner) => owner.flat === value && owner.block === updated.block,
        );
        updated.owner = matchedOwner?.name || "";
      }

      return updated;
    });
  }

  function openAddModal() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModal("form");
  }

  function openEditModal(tenant) {
    setEditingId(tenant.id);
    setForm({
      name: tenant.name,
      phone: tenant.phone,
      email: tenant.email,
      block: tenant.block,
      flat: tenant.flat,
      owner: tenant.owner,
      rent: String(tenant.rent),
      deposit: String(tenant.deposit),
      leaseStart: tenant.leaseStart,
      leaseEnd: tenant.leaseEnd,
      status: tenant.status,
    });
    setError("");
    setModal("form");
  }

  function saveTenant(event) {
    event.preventDefault();
    setError("");

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (form.leaseEnd < form.leaseStart) {
      setError("Lease end date cannot be earlier than lease start date.");
      return;
    }

    const duplicatePhone = tenants.some(
      (tenant) => tenant.phone === form.phone && tenant.id !== editingId,
    );

    if (duplicatePhone) {
      setError("This mobile number is already registered.");
      return;
    }

    const duplicateFlat = tenants.some(
      (tenant) =>
        tenant.block === form.block &&
        tenant.flat === form.flat &&
        tenant.id !== editingId &&
        tenant.status !== "Vacated" &&
        form.status !== "Vacated",
    );

    if (duplicateFlat) {
      setError("This flat already has an active tenant.");
      return;
    }

    if (!form.owner) {
      setError("Please select an owner and assigned flat.");
      return;
    }

    const tenantData = {
      ...form,
      rent: Number(form.rent),
      deposit: Number(form.deposit),
    };

    if (editingId) {
      setTenants((previous) =>
        previous.map((tenant) =>
          tenant.id === editingId ? { ...tenant, ...tenantData } : tenant,
        ),
      );
    } else {
      setTenants((previous) => [
        { ...tenantData, id: Date.now() },
        ...previous,
      ]);
    }

    setModal(null);
    setForm(emptyForm);
    setEditingId(null);
  }

  function deleteTenant(id) {
    if (
      !window.confirm("Are you sure you want to delete this tenant record?")
    ) {
      return;
    }

    setTenants((previous) => previous.filter((tenant) => tenant.id !== id));
    setModal(null);
  }

  function openView(tenant) {
    setSelectedTenant(tenant);
    setModal("view");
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
              const active = item.label === "Tenants";

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                    active
                      ? "bg-[#C5A46D] font-semibold text-[#123D32]"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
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
                  Tenants Management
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
                        item.label === "Tenants"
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
                <h2 className="text-2xl font-bold">Tenant Directory</h2>
                <p className="mt-1 text-sm text-[#73786F]">
                  Manage tenant details, rental agreements and occupancy.
                </p>
              </div>
              <button
                onClick={openAddModal}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245C48]"
              >
                <Plus size={18} /> Add New Tenant
              </button>
            </div>

            <div className="rounded-xl border border-[#E9E2D5] bg-[#F8EEDB] p-4">
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-[#98733C]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#765C34]">
                    Demo tenant records
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#806D4E]">
                    These records are stored only in this page&apos;s temporary
                    frontend state. They are not connected to the Owners, Flats
                    or Configuration pages yet. Laravel API integration will
                    connect these records later.
                  </p>
                </div>
              </div>
            </div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: "Total Tenants",
                  value: tenants.length,
                  icon: Users,
                  note: "All tenant records",
                },
                {
                  label: "Active Tenants",
                  value: activeCount,
                  icon: CheckCircle2,
                  note: "Currently occupied",
                },
                {
                  label: "Notice Period",
                  value: noticeCount,
                  icon: Clock3,
                  note: "Preparing to vacate",
                },
                {
                  label: "Monthly Rent",
                  value: formatCurrency(totalRent),
                  icon: IndianRupee,
                  note: "Active tenants only",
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
                  <p className="text-sm text-[#73786F]">Vacated Tenants</p>
                  <UserX size={19} className="text-[#91604B]" />
                </div>
                <p className="mt-2 text-xl font-bold">{vacatedCount}</p>
              </div>
              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#73786F]">
                    Total Security Deposits
                  </p>
                  <Wallet size={19} className="text-[#245C48]" />
                </div>
                <p className="mt-2 text-xl font-bold">
                  {formatCurrency(
                    tenants.reduce((sum, t) => sum + Number(t.deposit || 0), 0),
                  )}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#73786F]">Active Monthly Rent</p>
                  <IndianRupee size={19} className="text-[#245C48]" />
                </div>
                <p className="mt-2 text-xl font-bold">
                  {formatCurrency(totalRent)}
                </p>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
              <div className="border-b border-[#E9E2D5] p-5">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                  <div>
                    <h3 className="font-bold">All Tenants</h3>
                    <p className="mt-1 text-xs text-[#73786F]">
                      {filteredTenants.length} tenant records found
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative min-w-0 sm:w-64">
                      <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                      />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search tenants..."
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
                        className="w-full appearance-none rounded-xl border border-[#E9E2D5] py-2.5 pl-9 pr-9 text-sm outline-none focus:border-[#245C48] sm:w-32"
                      >
                        <option value="All">All Blocks</option>
                        {["A", "B", "C", "D"].map((block) => (
                          <option key={block} value={block}>
                            Block {block}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={14}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                      />
                    </div>

                    <div className="relative">
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-[#E9E2D5] px-3 py-2.5 pr-9 text-sm outline-none focus:border-[#245C48] sm:w-40"
                      >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Notice Period">Notice Period</option>
                        <option value="Vacated">Vacated</option>
                      </select>
                      <ChevronDown
                        size={14}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[1050px] text-left">
                  <thead className="bg-[#F8F6F0] text-xs uppercase tracking-wider text-[#73786F]">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Tenant</th>
                      <th className="px-5 py-4 font-semibold">Flat Details</th>
                      <th className="px-5 py-4 font-semibold">Owner</th>
                      <th className="px-5 py-4 font-semibold">Monthly Rent</th>
                      <th className="px-5 py-4 font-semibold">Lease End</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE3]">
                    {filteredTenants.map((tenant) => (
                      <tr
                        key={tenant.id}
                        className="transition hover:bg-[#FBF8F1]/70"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                              {tenant.name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-semibold">
                                {tenant.name}
                              </p>
                              <p className="mt-1 text-xs text-[#73786F]">
                                {tenant.phone}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold">
                            Block {tenant.block}
                          </p>
                          <p className="mt-1 text-xs text-[#73786F]">
                            {tenant.flat}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-sm">{tenant.owner}</td>
                        <td className="px-5 py-4 text-sm font-semibold">
                          {formatCurrency(tenant.rent)}
                        </td>
                        <td className="px-5 py-4 text-sm">
                          {formatDate(tenant.leaseEnd)}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={tenant.status} />
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              onClick={() => openView(tenant)}
                              className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                              title="View"
                            >
                              <Eye size={17} />
                            </button>
                            <button
                              onClick={() => openEditModal(tenant)}
                              className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                              title="Edit"
                            >
                              <Pencil size={17} />
                            </button>
                            <button
                              onClick={() => deleteTenant(tenant.id)}
                              className="rounded-lg p-2 text-[#91604B] hover:bg-[#F1E8E3]"
                              title="Delete"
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
                {filteredTenants.map((tenant) => (
                  <div key={tenant.id} className="space-y-4 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                          {tenant.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold">{tenant.name}</p>
                          <p className="text-xs text-[#73786F]">
                            {tenant.phone}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={tenant.status} />
                    </div>

                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#FBF8F1] p-3 text-sm">
                      <div>
                        <p className="text-xs text-[#73786F]">Flat</p>
                        <p className="mt-1 font-semibold">{tenant.flat}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Owner</p>
                        <p className="mt-1 font-semibold">{tenant.owner}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Monthly Rent</p>
                        <p className="mt-1 font-semibold">
                          {formatCurrency(tenant.rent)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#73786F]">Lease End</p>
                        <p className="mt-1 font-semibold">
                          {formatDate(tenant.leaseEnd)}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openView(tenant)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48]"
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        onClick={() => openEditModal(tenant)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48]"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => deleteTenant(tenant.id)}
                        className="rounded-lg border border-[#E9E2D5] p-2 text-[#91604B]"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredTenants.length === 0 && (
                <div className="px-5 py-16 text-center">
                  <Users size={35} className="mx-auto text-[#C5A46D]" />
                  <p className="mt-3 font-semibold">No tenants found</p>
                  <p className="mt-1 text-sm text-[#73786F]">
                    Try changing your search or filters.
                  </p>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>

      {modal === "form" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5 sm:px-7">
              <div>
                <h3 className="text-lg font-bold">
                  {editingId ? "Edit Tenant" : "Add New Tenant"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Enter tenant and rental agreement details.
                </p>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 hover:bg-[#F8F6F0]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveTenant} className="overflow-y-auto p-5 sm:p-7">
              <div className="space-y-6">
                <div>
                  <h4 className="mb-4 text-sm font-bold text-[#245C48]">
                    Personal Information
                  </h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Tenant Name *">
                      <input
                        required
                        value={form.name}
                        onChange={(e) => updateForm("name", e.target.value)}
                        placeholder="Enter full name"
                        className="form-input"
                      />
                    </FormField>
                    <FormField label="Mobile Number *">
                      <input
                        required
                        maxLength={10}
                        value={form.phone}
                        onChange={(e) =>
                          updateForm("phone", e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="10-digit mobile number"
                        className="form-input"
                      />
                    </FormField>
                    <FormField label="Email Address">
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateForm("email", e.target.value)}
                        placeholder="tenant@email.com"
                        className="form-input"
                      />
                    </FormField>
                  </div>
                </div>

                <div className="border-t border-[#F0ECE3] pt-5">
                  <h4 className="mb-4 text-sm font-bold text-[#245C48]">
                    Flat & Owner Information
                  </h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Block *">
                      <select
                        required
                        value={form.block}
                        onChange={(e) => updateForm("block", e.target.value)}
                        className="form-input"
                      >
                        <option value="">Select block</option>
                        {["A", "B", "C", "D"].map((block) => (
                          <option key={block} value={block}>
                            Block {block}
                          </option>
                        ))}
                      </select>
                    </FormField>
                    <FormField label="Assigned Flat *">
                      <select
                        required
                        value={form.flat}
                        onChange={(e) => updateForm("flat", e.target.value)}
                        className="form-input"
                      >
                        <option value="">Select available flat</option>
                        {availableFlats.map((owner) => (
                          <option key={owner.flat} value={owner.flat}>
                            {owner.flat}
                          </option>
                        ))}
                        {editingId &&
                          form.flat &&
                          !availableFlats.some((o) => o.flat === form.flat) && (
                            <option value={form.flat}>{form.flat}</option>
                          )}
                      </select>
                    </FormField>
                    <FormField label="Flat Owner *">
                      <input
                        readOnly
                        required
                        value={form.owner}
                        placeholder="Select flat to load owner"
                        className="form-input bg-[#F8F6F0]"
                      />
                    </FormField>
                    <div className="rounded-xl bg-[#F8F6F0] p-3 text-xs leading-5 text-[#73786F]">
                      The owner reference is shown from the demo owner list. In
                      the live system, this will load from the registered flat
                      ownership record.
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#F0ECE3] pt-5">
                  <h4 className="mb-4 text-sm font-bold text-[#245C48]">
                    Rental Agreement
                  </h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Monthly Rent (₹) *">
                      <input
                        required
                        min="0"
                        type="number"
                        value={form.rent}
                        onChange={(e) => updateForm("rent", e.target.value)}
                        placeholder="15000"
                        className="form-input"
                      />
                    </FormField>
                    <FormField label="Security Deposit (₹)">
                      <input
                        min="0"
                        type="number"
                        value={form.deposit}
                        onChange={(e) => updateForm("deposit", e.target.value)}
                        placeholder="50000"
                        className="form-input"
                      />
                    </FormField>
                    <FormField label="Lease Start Date *">
                      <input
                        required
                        type="date"
                        value={form.leaseStart}
                        onChange={(e) =>
                          updateForm("leaseStart", e.target.value)
                        }
                        className="form-input"
                      />
                    </FormField>
                    <FormField label="Lease End Date *">
                      <input
                        required
                        type="date"
                        min={form.leaseStart || undefined}
                        value={form.leaseEnd}
                        onChange={(e) => updateForm("leaseEnd", e.target.value)}
                        className="form-input"
                      />
                    </FormField>
                    <FormField label="Tenant Status">
                      <select
                        value={form.status}
                        onChange={(e) => updateForm("status", e.target.value)}
                        className="form-input"
                      >
                        <option>Active</option>
                        <option>Notice Period</option>
                        <option>Vacated</option>
                      </select>
                    </FormField>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-5 rounded-xl bg-[#F1E8E3] p-3 text-sm text-[#91604B]">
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
                  {editingId ? "Update Tenant" : "Save Tenant"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === "view" && selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#123D32] p-5 text-white">
              <div>
                <p className="text-xs text-white/60">Tenant Profile</p>
                <h3 className="mt-1 text-xl font-bold">
                  {selectedTenant.name}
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
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#73786F]">Tenant Status</p>
                  <div className="mt-2">
                    <StatusBadge status={selectedTenant.status} />
                  </div>
                </div>
                <div className="rounded-xl bg-[#E5EEE9] px-4 py-3 text-right">
                  <p className="text-xs text-[#73786F]">Monthly Rent</p>
                  <p className="mt-1 text-xl font-bold text-[#245C48]">
                    {formatCurrency(selectedTenant.rent)}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <DetailItem
                  icon={Phone}
                  label="Mobile Number"
                  value={selectedTenant.phone}
                />
                <DetailItem
                  icon={Mail}
                  label="Email Address"
                  value={selectedTenant.email || "Not provided"}
                />
                <DetailItem
                  icon={Home}
                  label="Assigned Flat"
                  value={`Block ${selectedTenant.block} · ${selectedTenant.flat}`}
                />
                <DetailItem
                  icon={UserRound}
                  label="Flat Owner"
                  value={selectedTenant.owner}
                />
                <DetailItem
                  icon={Wallet}
                  label="Security Deposit"
                  value={formatCurrency(selectedTenant.deposit)}
                />
                <DetailItem
                  icon={CalendarDays}
                  label="Lease Start"
                  value={formatDate(selectedTenant.leaseStart)}
                />
                <DetailItem
                  icon={CalendarDays}
                  label="Lease End"
                  value={formatDate(selectedTenant.leaseEnd)}
                />
                <DetailItem
                  icon={FileText}
                  label="Agreement"
                  value="Rental agreement details"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-[#E9E2D5] pt-5">
                <button
                  onClick={() => openEditModal(selectedTenant)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white"
                >
                  <Pencil size={16} /> Edit Tenant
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

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-[#E5EEE9] p-2 text-[#245C48]">
        <Icon size={17} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[#73786F]">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold">{value || "—"}</p>
      </div>
    </div>
  );
}
