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
  CheckCircle2,
  AlertCircle,
  SlidersHorizontal,
  ArrowUpRight,
  DoorOpen,
} from "lucide-react";

const initialFloors = [
  {
    id: 1,
    block: "Block A",
    blockCode: "A",
    name: "Ground Floor",
    code: "G",
    flats: 8,
    occupied: 7,
  },
  {
    id: 2,
    block: "Block A",
    blockCode: "A",
    name: "First Floor",
    code: "1",
    flats: 8,
    occupied: 8,
  },
  {
    id: 3,
    block: "Block A",
    blockCode: "A",
    name: "Second Floor",
    code: "2",
    flats: 8,
    occupied: 6,
  },
  {
    id: 4,
    block: "Block A",
    blockCode: "A",
    name: "Third Floor",
    code: "3",
    flats: 8,
    occupied: 5,
  },
  {
    id: 5,
    block: "Block A",
    blockCode: "A",
    name: "Fourth Floor",
    code: "4",
    flats: 8,
    occupied: 8,
  },

  {
    id: 6,
    block: "Block B",
    blockCode: "B",
    name: "Ground Floor",
    code: "G",
    flats: 8,
    occupied: 6,
  },
  {
    id: 7,
    block: "Block B",
    blockCode: "B",
    name: "First Floor",
    code: "1",
    flats: 8,
    occupied: 7,
  },
  {
    id: 8,
    block: "Block B",
    blockCode: "B",
    name: "Second Floor",
    code: "2",
    flats: 8,
    occupied: 8,
  },
  {
    id: 9,
    block: "Block B",
    blockCode: "B",
    name: "Third Floor",
    code: "3",
    flats: 8,
    occupied: 7,
  },

  {
    id: 10,
    block: "Block C",
    blockCode: "C",
    name: "Ground Floor",
    code: "G",
    flats: 8,
    occupied: 7,
  },
  {
    id: 11,
    block: "Block C",
    blockCode: "C",
    name: "First Floor",
    code: "1",
    flats: 8,
    occupied: 8,
  },
  {
    id: 12,
    block: "Block C",
    blockCode: "C",
    name: "Second Floor",
    code: "2",
    flats: 8,
    occupied: 6,
  },
  {
    id: 13,
    block: "Block C",
    blockCode: "C",
    name: "Third Floor",
    code: "3",
    flats: 8,
    occupied: 7,
  },
  {
    id: 14,
    block: "Block C",
    blockCode: "C",
    name: "Fourth Floor",
    code: "4",
    flats: 8,
    occupied: 5,
  },
  {
    id: 15,
    block: "Block C",
    blockCode: "C",
    name: "Fifth Floor",
    code: "5",
    flats: 8,
    occupied: 8,
  },

  {
    id: 16,
    block: "Block D",
    blockCode: "D",
    name: "Ground Floor",
    code: "G",
    flats: 8,
    occupied: 6,
  },
  {
    id: 17,
    block: "Block D",
    blockCode: "D",
    name: "First Floor",
    code: "1",
    flats: 8,
    occupied: 6,
  },
  {
    id: 18,
    block: "Block D",
    blockCode: "D",
    name: "Second Floor",
    code: "2",
    flats: 8,
    occupied: 6,
  },
];

const blocks = ["All Blocks", "Block A", "Block B", "Block C", "Block D"];

const emptyForm = {
  block: "Block A",
  name: "",
  code: "",
  flats: "8",
  occupied: "0",
};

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

