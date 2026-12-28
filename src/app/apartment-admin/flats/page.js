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
  BedDouble,
  Car,
  Square,
  Phone,
  User,
} from "lucide-react";

const initialFlats = [
  {
    id: 1,
    block: "Block A",
    floor: "Ground Floor",
    number: "A-G-001",
    type: "2 BHK",
    area: 1050,
    status: "Owner Occupied",
    owner: "Rahul Kumar",
    phone: "9876543210",
  },
  {
    id: 2,
    block: "Block A",
    floor: "Ground Floor",
    number: "A-G-002",
    type: "3 BHK",
    area: 1450,
    status: "Tenant Occupied",
    owner: "Suresh Reddy",
    phone: "9876543211",
  },
  {
    id: 3,
    block: "Block A",
    floor: "Ground Floor",
    number: "A-G-003",
    type: "2 BHK",
    area: 1100,
    status: "Vacant",
    owner: "—",
    phone: "—",
  },
  {
    id: 4,
    block: "Block A",
    floor: "First Floor",
    number: "A-1-001",
    type: "3 BHK",
    area: 1500,
    status: "Owner Occupied",
    owner: "Mohammed Ali",
    phone: "9876543212",
  },
  {
    id: 5,
    block: "Block A",
    floor: "First Floor",
    number: "A-1-002",
    type: "2 BHK",
    area: 1050,
    status: "Tenant Occupied",
    owner: "Praveen Kumar",
    phone: "9876543213",
  },
  {
    id: 6,
    block: "Block A",
    floor: "First Floor",
    number: "A-1-003",
    type: "3 BHK",
    area: 1450,
    status: "Under Maintenance",
    owner: "Ramesh Babu",
    phone: "9876543214",
  },

  {
    id: 7,
    block: "Block B",
    floor: "Ground Floor",
    number: "B-G-001",
    type: "2 BHK",
    area: 1100,
    status: "Owner Occupied",
    owner: "Anil Kumar",
    phone: "9876543215",
  },
  {
    id: 8,
    block: "Block B",
    floor: "Ground Floor",
    number: "B-G-002",
    type: "3 BHK",
    area: 1500,
    status: "Vacant",
    owner: "—",
    phone: "—",
  },
  {
    id: 9,
    block: "Block B",
    floor: "First Floor",
    number: "B-1-001",
    type: "2 BHK",
    area: 1050,
    status: "Tenant Occupied",
    owner: "Vijay Kumar",
    phone: "9876543216",
  },
  {
    id: 10,
    block: "Block B",
    floor: "First Floor",
    number: "B-1-002",
    type: "3 BHK",
    area: 1450,
    status: "Owner Occupied",
    owner: "Naveen Reddy",
    phone: "9876543217",
  },

  {
    id: 11,
    block: "Block C",
    floor: "Ground Floor",
    number: "C-G-001",
    type: "2 BHK",
    area: 1050,
    status: "Owner Occupied",
    owner: "Kiran Kumar",
    phone: "9876543218",
  },
  {
    id: 12,
    block: "Block C",
    floor: "Ground Floor",
    number: "C-G-002",
    type: "3 BHK",
    area: 1500,
    status: "Tenant Occupied",
    owner: "Srikanth",
    phone: "9876543219",
  },
  {
    id: 13,
    block: "Block C",
    floor: "First Floor",
    number: "C-1-001",
    type: "2 BHK",
    area: 1100,
    status: "Vacant",
    owner: "—",
    phone: "—",
  },
  {
    id: 14,
    block: "Block C",
    floor: "First Floor",
    number: "C-1-002",
    type: "3 BHK",
    area: 1450,
    status: "Owner Occupied",
    owner: "Arun Kumar",
    phone: "9876543220",
  },

  {
    id: 15,
    block: "Block D",
    floor: "Ground Floor",
    number: "D-G-001",
    type: "2 BHK",
    area: 1050,
    status: "Tenant Occupied",
    owner: "Ravi Teja",
    phone: "9876543221",
  },
  {
    id: 16,
    block: "Block D",
    floor: "Ground Floor",
    number: "D-G-002",
    type: "3 BHK",
    area: 1500,
    status: "Owner Occupied",
    owner: "Imran Khan",
    phone: "9876543222",
  },
  {
    id: 17,
    block: "Block D",
    floor: "First Floor",
    number: "D-1-001",
    type: "2 BHK",
    area: 1100,
    status: "Under Maintenance",
    owner: "Sathish",
    phone: "9876543223",
  },
  {
    id: 18,
    block: "Block D",
    floor: "First Floor",
    number: "D-1-002",
    type: "3 BHK",
    area: 1450,
    status: "Vacant",
    owner: "—",
    phone: "—",
  },
];

