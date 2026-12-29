"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  LayoutDashboard,
  Layers3,
  Home,
  Users,
  UserRound,
  Wallet,
  Bell,
  Settings,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  ChevronDown,
  ChevronRight,
  Menu,
  MapPin,
  Mail,
  Phone,
  User,
  ShieldCheck,
  AlertCircle,
  Filter,
  Eye,
} from "lucide-react";

const initialOwners = [
  {
    id: 1,
    name: "Rahul Kumar",
    phone: "9876543210",
    email: "rahul@example.com",
    flat: "A-G-001",
    block: "Block A",
    ownership: "Primary Owner",
    status: "Active",
    joined: "12 Jan 2025",
  },
  {
    id: 2,
    name: "Suresh Reddy",
    phone: "9876543211",
    email: "suresh@example.com",
    flat: "A-G-002",
    block: "Block A",
    ownership: "Primary Owner",
    status: "Active",
    joined: "18 Feb 2025",
  },
  {
    id: 3,
    name: "Mohammed Ali",
    phone: "9876543212",
    email: "ali@example.com",
    flat: "A-1-001",
    block: "Block A",
    ownership: "Primary Owner",
    status: "Active",
    joined: "05 Mar 2025",
  },
  {
    id: 4,
    name: "Praveen Kumar",
    phone: "9876543213",
    email: "praveen@example.com",
    flat: "A-1-002",
    block: "Block A",
    ownership: "Primary Owner",
    status: "Active",
    joined: "20 Apr 2025",
  },
  {
    id: 5,
    name: "Anil Kumar",
    phone: "9876543215",
    email: "anil@example.com",
    flat: "B-G-001",
    block: "Block B",
    ownership: "Primary Owner",
    status: "Active",
    joined: "15 May 2025",
  },
  {
    id: 6,
    name: "Vijay Kumar",
    phone: "9876543216",
    email: "vijay@example.com",
    flat: "B-1-001",
    block: "Block B",
    ownership: "Primary Owner",
    status: "Active",
    joined: "10 Jun 2025",
  },
  {
    id: 7,
    name: "Kiran Kumar",
    phone: "9876543218",
    email: "kiran@example.com",
    flat: "C-G-001",
    block: "Block C",
    ownership: "Primary Owner",
    status: "Active",
    joined: "22 Jul 2025",
  },
  {
    id: 8,
    name: "Arun Kumar",
    phone: "9876543220",
    email: "arun@example.com",
    flat: "C-1-002",
    block: "Block C",
    ownership: "Primary Owner",
    status: "Inactive",
    joined: "14 Aug 2025",
  },
  {
    id: 9,
    name: "Imran Khan",
    phone: "9876543222",
    email: "imran@example.com",
    flat: "D-G-002",
    block: "Block D",
    ownership: "Primary Owner",
    status: "Active",
    joined: "09 Sep 2025",
  },
];

const blockOptions = ["Block A", "Block B", "Block C", "Block D"];

const flatOptions = [
  { number: "A-G-001", block: "Block A" },
  { number: "A-G-002", block: "Block A" },
  { number: "A-G-003", block: "Block A" },
  { number: "A-1-001", block: "Block A" },
  { number: "A-1-002", block: "Block A" },
  { number: "A-1-003", block: "Block A" },
  { number: "B-G-001", block: "Block B" },
  { number: "B-G-002", block: "Block B" },
  { number: "B-1-001", block: "Block B" },
  { number: "B-1-002", block: "Block B" },
  { number: "C-G-001", block: "Block C" },
  { number: "C-G-002", block: "Block C" },
  { number: "C-1-001", block: "Block C" },
  { number: "C-1-002", block: "Block C" },
  { number: "D-G-001", block: "Block D" },
  { number: "D-G-002", block: "Block D" },
  { number: "D-1-001", block: "Block D" },
  { number: "D-1-002", block: "Block D" },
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
    icon: Settings,
  },
  { label: "Blocks", href: "/apartment-admin/blocks", icon: Building2 },
  { label: "Floors", href: "/apartment-admin/floors", icon: Layers3 },
  { label: "Flats", href: "/apartment-admin/flats", icon: Home },
  { label: "Owners", href: "/apartment-admin/owners", icon: Users },
  { label: "Tenants", href: "/apartment-admin/tenants", icon: UserRound },
  { label: "Maintenance", href: "/apartment-admin/maintenance", icon: Wallet },
  { label: "Notices", href: "/apartment-admin/notices", icon: Bell },
];

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  block: "Block A",
  flat: "",
  ownership: "Primary Owner",
  status: "Active",
};