export default function FloorsManagementPage() {
  const [floors, setFloors] = useState(initialFloors);
  const [search, setSearch] = useState("");
  const [selectedBlock, setSelectedBlock] = useState("All Blocks");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFloor, setEditingFloor] = useState(null);
  const [deleteFloor, setDeleteFloor] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const totalFlats = floors.reduce(
    (sum, floor) => sum + Number(floor.flats),
    0,
  );
  const totalOccupied = floors.reduce(
    (sum, floor) => sum + Number(floor.occupied),
    0,
  );
  const totalVacant = totalFlats - totalOccupied;

  const filteredFloors = useMemo(() => {
    return floors.filter((floor) => {
      const matchesSearch =
        floor.name.toLowerCase().includes(search.toLowerCase()) ||
        floor.block.toLowerCase().includes(search.toLowerCase()) ||
        floor.code.toLowerCase().includes(search.toLowerCase());

      const matchesBlock =
        selectedBlock === "All Blocks" || floor.block === selectedBlock;

      return matchesSearch && matchesBlock;
    });
  }, [floors, search, selectedBlock]);

  const blockSummary = blocks.slice(1).map((block) => {
    const blockFloors = floors.filter((floor) => floor.block === block);
    return {
      name: block,
      count: blockFloors.length,
      flats: blockFloors.reduce((sum, floor) => sum + Number(floor.flats), 0),
    };
  });

  function openAddModal() {
    setEditingFloor(null);
    setForm({
      ...emptyForm,
      block: selectedBlock === "All Blocks" ? "Block A" : selectedBlock,
    });
    setError("");
    setModalOpen(true);
  }

  function openEditModal(floor) {
    setEditingFloor(floor);
    setForm({
      block: floor.block,
      name: floor.name,
      code: floor.code,
      flats: String(floor.flats),
      occupied: String(floor.occupied),
    });
    setError("");
    setModalOpen(true);
  }

  function handleSave(event) {
    event.preventDefault();

    const flatCount = Number(form.flats);
    const occupiedCount = Number(form.occupied);

    if (!form.name.trim() || !form.code.trim()) {
      setError("Please enter the floor name and floor code.");
      return;
    }

    if (!Number.isInteger(flatCount) || flatCount < 1) {
      setError("Number of flats must be at least 1.");
      return;
    }

    if (
      !Number.isInteger(occupiedCount) ||
      occupiedCount < 0 ||
      occupiedCount > flatCount
    ) {
      setError("Occupied flats cannot exceed the total number of flats.");
      return;
    }

    const duplicate = floors.some(
      (floor) =>
        floor.id !== editingFloor?.id &&
        floor.block === form.block &&
        (floor.name.toLowerCase() === form.name.trim().toLowerCase() ||
          floor.code.toLowerCase() === form.code.trim().toLowerCase()),
    );

    if (duplicate) {
      setError("A floor with this name or code already exists in this block.");
      return;
    }

    if (editingFloor) {
      setFloors((current) =>
        current.map((floor) =>
          floor.id === editingFloor.id
            ? {
                ...floor,
                block: form.block,
                blockCode: form.block.replace("Block ", ""),
                name: form.name.trim(),
                code: form.code.trim(),
                flats: flatCount,
                occupied: occupiedCount,
              }
            : floor,
        ),
      );
    } else {
      setFloors((current) => [
        ...current,
        {
          id: Date.now(),
          block: form.block,
          blockCode: form.block.replace("Block ", ""),
          name: form.name.trim(),
          code: form.code.trim(),
          flats: flatCount,
          occupied: occupiedCount,
        },
      ]);
    }

    setModalOpen(false);
    setForm(emptyForm);
    setError("");
  }

  function handleDelete() {
    if (!deleteFloor) return;
    setFloors((current) =>
      current.filter((floor) => floor.id !== deleteFloor.id),
    );
    setDeleteFloor(null);
  }

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {/* Mobile overlay */}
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
            const active = item.label === "Floors";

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

      {/* Main area */}
      <main className="min-h-screen lg:ml-[270px]">
        {/* Header */}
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
                Floors Management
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
          {/* Breadcrumb and actions */}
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
                <span className="font-medium text-[#245C48]">Floors</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Floors & Levels
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#73786F]">
                Organise floors across your apartment blocks and monitor flat
                occupancy at each level.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#123D32]/10 transition hover:bg-[#245C48]"
            >
              <Plus size={18} />
              Add New Floor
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
                Changes on this page are temporary and are not yet connected to
                the Configuration or Blocks pages. Data persistence will be
                added during Laravel API integration.
              </p>
            </div>
          </div>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={Layers3}
              label="Total Floors"
              value={floors.length}
              note="Across all blocks"
              tone="green"
            />
            <StatCard
              icon={Building2}
              label="Total Blocks"
              value={new Set(floors.map((floor) => floor.block)).size}
              note="With configured floors"
              tone="gold"
            />
            <StatCard
              icon={Home}
              label="Total Flats"
              value={totalFlats}
              note="Available across floors"
              tone="sage"
            />
            <StatCard
              icon={CheckCircle2}
              label="Occupied Flats"
              value={totalOccupied}
              note={`${totalVacant} vacant flats`}
              tone="beige"
            />
          </section>

          {/* Block summary */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Block Overview</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Floor distribution by apartment block
                </p>
              </div>
              <span className="hidden rounded-lg bg-[#E5EEE9] px-3 py-1.5 text-xs font-semibold text-[#245C48] sm:inline-flex">
                {blockSummary.length} Blocks
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {blockSummary.map((block) => (
                <button
                  key={block.name}
                  onClick={() => setSelectedBlock(block.name)}
                  className={`rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                    selectedBlock === block.name
                      ? "border-[#245C48] bg-[#E5EEE9]"
                      : "border-[#E9E2D5] bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32] text-[#E3C895]">
                      <Building2 size={21} />
                    </div>
                    <ArrowUpRight size={17} className="text-[#73786F]" />
                  </div>
                  <h4 className="mt-4 font-bold">{block.name}</h4>
                  <div className="mt-3 flex items-center justify-between text-xs text-[#73786F]">
                    <span>{block.count} Floors</span>
                    <span>{block.flats} Flats</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Floor list */}
          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-[#E9E2D5] p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold">All Floors</h3>
                  <p className="mt-1 text-xs text-[#73786F]">
                    {filteredFloors.length} floor records found
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedBlock("All Blocks");
                    setSearch("");
                  }}
                  className="text-left text-xs font-semibold text-[#245C48] hover:underline sm:text-right"
                >
                  Clear filters
                </button>
              </div>

              <div className="flex flex-col gap-3 md:flex-row">
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#92968E]"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search floor name, code or block..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#245C48]"
                  />
                </div>
                <div className="relative md:w-52">
                  <SlidersHorizontal
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#73786F]"
                  />
                  <select
                    value={selectedBlock}
                    onChange={(event) => setSelectedBlock(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-3 pl-10 pr-9 text-sm outline-none focus:border-[#245C48]"
                  >
                    {blocks.map((block) => (
                      <option key={block} value={block}>
                        {block}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                  />
                </div>
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#FBF8F1] text-[11px] uppercase tracking-wider text-[#73786F]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Floor</th>
                    <th className="px-6 py-4 font-semibold">Block</th>
                    <th className="px-6 py-4 font-semibold">Floor Code</th>
                    <th className="px-6 py-4 font-semibold">Total Flats</th>
                    <th className="px-6 py-4 font-semibold">Occupancy</th>
                    <th className="px-6 py-4 font-semibold">Vacant</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE4]">
                  {filteredFloors.map((floor) => {
                    const vacant = Number(floor.flats) - Number(floor.occupied);
                    const percentage = floor.flats
                      ? Math.round((floor.occupied / floor.flats) * 100)
                      : 0;

                    return (
                      <tr
                        key={floor.id}
                        className="transition hover:bg-[#FBF8F1]/70"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                              <Layers3 size={19} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold">
                                {floor.name}
                              </p>
                              <p className="mt-1 text-[11px] text-[#92968E]">
                                {floor.blockCode}-{floor.code}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="rounded-lg bg-[#F4EEDF] px-3 py-1.5 text-xs font-semibold text-[#80643A]">
                            {floor.block}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium">
                          {floor.code}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold">
                          {floor.flats}
                        </td>
                        <td className="px-6 py-4">
                          <div className="w-32">
                            <div className="mb-1.5 flex justify-between text-[11px]">
                              <span className="font-semibold text-[#245C48]">
                                {percentage}%
                              </span>
                              <span className="text-[#92968E]">
                                {floor.occupied}/{floor.flats}
                              </span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-[#E9E2D5]">
                              <div
                                className="h-full rounded-full bg-[#245C48]"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-sm font-semibold ${vacant > 0 ? "text-[#927444]" : "text-[#245C48]"}`}
                          >
                            {vacant}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => openEditModal(floor)}
                              title="Edit floor"
                              className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48] transition hover:bg-[#E5EEE9]"
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              onClick={() => setDeleteFloor(floor)}
                              title="Delete floor"
                              className="rounded-lg border border-[#E9E2D5] p-2 text-[#A35D4A] transition hover:bg-[#F8EAE5]"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="space-y-3 p-4 md:hidden">
              {filteredFloors.map((floor) => {
                const vacant = floor.flats - floor.occupied;
                const percentage = floor.flats
                  ? Math.round((floor.occupied / floor.flats) * 100)
                  : 0;

                return (
                  <div
                    key={floor.id}
                    className="rounded-xl border border-[#E9E2D5] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                          <Layers3 size={19} />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{floor.name}</p>
                          <p className="mt-1 text-xs text-[#73786F]">
                            {floor.block}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-lg bg-[#F4EEDF] px-2.5 py-1 text-xs font-semibold text-[#80643A]">
                        {floor.code}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <MiniStat label="Total" value={floor.flats} />
                      <MiniStat label="Occupied" value={floor.occupied} />
                      <MiniStat label="Vacant" value={vacant} />
                    </div>

                    <div className="mt-4">
                      <div className="mb-1.5 flex justify-between text-xs">
                        <span className="text-[#73786F]">Occupancy</span>
                        <span className="font-semibold text-[#245C48]">
                          {percentage}%
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-[#E9E2D5]">
                        <div
                          className="h-full rounded-full bg-[#245C48]"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2 border-t border-[#F0ECE4] pt-3">
                      <button
                        onClick={() => openEditModal(floor)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E5EEE9] py-2.5 text-xs font-semibold text-[#245C48]"
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      <button
                        onClick={() => setDeleteFloor(floor)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F8EAE5] py-2.5 text-xs font-semibold text-[#A35D4A]"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredFloors.length === 0 && (
              <div className="px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
                  <Layers3 size={25} />
                </div>
                <h4 className="mt-4 font-semibold">No floors found</h4>
                <p className="mt-1 text-sm text-[#73786F]">
                  Try changing your search or block filter.
                </p>
                <button
                  onClick={openAddModal}
                  className="mt-4 text-sm font-semibold text-[#245C48] hover:underline"
                >
                  Add your first floor
                </button>
              </div>
            )}
          </section>

          {/* Floor naming information */}
          <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4EEDF] text-[#927444]">
                <DoorOpen size={21} />
              </div>
              <div>
                <h3 className="font-bold">Floor numbering guide</h3>
                <p className="mt-1 text-sm leading-6 text-[#73786F]">
                  You can use your apartment's own floor naming convention. For
                  example, Ground Floor can use code G, First Floor can use code
                  1, and Second Floor can use code 2. These codes can later help
                  generate flat numbers such as A-G-001 and A-1-001.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Add/Edit modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-bold">
                  {editingFloor ? "Edit Floor" : "Add New Floor"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Enter the floor information below.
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
                <label className="mb-2 block text-xs font-semibold text-[#4B514A]">
                  Select Block *
                </label>
                <select
                  value={form.block}
                  onChange={(event) =>
                    setForm({ ...form, block: event.target.value })
                  }
                  className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                >
                  {blocks.slice(1).map((block) => (
                    <option key={block} value={block}>
                      {block}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#4B514A]">
                  Floor Name *
                </label>
                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Example: First Floor"
                  className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#4B514A]">
                  Floor Code *
                </label>
                <input
                  value={form.code}
                  onChange={(event) =>
                    setForm({ ...form, code: event.target.value })
                  }
                  placeholder="Example: 1 or G"
                  className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                />
                <p className="mt-1.5 text-[11px] text-[#92968E]">
                  This code can be used when generating flat numbers.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#4B514A]">
                    Total Flats *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.flats}
                    onChange={(event) =>
                      setForm({ ...form, flats: event.target.value })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#4B514A]">
                    Occupied Flats
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.occupied}
                    onChange={(event) =>
                      setForm({ ...form, occupied: event.target.value })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>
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
                  {editingFloor ? "Update Floor" : "Save Floor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteFloor && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EAE5] text-[#A35D4A]">
              <Trash2 size={22} />
            </div>
            <h3 className="mt-4 text-center text-lg font-bold">
              Delete this floor?
            </h3>
            <p className="mt-2 text-center text-sm leading-6 text-[#73786F]">
              Are you sure you want to delete{" "}
              <strong className="text-[#252C28]">{deleteFloor.name}</strong>{" "}
              from {deleteFloor.block}? This action cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteFloor(null)}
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

function MiniStat({ label, value }) {
  return (
    <div className="rounded-lg bg-[#FBF8F1] p-2.5">
      <p className="text-[10px] text-[#92968E]">{label}</p>
      <p className="mt-1 text-sm font-bold">{value}</p>
    </div>
  );
}