const blockOptions = ["All Blocks", "Block A", "Block B", "Block C", "Block D"];
const statusOptions = [
  "All Status",
  "Owner Occupied",
  "Tenant Occupied",
  "Vacant",
  "Under Maintenance",
];

const floorOptions = [
  "Ground Floor",
  "First Floor",
  "Second Floor",
  "Third Floor",
  "Fourth Floor",
  "Fifth Floor",
];

const emptyForm = {
  block: "Block A",
  floor: "Ground Floor",
  number: "",
  type: "2 BHK",
  area: "1050",
  status: "Vacant",
  owner: "",
  phone: "",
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

export default function FlatsManagementPage() {
  const [flats, setFlats] = useState(initialFlats);
  const [search, setSearch] = useState("");
  const [selectedBlock, setSelectedBlock] = useState("All Blocks");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedType, setSelectedType] = useState("All Types");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFlat, setEditingFlat] = useState(null);
  const [deleteFlat, setDeleteFlat] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const totalFlats = flats.length;
  const ownerOccupied = flats.filter(
    (flat) => flat.status === "Owner Occupied",
  ).length;
  const tenantOccupied = flats.filter(
    (flat) => flat.status === "Tenant Occupied",
  ).length;
  const vacantFlats = flats.filter((flat) => flat.status === "Vacant").length;
  const maintenanceFlats = flats.filter(
    (flat) => flat.status === "Under Maintenance",
  ).length;

  const occupiedFlats = ownerOccupied + tenantOccupied;
  const occupancyPercentage = totalFlats
    ? Math.round((occupiedFlats / totalFlats) * 100)
    : 0;

  const filteredFlats = useMemo(() => {
    return flats.filter((flat) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        flat.number.toLowerCase().includes(searchValue) ||
        flat.block.toLowerCase().includes(searchValue) ||
        flat.floor.toLowerCase().includes(searchValue) ||
        flat.owner.toLowerCase().includes(searchValue);

      const matchesBlock =
        selectedBlock === "All Blocks" || flat.block === selectedBlock;

      const matchesStatus =
        selectedStatus === "All Status" || flat.status === selectedStatus;

      const matchesType =
        selectedType === "All Types" || flat.type === selectedType;

      return matchesSearch && matchesBlock && matchesStatus && matchesType;
    });
  }, [flats, search, selectedBlock, selectedStatus, selectedType]);

  function openAddModal() {
    setEditingFlat(null);
    setForm({
      ...emptyForm,
      block: selectedBlock === "All Blocks" ? "Block A" : selectedBlock,
    });
    setError("");
    setModalOpen(true);
  }

  function openEditModal(flat) {
    setEditingFlat(flat);
    setForm({
      block: flat.block,
      floor: flat.floor,
      number: flat.number,
      type: flat.type,
      area: String(flat.area),
      status: flat.status,
      owner: flat.owner === "—" ? "" : flat.owner,
      phone: flat.phone === "—" ? "" : flat.phone,
    });
    setError("");
    setModalOpen(true);
  }

  function handleSave(event) {
    event.preventDefault();

    if (!form.number.trim()) {
      setError("Please enter a flat number.");
      return;
    }

    if (!Number.isFinite(Number(form.area)) || Number(form.area) <= 0) {
      setError("Please enter a valid flat area.");
      return;
    }

    if (
      form.status !== "Vacant" &&
      form.status !== "Under Maintenance" &&
      !form.owner.trim()
    ) {
      setError("Please enter the owner name for an occupied flat.");
      return;
    }

    const duplicate = flats.some(
      (flat) =>
        flat.id !== editingFlat?.id &&
        flat.number.toLowerCase() === form.number.trim().toLowerCase(),
    );

    if (duplicate) {
      setError("This flat number already exists.");
      return;
    }

    const updatedFlat = {
      block: form.block,
      floor: form.floor,
      number: form.number.trim(),
      type: form.type,
      area: Number(form.area),
      status: form.status,
      owner: form.status === "Vacant" ? "—" : form.owner.trim() || "—",
      phone: form.status === "Vacant" ? "—" : form.phone.trim() || "—",
    };

    if (editingFlat) {
      setFlats((current) =>
        current.map((flat) =>
          flat.id === editingFlat.id ? { ...flat, ...updatedFlat } : flat,
        ),
      );
    } else {
      setFlats((current) => [...current, { id: Date.now(), ...updatedFlat }]);
    }

    setModalOpen(false);
    setForm(emptyForm);
    setError("");
  }

  function handleDelete() {
    if (!deleteFlat) return;

    setFlats((current) => current.filter((flat) => flat.id !== deleteFlat.id));

    setDeleteFlat(null);
  }

  function clearFilters() {
    setSearch("");
    setSelectedBlock("All Blocks");
    setSelectedStatus("All Status");
    setSelectedType("All Types");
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
            const active = item.label === "Flats";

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

      {/* Main */}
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
              <h1 className="text-lg font-bold sm:text-xl">Flats Management</h1>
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
          {/* Page title */}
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
                <span className="font-medium text-[#245C48]">Flats</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Flats & Units
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#73786F]">
                Manage individual apartment units, flat details, ownership and
                occupancy status.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#123D32]/10 transition hover:bg-[#245C48]"
            >
              <Plus size={18} />
              Add New Flat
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
                These sample flats are managed locally on this page. Changes are
                not yet connected to the Blocks, Floors or Configuration pages.
                Laravel API integration will provide shared records.
              </p>
            </div>
          </div>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={Home}
              label="Total Flats"
              value={totalFlats}
              note="Registered units"
              tone="green"
            />

            <StatCard
              icon={Users}
              label="Occupied Flats"
              value={occupiedFlats}
              note={`${occupancyPercentage}% occupancy`}
              tone="gold"
            />

            <StatCard
              icon={CheckCircle2}
              label="Vacant Flats"
              value={vacantFlats}
              note="Available units"
              tone="sage"
            />

            <StatCard
              icon={AlertCircle}
              label="Under Maintenance"
              value={maintenanceFlats}
              note="Currently unavailable"
              tone="beige"
            />
          </section>

          {/* Occupancy summary */}
          <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold">Apartment Occupancy</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Current occupancy distribution across all listed flats
                </p>
              </div>
              <p className="text-2xl font-bold text-[#245C48]">
                {occupancyPercentage}%
              </p>
            </div>

            <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-[#E9E2D5]">
              {totalFlats > 0 && (
                <>
                  <div
                    className="bg-[#245C48]"
                    style={{ width: `${(ownerOccupied / totalFlats) * 100}%` }}
                  />
                  <div
                    className="bg-[#C5A46D]"
                    style={{ width: `${(tenantOccupied / totalFlats) * 100}%` }}
                  />
                  <div
                    className="bg-[#A8B8A7]"
                    style={{ width: `${(vacantFlats / totalFlats) * 100}%` }}
                  />
                  <div
                    className="bg-[#B97A68]"
                    style={{
                      width: `${(maintenanceFlats / totalFlats) * 100}%`,
                    }}
                  />
                </>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <Legend
                color="#245C48"
                label="Owner Occupied"
                value={ownerOccupied}
              />
              <Legend
                color="#C5A46D"
                label="Tenant Occupied"
                value={tenantOccupied}
              />
              <Legend color="#A8B8A7" label="Vacant" value={vacantFlats} />
              <Legend
                color="#B97A68"
                label="Maintenance"
                value={maintenanceFlats}
              />
            </div>
          </section>

          {/* Filters and table */}
          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="space-y-4 border-b border-[#E9E2D5] p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold">All Apartment Flats</h3>
                  <p className="mt-1 text-xs text-[#73786F]">
                    Showing {filteredFlats.length} of {flats.length} flats
                  </p>
                </div>

                <button
                  onClick={clearFilters}
                  className="text-left text-xs font-semibold text-[#245C48] hover:underline sm:text-right"
                >
                  Clear all filters
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div className="relative sm:col-span-2 xl:col-span-1">
                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#92968E]"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search flat, owner..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>

                <FilterSelect
                  icon={Building2}
                  value={selectedBlock}
                  onChange={setSelectedBlock}
                  options={blockOptions}
                />

                <FilterSelect
                  icon={CheckCircle2}
                  value={selectedStatus}
                  onChange={setSelectedStatus}
                  options={statusOptions}
                />

                <FilterSelect
                  icon={BedDouble}
                  value={selectedType}
                  onChange={setSelectedType}
                  options={["All Types", "1 BHK", "2 BHK", "3 BHK", "4 BHK"]}
                />
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[1050px] text-left">
                <thead className="bg-[#FBF8F1] text-[11px] uppercase tracking-wider text-[#73786F]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Flat Details</th>
                    <th className="px-6 py-4 font-semibold">Block / Floor</th>
                    <th className="px-6 py-4 font-semibold">Flat Type</th>
                    <th className="px-6 py-4 font-semibold">Area</th>
                    <th className="px-6 py-4 font-semibold">Owner</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0ECE4]">
                  {filteredFlats.map((flat) => (
                    <tr
                      key={flat.id}
                      className="transition hover:bg-[#FBF8F1]/70"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                            <Home size={19} />
                          </div>
                          <div>
                            <p className="text-sm font-bold">{flat.number}</p>
                            <p className="mt-1 text-[11px] text-[#92968E]">
                              Unit ID: #{flat.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold">{flat.block}</p>
                        <p className="mt-1 text-xs text-[#92968E]">
                          {flat.floor}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-lg bg-[#F4EEDF] px-3 py-1.5 text-xs font-semibold text-[#80643A]">
                          {flat.type}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <p className="flex items-center gap-1.5 text-sm font-medium">
                          <Square size={13} className="text-[#92968E]" />
                          {flat.area.toLocaleString("en-IN")} sqft
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        {flat.owner !== "—" ? (
                          <>
                            <p className="text-sm font-medium">{flat.owner}</p>
                            <p className="mt-1 text-[11px] text-[#92968E]">
                              {flat.phone}
                            </p>
                          </>
                        ) : (
                          <span className="text-xs text-[#92968E]">
                            Not assigned
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={flat.status} />
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditModal(flat)}
                            title="Edit flat"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48] transition hover:bg-[#E5EEE9]"
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            onClick={() => setDeleteFlat(flat)}
                            title="Delete flat"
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
              {filteredFlats.map((flat) => (
                <div
                  key={flat.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                        <Home size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{flat.number}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {flat.block} · {flat.floor}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={flat.status} />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <MiniInfo label="Flat Type" value={flat.type} />
                    <MiniInfo
                      label="Area"
                      value={`${flat.area.toLocaleString("en-IN")} sqft`}
                    />
                    <MiniInfo label="Owner" value={flat.owner} />
                    <MiniInfo label="Contact" value={flat.phone} />
                  </div>

                  <div className="mt-4 flex gap-2 border-t border-[#F0ECE4] pt-3">
                    <button
                      onClick={() => openEditModal(flat)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E5EEE9] py-2.5 text-xs font-semibold text-[#245C48]"
                    >
                      <Pencil size={14} /> Edit
                    </button>

                    <button
                      onClick={() => setDeleteFlat(flat)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F8EAE5] py-2.5 text-xs font-semibold text-[#A35D4A]"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredFlats.length === 0 && (
              <div className="px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
                  <Home size={25} />
                </div>
                <h4 className="mt-4 font-semibold">No flats found</h4>
                <p className="mt-1 text-sm text-[#73786F]">
                  Try changing your search or filters.
                </p>
                <button
                  onClick={openAddModal}
                  className="mt-4 text-sm font-semibold text-[#245C48] hover:underline"
                >
                  Add your first flat
                </button>
              </div>
            )}
          </section>

          {/* Information */}
          <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4EEDF] text-[#927444]">
                <Building2 size={21} />
              </div>
              <div>
                <h3 className="font-bold">Flat numbering convention</h3>
                <p className="mt-1 text-sm leading-6 text-[#73786F]">
                  Use a consistent flat number format for every block and floor.
                  For example, A-G-001 represents Block A, Ground Floor, Flat
                  001. A-1-001 represents Block A, First Floor, Flat 001. You
                  can define your own naming convention.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Add/Edit modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-bold">
                  {editingFlat ? "Edit Flat Details" : "Add New Flat"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Enter the apartment unit information.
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Select Block *">
                  <select
                    value={form.block}
                    onChange={(event) =>
                      setForm({ ...form, block: event.target.value })
                    }
                    className="form-control"
                  >
                    {blockOptions.slice(1).map((block) => (
                      <option key={block} value={block}>
                        {block}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Select Floor *">
                  <select
                    value={form.floor}
                    onChange={(event) =>
                      setForm({ ...form, floor: event.target.value })
                    }
                    className="form-control"
                  >
                    {floorOptions.map((floor) => (
                      <option key={floor} value={floor}>
                        {floor}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Flat Number *">
                  <input
                    value={form.number}
                    onChange={(event) =>
                      setForm({ ...form, number: event.target.value })
                    }
                    placeholder="Example: A-G-001"
                    className="form-control"
                  />
                </FormField>

                <FormField label="Flat Type *">
                  <select
                    value={form.type}
                    onChange={(event) =>
                      setForm({ ...form, type: event.target.value })
                    }
                    className="form-control"
                  >
                    {[
                      "1 BHK",
                      "2 BHK",
                      "3 BHK",
                      "4 BHK",
                      "Studio",
                      "Other",
                    ].map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Flat Area (sqft) *">
                  <input
                    type="number"
                    min="1"
                    value={form.area}
                    onChange={(event) =>
                      setForm({ ...form, area: event.target.value })
                    }
                    placeholder="Example: 1200"
                    className="form-control"
                  />
                </FormField>

                <FormField label="Occupancy Status *">
                  <select
                    value={form.status}
                    onChange={(event) =>
                      setForm({ ...form, status: event.target.value })
                    }
                    className="form-control"
                  >
                    {statusOptions.slice(1).map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              {form.status !== "Vacant" &&
                form.status !== "Under Maintenance" && (
                  <div className="space-y-4 rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] p-4">
                    <div>
                      <h4 className="text-sm font-bold">Owner Information</h4>
                      <p className="mt-1 text-xs text-[#73786F]">
                        Enter the flat owner's contact details.
                      </p>
                    </div>

                    <FormField label="Owner Name *">
                      <input
                        value={form.owner}
                        onChange={(event) =>
                          setForm({ ...form, owner: event.target.value })
                        }
                        placeholder="Enter owner name"
                        className="form-control"
                      />
                    </FormField>

                    <FormField label="Owner Phone Number">
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(event) =>
                          setForm({ ...form, phone: event.target.value })
                        }
                        placeholder="Enter phone number"
                        className="form-control"
                      />
                    </FormField>
                  </div>
                )}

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
                  {editingFlat ? "Update Flat" : "Save Flat"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteFlat && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EAE5] text-[#A35D4A]">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-center text-lg font-bold">
              Delete this flat?
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-[#73786F]">
              Are you sure you want to delete{" "}
              <strong className="text-[#252C28]">{deleteFlat.number}</strong>?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteFlat(null)}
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

      {/* Shared form styles */}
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

function StatusBadge({ status }) {
  const styles = {
    "Owner Occupied": "bg-[#E5EEE9] text-[#245C48]",
    "Tenant Occupied": "bg-[#F4EEDF] text-[#80643A]",
    Vacant: "bg-[#EDF0E9] text-[#657A5C]",
    "Under Maintenance": "bg-[#F8EAE5] text-[#A35D4A]",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-semibold ${styles[status] || "bg-[#F1EAE0] text-[#73786F]"}`}
    >
      {status}
    </span>
  );
}

function Legend({ color, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-xs text-[#73786F]">{label}</span>
      <span className="text-xs font-bold">{value}</span>
    </div>
  );
}

function MiniInfo({ label, value }) {
  return (
    <div className="rounded-lg bg-[#FBF8F1] p-2.5">
      <p className="text-[10px] text-[#92968E]">{label}</p>
      <p className="mt-1 truncate text-xs font-semibold">{value}</p>
    </div>
  );
}

function FilterSelect({ icon: Icon, value, onChange, options }) {
  return (
    <div className="relative">
      <Icon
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