export default function OwnersManagementPage() {
  const [owners, setOwners] = useState(initialOwners);
  const [search, setSearch] = useState("");
  const [selectedBlock, setSelectedBlock] = useState("All Blocks");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [modalOpen, setModalOpen] = useState(false);
  const [viewOwner, setViewOwner] = useState(null);
  const [editingOwner, setEditingOwner] = useState(null);
  const [deleteOwner, setDeleteOwner] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const activeOwners = owners.filter(
    (owner) => owner.status === "Active",
  ).length;
  const inactiveOwners = owners.length - activeOwners;
  const occupiedFlats = new Set(owners.map((owner) => owner.flat)).size;
  const blockCount = new Set(owners.map((owner) => owner.block)).size;

  const filteredOwners = useMemo(() => {
    return owners.filter((owner) => {
      const value = search.toLowerCase();

      const matchesSearch =
        owner.name.toLowerCase().includes(value) ||
        owner.phone.toLowerCase().includes(value) ||
        owner.email.toLowerCase().includes(value) ||
        owner.flat.toLowerCase().includes(value);

      const matchesBlock =
        selectedBlock === "All Blocks" || owner.block === selectedBlock;

      const matchesStatus =
        selectedStatus === "All Status" || owner.status === selectedStatus;

      return matchesSearch && matchesBlock && matchesStatus;
    });
  }, [owners, search, selectedBlock, selectedStatus]);

  const availableFlats = flatOptions.filter((flat) => {
    const assignedOwner = owners.find(
      (owner) => owner.flat === flat.number && owner.id !== editingOwner?.id,
    );

    return (
      flat.block === form.block &&
      (!assignedOwner || assignedOwner.id === editingOwner?.id)
    );
  });

  function openAddModal() {
    setEditingOwner(null);
    setForm({
      ...emptyForm,
      block: selectedBlock === "All Blocks" ? "Block A" : selectedBlock,
    });
    setError("");
    setModalOpen(true);
  }

  function openEditModal(owner) {
    setEditingOwner(owner);
    setForm({
      name: owner.name,
      phone: owner.phone,
      email: owner.email,
      block: owner.block,
      flat: owner.flat,
      ownership: owner.ownership,
      status: owner.status,
    });
    setError("");
    setModalOpen(true);
  }

  function handleSave(event) {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter the owner's name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!form.flat) {
      setError("Please select a flat for this owner.");
      return;
    }

    const duplicateFlat = owners.some(
      (owner) => owner.flat === form.flat && owner.id !== editingOwner?.id,
    );

    if (duplicateFlat) {
      setError("This flat is already assigned to another owner.");
      return;
    }

    const duplicatePhone = owners.some(
      (owner) =>
        owner.phone === form.phone.trim() && owner.id !== editingOwner?.id,
    );

    if (duplicatePhone) {
      setError("This mobile number is already registered.");
      return;
    }

    const duplicateEmail = owners.some(
      (owner) =>
        owner.email.toLowerCase() === form.email.trim().toLowerCase() &&
        owner.id !== editingOwner?.id,
    );

    if (duplicateEmail) {
      setError("This email address is already registered.");
      return;
    }

    const ownerData = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      block: form.block,
      flat: form.flat,
      ownership: form.ownership,
      status: form.status,
    };

    if (editingOwner) {
      setOwners((current) =>
        current.map((owner) =>
          owner.id === editingOwner.id ? { ...owner, ...ownerData } : owner,
        ),
      );
    } else {
      setOwners((current) => [
        ...current,
        {
          id: Date.now(),
          ...ownerData,
          joined: new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        },
      ]);
    }

    setModalOpen(false);
    setForm(emptyForm);
    setError("");
  }

  function handleDelete() {
    if (!deleteOwner) return;

    setOwners((current) =>
      current.filter((owner) => owner.id !== deleteOwner.id),
    );

    setDeleteOwner(null);
  }

  function clearFilters() {
    setSearch("");
    setSelectedBlock("All Blocks");
    setSelectedStatus("All Status");
  }

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {mobileMenuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#123D32] text-white transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={22} />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight">ApartmentHub</p>
              <p className="text-[10px] uppercase tracking-[2px] text-white/55">
                Community portal
              </p>
            </div>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-white/10 px-5 py-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2px] text-white/45">
            Current community
          </p>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C5A46D]/20 text-[#E3C895]">
              <Building2 size={20} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Green Valley</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-white/55">
                <MapPin size={11} /> Nellore, Andhra Pradesh
              </p>
            </div>
            <ChevronDown size={15} className="ml-auto text-white/50" />
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
            Management
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.label === "Owners";

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  active
                    ? "bg-[#C5A46D] font-semibold text-[#123D32] shadow-lg shadow-black/10"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {active && <ChevronRight size={16} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#123D32]">
              GA
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                Green Valley Admin
              </p>
              <p className="text-xs text-white/50">Apartment Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-[270px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-4 backdrop-blur-md sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg border border-[#E9E2D5] p-2 lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div>
              <p className="text-xs text-[#73786F]">Apartment Management</p>
              <h1 className="text-lg font-bold sm:text-xl">
                Owners Management
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-2.5 text-[#73786F] hover:text-[#123D32]">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
            </button>

            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5EEE9] text-sm font-bold text-[#123D32]">
                GA
              </div>
              <div>
                <p className="text-sm font-semibold">Admin</p>
                <p className="text-[11px] text-[#73786F]">Committee</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-7 p-4 sm:p-7 lg:p-10">
          {/* Page heading */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs text-[#73786F]">
                <Link
                  href="/apartment-admin/dashboard"
                  className="hover:text-[#245C48]"
                >
                  Dashboard
                </Link>
                <ChevronRight size={13} />
                <span className="font-medium text-[#245C48]">Owners</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Apartment Owners
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#73786F]">
                Maintain owner profiles, contact information and assigned flat
                details for your community.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#123D32]/10 transition hover:bg-[#245C48]"
            >
              <Plus size={18} />
              Add New Owner
            </button>
          </div>

          {/* Demo notice */}
          <div className="flex items-start gap-3 rounded-xl border border-[#D9C9A8] bg-[#F4EEDF] px-4 py-3.5">
            <AlertCircle size={19} className="mt-0.5 shrink-0 text-[#927444]" />
            <div>
              <p className="text-sm font-semibold text-[#604D2E]">
                Demo management data
              </p>
              <p className="mt-1 text-xs leading-5 text-[#79694C]">
                Owner records are currently stored only in this page's local
                state. They are not yet synced with Flats or Tenants. Laravel
                integration will establish the shared owner-flat relationship.
              </p>
            </div>
          </div>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={Users}
              label="Total Owners"
              value={owners.length}
              note="Registered owner profiles"
              tone="green"
            />
            <StatCard
              icon={ShieldCheck}
              label="Active Owners"
              value={activeOwners}
              note="Active community profiles"
              tone="gold"
            />
            <StatCard
              icon={Home}
              label="Assigned Flats"
              value={occupiedFlats}
              note="Unique flats with owners"
              tone="sage"
            />
            <StatCard
              icon={User}
              label="Inactive Owners"
              value={inactiveOwners}
              note="Profiles requiring review"
              tone="beige"
            />
          </section>

          {/* Owner directory */}
          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="space-y-4 border-b border-[#E9E2D5] p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold">Owner Directory</h3>
                  <p className="mt-1 text-xs text-[#73786F]">
                    Showing {filteredOwners.length} of {owners.length} owners
                  </p>
                </div>
                <button
                  onClick={clearFilters}
                  className="text-left text-xs font-semibold text-[#245C48] hover:underline sm:text-right"
                >
                  Clear filters
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="relative md:col-span-1">
                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#92968E]"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search owner, flat, phone..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>

                <FilterSelect
                  value={selectedBlock}
                  onChange={setSelectedBlock}
                  options={["All Blocks", ...blockOptions]}
                />

                <FilterSelect
                  value={selectedStatus}
                  onChange={setSelectedStatus}
                  options={["All Status", "Active", "Inactive"]}
                />
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[1000px] text-left">
                <thead className="bg-[#FBF8F1] text-[11px] uppercase tracking-wider text-[#73786F]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Owner Details</th>
                    <th className="px-6 py-4 font-semibold">Contact</th>
                    <th className="px-6 py-4 font-semibold">Assigned Flat</th>
                    <th className="px-6 py-4 font-semibold">Ownership</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0ECE4]">
                  {filteredOwners.map((owner) => (
                    <tr
                      key={owner.id}
                      className="transition hover:bg-[#FBF8F1]/70"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={owner.name} />
                          <div>
                            <p className="text-sm font-bold">{owner.name}</p>
                            <p className="mt-1 text-[11px] text-[#92968E]">
                              Owner ID: #{owner.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <p className="flex items-center gap-2 text-xs font-medium">
                          <Phone size={13} className="text-[#92968E]" />
                          {owner.phone}
                        </p>
                        <p className="mt-1.5 flex items-center gap-2 text-xs text-[#73786F]">
                          <Mail size={13} className="text-[#92968E]" />
                          {owner.email}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <p className="text-sm font-bold">{owner.flat}</p>
                        <p className="mt-1 text-xs text-[#92968E]">
                          {owner.block}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-lg bg-[#F4EEDF] px-3 py-1.5 text-xs font-semibold text-[#80643A]">
                          {owner.ownership}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <OwnerStatus status={owner.status} />
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setViewOwner(owner)}
                            title="View owner"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#73786F] transition hover:bg-[#FBF8F1]"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            onClick={() => openEditModal(owner)}
                            title="Edit owner"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48] transition hover:bg-[#E5EEE9]"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => setDeleteOwner(owner)}
                            title="Delete owner"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#A35D4A] transition hover:bg-[#F8EAE5]"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="space-y-3 p-4 md:hidden">
              {filteredOwners.map((owner) => (
                <div
                  key={owner.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={owner.name} />
                      <div>
                        <p className="text-sm font-bold">{owner.name}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          Owner #{owner.id}
                        </p>
                      </div>
                    </div>
                    <OwnerStatus status={owner.status} />
                  </div>

                  <div className="mt-4 space-y-2 rounded-lg bg-[#FBF8F1] p-3">
                    <MobileDetail icon={Phone} value={owner.phone} />
                    <MobileDetail icon={Mail} value={owner.email} />
                    <MobileDetail
                      icon={Home}
                      value={`${owner.flat} · ${owner.block}`}
                    />
                  </div>

                  <div className="mt-4 flex gap-2 border-t border-[#F0ECE4] pt-3">
                    <button
                      onClick={() => setViewOwner(owner)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E9E2D5] py-2.5 text-xs font-semibold text-[#73786F]"
                    >
                      <Eye size={14} /> View
                    </button>
                    <button
                      onClick={() => openEditModal(owner)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E5EEE9] py-2.5 text-xs font-semibold text-[#245C48]"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteOwner(owner)}
                      className="flex items-center justify-center rounded-lg bg-[#F8EAE5] px-3 py-2.5 text-xs font-semibold text-[#A35D4A]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredOwners.length === 0 && (
              <div className="px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
                  <Users size={25} />
                </div>
                <h4 className="mt-4 font-semibold">No owners found</h4>
                <p className="mt-1 text-sm text-[#73786F]">
                  Try changing your search or filters.
                </p>
                <button
                  onClick={openAddModal}
                  className="mt-4 text-sm font-semibold text-[#245C48] hover:underline"
                >
                  Add your first owner
                </button>
              </div>
            )}
          </section>

          {/* Owner management note */}
          <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4EEDF] text-[#927444]">
                <ShieldCheck size={21} />
              </div>
              <div>
                <h3 className="font-bold">Owner and tenant relationship</h3>
                <p className="mt-1 text-sm leading-6 text-[#73786F]">
                  An owner remains associated with their flat even when a tenant
                  occupies it. Tenant details should be maintained separately in
                  the Tenants module. This keeps ownership records independent
                  from current occupancy.
                </p>
                <Link
                  href="/apartment-admin/tenants"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#245C48] hover:underline"
                >
                  Go to Tenants Management
                  <ChevronRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Add/Edit owner modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-bold">
                  {editingOwner ? "Edit Owner" : "Add New Owner"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Enter owner profile and flat assignment details.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-[#73786F] hover:bg-[#FBF8F1]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 p-5 sm:p-6">
              <div>
                <h4 className="mb-3 text-sm font-bold">Personal Information</h4>
                <div className="space-y-4">
                  <FormField label="Owner Full Name *">
                    <input
                      value={form.name}
                      onChange={(event) =>
                        setForm({ ...form, name: event.target.value })
                      }
                      placeholder="Enter owner's full name"
                      className="form-control"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField label="Mobile Number *">
                      <input
                        type="tel"
                        maxLength={10}
                        value={form.phone}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            phone: event.target.value.replace(/\D/g, ""),
                          })
                        }
                        placeholder="10-digit mobile number"
                        className="form-control"
                      />
                    </FormField>

                    <FormField label="Email Address *">
                      <input
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                          setForm({ ...form, email: event.target.value })
                        }
                        placeholder="owner@example.com"
                        className="form-control"
                      />
                    </FormField>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E9E2D5] pt-4">
                <h4 className="mb-3 text-sm font-bold">Flat Assignment</h4>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Select Block *">
                    <select
                      value={form.block}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          block: event.target.value,
                          flat: "",
                        })
                      }
                      className="form-control"
                    >
                      {blockOptions.map((block) => (
                        <option key={block} value={block}>
                          {block}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Select Flat *">
                    <select
                      value={form.flat}
                      onChange={(event) =>
                        setForm({ ...form, flat: event.target.value })
                      }
                      className="form-control"
                    >
                      <option value="">Choose flat</option>
                      {availableFlats.map((flat) => (
                        <option key={flat.number} value={flat.number}>
                          {flat.number}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Ownership Type">
                    <select
                      value={form.ownership}
                      onChange={(event) =>
                        setForm({ ...form, ownership: event.target.value })
                      }
                      className="form-control"
                    >
                      <option>Primary Owner</option>
                      <option>Joint Owner</option>
                      <option>Co-owner</option>
                    </select>
                  </FormField>

                  <FormField label="Profile Status">
                    <select
                      value={form.status}
                      onChange={(event) =>
                        setForm({ ...form, status: event.target.value })
                      }
                      className="form-control"
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </FormField>
                </div>

                <p className="mt-3 text-[11px] leading-5 text-[#92968E]">
                  Only flats not already assigned to another owner are shown.
                  This is a demo list and will later be loaded from the Flats
                  database.
                </p>
              </div>

              {error && (
                <p className="rounded-lg bg-[#F8EAE5] px-3 py-2.5 text-xs font-medium text-[#A35D4A]">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E2D5] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#E9E2D5] px-5 py-3 text-sm font-semibold text-[#73786F] hover:bg-[#FBF8F1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                >
                  {editingOwner ? "Update Owner" : "Save Owner"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Owner details modal */}
      {viewOwner && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Owner Profile</h3>
              <button
                onClick={() => setViewOwner(null)}
                className="rounded-lg p-2 text-[#73786F] hover:bg-[#FBF8F1]"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 flex flex-col items-center rounded-xl bg-[#FBF8F1] p-5 text-center">
              <Avatar name={viewOwner.name} large />
              <h4 className="mt-3 text-lg font-bold">{viewOwner.name}</h4>
              <p className="mt-1 text-xs text-[#73786F]">
                Owner ID: #{viewOwner.id}
              </p>
              <div className="mt-3">
                <OwnerStatus status={viewOwner.status} />
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <ProfileDetail
                icon={Phone}
                label="Mobile Number"
                value={viewOwner.phone}
              />
              <ProfileDetail
                icon={Mail}
                label="Email Address"
                value={viewOwner.email}
              />
              <ProfileDetail
                icon={Home}
                label="Assigned Flat"
                value={viewOwner.flat}
              />
              <ProfileDetail
                icon={Building2}
                label="Apartment Block"
                value={viewOwner.block}
              />
              <ProfileDetail
                icon={ShieldCheck}
                label="Ownership Type"
                value={viewOwner.ownership}
              />
              <ProfileDetail
                icon={User}
                label="Registration Date"
                value={viewOwner.joined}
              />
            </div>

            <button
              onClick={() => {
                setViewOwner(null);
                openEditModal(viewOwner);
              }}
              className="mt-6 w-full rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
            >
              Edit Owner Details
            </button>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteOwner && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EAE5] text-[#A35D4A]">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-center text-lg font-bold">
              Delete this owner?
            </h3>
            <p className="mt-2 text-center text-sm leading-6 text-[#73786F]">
              Are you sure you want to delete{" "}
              <strong className="text-[#252C28]">{deleteOwner.name}</strong>{" "}
              from the owner directory?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteOwner(null)}
                className="flex-1 rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-[#A35D4A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#8F4B3A]"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .form-control {
          width: 100%;
          border: 1px solid #e9e2d5;
          border-radius: 12px;
          background: #fbf8f1;
          padding: 12px 14px;
          font-size: 13px;
          outline: none;
          color: #252c28;
        }

        .form-control:focus {
          border-color: #245c48;
        }
      `}</style>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, note, tone }) {
  const tones = {
    green: "bg-[#E5EEE9] text-[#245C48]",
    gold: "bg-[#F4EEDF] text-[#927444]",
    sage: "bg-[#EAF0E8] text-[#526C50]",
    beige: "bg-[#F1EAE0] text-[#80643A]",
  };

  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-[#73786F]">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
          <p className="mt-1 text-[11px] text-[#92968E]">{note}</p>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function Avatar({ name, large = false }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48] ${
        large ? "h-16 w-16 text-xl" : "h-10 w-10 text-xs"
      }`}
    >
      {initials}
    </div>
  );
}

function OwnerStatus({ status }) {
  const active = status === "Active";

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-semibold ${
        active ? "bg-[#E5EEE9] text-[#245C48]" : "bg-[#F8EAE5] text-[#A35D4A]"
      }`}
    >
      {status}
    </span>
  );
}

function FilterSelect({ value, onChange, options }) {
  return (
    <div className="relative">
      <Filter
        size={16}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#73786F]"
      />
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full appearance-none rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-3 pl-10 pr-9 text-sm outline-none focus:border-[#245C48]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
      />
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[#4B514A]">
        {label}
      </label>
      {children}
    </div>
  );
}

function MobileDetail({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-2 text-xs text-[#73786F]">
      <Icon size={14} className="shrink-0 text-[#927444]" />
      <span className="break-all">{value}</span>
    </div>
  );
}

function ProfileDetail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E5EEE9] text-[#245C48]">
        <Icon size={16} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-[#92968E]">{label}</p>
        <p className="mt-1 break-all text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}
