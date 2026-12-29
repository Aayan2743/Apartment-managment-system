"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Search,
  Bell,
  Menu,
  X,
  LayoutDashboard,
  ClipboardList,
  Users,
  Store,
  CreditCard,
  BarChart3,
  Settings,
  MapPin,
  Phone,
  Mail,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Pencil,
  Power,
  Ban,
  ChevronDown,
  LogOut,
  ShieldCheck,
  ArrowUpRight,
  Home,
  Layers3,
  Save,
} from "lucide-react";

const initialApartments = [
  {
    id: 1,
    name: "Green Valley Residency",
    location: "Nellore, Andhra Pradesh",
    address: "Magunta Layout, Nellore",
    contact: "Rahul Kumar",
    phone: "9876543210",
    email: "greenvalley@example.com",
    blocks: 4,
    floors: 18,
    flats: 144,
    occupied: 126,
    plan: "Management",
    joined: "2026-11-15",
    status: "Active",
  },
  {
    id: 2,
    name: "Royal Palm Apartments",
    location: "Chennai, Tamil Nadu",
    address: "Velachery, Chennai",
    contact: "Suresh Reddy",
    phone: "9876543211",
    email: "royalpalm@example.com",
    blocks: 3,
    floors: 15,
    flats: 120,
    occupied: 98,
    plan: "Management",
    joined: "2026-10-20",
    status: "Active",
  },
  {
    id: 3,
    name: "Sunrise Heights",
    location: "Vijayawada, Andhra Pradesh",
    address: "Benz Circle, Vijayawada",
    contact: "Mohammed Ali",
    phone: "9876543212",
    email: "sunrise@example.com",
    blocks: 2,
    floors: 10,
    flats: 80,
    occupied: 68,
    plan: "Basic",
    joined: "2026-09-12",
    status: "Active",
  },
  {
    id: 4,
    name: "City Centre Residency",
    location: "Hyderabad, Telangana",
    address: "Madhapur, Hyderabad",
    contact: "Praveen Kumar",
    phone: "9876543213",
    email: "citycentre@example.com",
    blocks: 5,
    floors: 25,
    flats: 200,
    occupied: 0,
    plan: "Management",
    joined: "2026-08-05",
    status: "Suspended",
  },
  {
    id: 5,
    name: "Lake View Homes",
    location: "Nellore, Andhra Pradesh",
    address: "Dargamitta, Nellore",
    contact: "Anil Kumar",
    phone: "9876543214",
    email: "lakeview@example.com",
    blocks: 2,
    floors: 8,
    flats: 64,
    occupied: 48,
    plan: "Basic",
    joined: "2026-07-18",
    status: "Inactive",
  },
];

const navigation = [
  { label: "Overview", href: "/super-admin/dashboard", icon: LayoutDashboard },
  {
    label: "Apartment Registrations",
    href: "/super-admin/apartments",
    icon: ClipboardList,
  },
  { label: "Apartments", href: "/super-admin/communities", icon: Building2 },
  { label: "Residents", href: "/super-admin/residents", icon: Users },
  { label: "Service Providers", href: "/super-admin/providers", icon: Store },
  {
    label: "Subscriptions",
    href: "/super-admin/subscriptions",
    icon: CreditCard,
  },
  { label: "Payments", href: "/super-admin/payments", icon: CreditCard },
  { label: "Reports", href: "/super-admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/super-admin/settings", icon: Settings },
];

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-[#E5EEE9] text-[#245C48]",
    Inactive: "bg-[#F7F0DF] text-[#98743D]",
    Suspended: "bg-[#F8E9E5] text-[#A64F40]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Active"
            ? "bg-[#245C48]"
            : status === "Inactive"
              ? "bg-[#C5A46D]"
              : "bg-[#A64F40]"
        }`}
      />
      {status}
    </span>
  );
}

export default function CommunitiesPage() {
  const [apartments, setApartments] = useState(initialApartments);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const stats = useMemo(
    () => ({
      total: apartments.length,
      active: apartments.filter((a) => a.status === "Active").length,
      inactive: apartments.filter((a) => a.status === "Inactive").length,
      suspended: apartments.filter((a) => a.status === "Suspended").length,
      flats: apartments.reduce((sum, a) => sum + Number(a.flats), 0),
      residents: apartments.reduce((sum, a) => sum + Number(a.occupied), 0),
    }),
    [apartments],
  );

  const filtered = apartments.filter((a) => {
    const matchesSearch = [a.name, a.location, a.contact, a.phone]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesSearch && (filter === "All" || a.status === filter);
  });

  function notify(message) {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  }

  function changeStatus(id, status) {
    setApartments((current) =>
      current.map((a) => (a.id === id ? { ...a, status } : a)),
    );
    setConfirm(null);
    setSelected(null);
    notify(`Apartment ${status.toLowerCase()} successfully.`);
  }

  function saveEdit() {
    if (
      !editing.name.trim() ||
      !editing.contact.trim() ||
      !editing.phone.trim()
    ) {
      notify("Please fill all required fields.");
      return;
    }

    setApartments((current) =>
      current.map((a) => (a.id === editing.id ? editing : a)),
    );
    setEditing(null);
    notify("Apartment details updated successfully.");
  }

  const currentApartment = selected
    ? apartments.find((a) => a.id === selected)
    : null;

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[285px] flex-col bg-[#123D32] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-[115px] items-center justify-between border-b border-white/10 px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={26} />
            </div>
            <div>
              <p className="text-xl font-bold">ApartmentHub</p>
              <p className="text-xs text-white/55">Super Admin Portal</p>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={21} />
          </button>
        </div>

        <div className="mx-5 mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D] text-sm font-bold text-[#123D32]">
              SA
            </div>
            <div>
              <p className="text-sm font-semibold">Platform Admin</p>
              <p className="text-xs text-white/50">Administrator</p>
            </div>
            <ShieldCheck className="ml-auto text-[#C5A46D]" size={19} />
          </div>
        </div>

        <div className="px-7 pb-3 pt-8 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
          Platform Management
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/super-admin/communities";

            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#C5A46D] text-[#123D32]"
                    : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
                {active && <ArrowUpRight className="ml-auto" size={16} />}
              </a>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 hover:bg-white/10 hover:text-white">
            <LogOut size={18} /> Sign Out
          </button>
          <p className="mt-3 text-center text-[10px] text-white/30">
            ApartmentHub Platform v1.0
          </p>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-[285px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-5 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#E9E2D5] p-2.5 lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold md:text-xl">All Apartments</h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Manage registered apartment communities
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-2.5">
              <Bell size={19} className="text-[#245C48]" />
            </button>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE9] text-sm font-bold text-[#245C48]">
                SA
              </div>
              <div>
                <p className="text-sm font-semibold">Super Admin</p>
                <p className="text-[11px] text-[#73786F]">Platform Manager</p>
              </div>
              <ChevronDown size={15} className="text-[#73786F]" />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8">
          <div>
            <p className="text-sm text-[#73786F]">
              Platform Management / Apartments
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
              Apartment Communities
            </h2>
            <p className="mt-2 text-sm text-[#73786F]">
              Monitor apartment communities and manage their platform access.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E9E2D5] bg-white p-4 text-sm text-[#73786F]">
            <span className="font-semibold text-[#245C48]">Demo mode:</span>{" "}
            Apartment records and status changes are temporary frontend data.
            They are not connected to Laravel yet.
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Total Apartments",
                value: stats.total,
                icon: Building2,
                note: "Registered communities",
              },
              {
                label: "Active Apartments",
                value: stats.active,
                icon: CheckCircle2,
                note: "Currently active",
              },
              {
                label: "Inactive Apartments",
                value: stats.inactive,
                icon: Clock,
                note: "Access inactive",
              },
              {
                label: "Suspended Apartments",
                value: stats.suspended,
                icon: Ban,
                note: "Access restricted",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                      <Icon size={21} />
                    </div>
                    <span className="text-xs text-[#73786F]">Overview</span>
                  </div>
                  <p className="mt-5 text-3xl font-bold">{item.value}</p>
                  <p className="mt-1 text-sm font-semibold">{item.label}</p>
                  <p className="mt-1 text-xs text-[#73786F]">{item.note}</p>
                </div>
              );
            })}
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F0DF] text-[#98743D]">
                <Home size={23} />
              </div>
              <div>
                <p className="text-xs text-[#73786F]">Total Registered Flats</p>
                <p className="mt-1 text-2xl font-bold">
                  {stats.flats.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                <Users size={23} />
              </div>
              <div>
                <p className="text-xs text-[#73786F]">Occupied Flats</p>
                <p className="mt-1 text-2xl font-bold">
                  {stats.residents.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E9E2D5] p-5 lg:flex-row lg:items-center">
              <div>
                <h3 className="text-lg font-bold">Registered Communities</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  View, edit and manage apartment accounts.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                    size={17}
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search apartment..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#245C48] sm:w-60"
                  />
                </div>
                <div className="relative">
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-2.5 pl-4 pr-9 text-sm outline-none sm:w-40"
                  >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                    size={15}
                  />
                </div>
              </div>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[950px] text-left">
                <thead className="bg-[#FBF8F1] text-xs uppercase tracking-wider text-[#73786F]">
                  <tr>
                    <th className="px-6 py-4">Apartment</th>
                    <th className="px-6 py-4">Administrator</th>
                    <th className="px-6 py-4">Flats</th>
                    <th className="px-6 py-4">Subscription</th>
                    <th className="px-6 py-4">Joined</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3]">
                  {filtered.map((a) => (
                    <tr key={a.id} className="hover:bg-[#FBF8F1]/70">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                            <Building2 size={20} />
                          </div>
                          <div>
                            <p className="font-semibold">{a.name}</p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-[#73786F]">
                              <MapPin size={12} /> {a.location}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium">{a.contact}</p>
                        <p className="mt-1 text-xs text-[#73786F]">{a.phone}</p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-semibold">{a.flats} Flats</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {a.blocks} Blocks · {a.floors} Floors
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <span className="rounded-lg bg-[#F7F0DF] px-3 py-1.5 text-xs font-semibold text-[#98743D]">
                          {a.plan}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-sm text-[#73786F]">
                        {new Date(a.joined + "T00:00:00").toLocaleDateString(
                          "en-IN",
                        )}
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={a.status} />
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelected(a.id)}
                            title="View"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48] hover:bg-[#E5EEE9]"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => setEditing({ ...a })}
                            title="Edit"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#98743D] hover:bg-[#F7F0DF]"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() =>
                              setConfirm({
                                id: a.id,
                                status:
                                  a.status === "Active"
                                    ? "Suspended"
                                    : "Active",
                              })
                            }
                            title={
                              a.status === "Active" ? "Suspend" : "Activate"
                            }
                            className={`rounded-lg p-2 ${a.status === "Active" ? "bg-[#F8E9E5] text-[#A64F40]" : "bg-[#E5EEE9] text-[#245C48]"}`}
                          >
                            <Power size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 p-4 md:hidden">
              {filtered.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                        <Building2 size={19} />
                      </div>
                      <div>
                        <p className="font-semibold">{a.name}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {a.location}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-[#73786F]">Administrator</p>
                      <p className="mt-1 font-semibold">{a.contact}</p>
                    </div>
                    <div>
                      <p className="text-[#73786F]">Total Flats</p>
                      <p className="mt-1 font-semibold">{a.flats}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2 border-t border-[#E9E2D5] pt-3">
                    <button
                      onClick={() => setSelected(a.id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E9E2D5] py-2 text-sm text-[#245C48]"
                    >
                      <Eye size={15} /> View
                    </button>
                    <button
                      onClick={() => setEditing({ ...a })}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F7F0DF] py-2 text-sm text-[#98743D]"
                    >
                      <Pencil size={15} /> Edit
                    </button>
                    <button
                      onClick={() =>
                        setConfirm({
                          id: a.id,
                          status:
                            a.status === "Active" ? "Suspended" : "Active",
                        })
                      }
                      className="rounded-lg bg-[#E5EEE9] px-3 py-2 text-[#245C48]"
                    >
                      <Power size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Building2 className="mx-auto text-[#C5A46D]" size={35} />
                <p className="mt-3 font-semibold">No apartments found</p>
                <p className="mt-1 text-sm text-[#73786F]">
                  Try another search or status filter.
                </p>
              </div>
            )}

            <div className="border-t border-[#E9E2D5] px-5 py-4 text-xs text-[#73786F]">
              Showing {filtered.length} of {apartments.length} apartments
            </div>
          </section>
        </div>
      </main>

      {currentApartment && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
              <div>
                <h3 className="text-lg font-bold">Apartment Details</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Community account information
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 hover:bg-[#FBF8F1]"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-5 p-5">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F5EF] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{currentApartment.name}</h4>
                    <p className="mt-1 text-xs text-[#73786F]">
                      {currentApartment.location}
                    </p>
                  </div>
                </div>
                <StatusBadge status={currentApartment.status} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Address", currentApartment.address, MapPin],
                  ["Contact Person", currentApartment.contact, Users],
                  ["Mobile", currentApartment.phone, Phone],
                  ["Email", currentApartment.email, Mail],
                  ["Blocks", currentApartment.blocks, Building2],
                  ["Floors", currentApartment.floors, Layers3],
                  ["Total Flats", currentApartment.flats, Home],
                  ["Occupied Flats", currentApartment.occupied, Users],
                  ["Subscription Plan", currentApartment.plan, CreditCard],
                  [
                    "Joined Date",
                    new Date(
                      currentApartment.joined + "T00:00:00",
                    ).toLocaleDateString("en-IN"),
                    CalendarDays,
                  ],
                ].map(([label, value, Icon]) => (
                  <div
                    key={label}
                    className="flex gap-3 rounded-xl border border-[#E9E2D5] p-3"
                  >
                    <Icon
                      size={17}
                      className="mt-0.5 shrink-0 text-[#245C48]"
                    />
                    <div>
                      <p className="text-xs text-[#73786F]">{label}</p>
                      <p className="mt-1 text-sm font-semibold">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  onClick={() => {
                    setEditing({ ...currentApartment });
                    setSelected(null);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#245C48] py-3 text-sm font-semibold text-white"
                >
                  <Pencil size={16} /> Edit Details
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-[#E9E2D5] px-6 py-3 text-sm font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
              <div>
                <h3 className="text-lg font-bold">Edit Apartment</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Update community information
                </p>
              </div>
              <button
                onClick={() => setEditing(null)}
                className="rounded-lg p-2 hover:bg-[#FBF8F1]"
              >
                <X size={20} />
              </button>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {[
                { key: "name", label: "Apartment Name" },
                { key: "contact", label: "Contact Person" },
                { key: "phone", label: "Mobile Number" },
                { key: "email", label: "Email Address" },
                { key: "location", label: "Location" },
                { key: "address", label: "Full Address" },
                { key: "blocks", label: "Blocks", type: "number" },
                { key: "floors", label: "Floors", type: "number" },
                { key: "flats", label: "Total Flats", type: "number" },
                { key: "occupied", label: "Occupied Flats", type: "number" },
              ].map((field) => (
                <label key={field.key} className="block">
                  <span className="mb-2 block text-xs font-semibold text-[#73786F]">
                    {field.label}
                  </span>
                  <input
                    type={field.type || "text"}
                    value={editing[field.key]}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        [field.key]:
                          field.type === "number"
                            ? Number(e.target.value)
                            : e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                  />
                </label>
              ))}
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs font-semibold text-[#73786F]">
                  Subscription Plan
                </span>
                <select
                  value={editing.plan}
                  onChange={(e) =>
                    setEditing({ ...editing, plan: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-3 py-3 text-sm outline-none"
                >
                  <option>Basic</option>
                  <option>Management</option>
                </select>
              </label>
            </div>
            <div className="flex gap-3 border-t border-[#E9E2D5] p-5">
              <button
                onClick={() => setEditing(null)}
                className="flex-1 rounded-xl border border-[#E9E2D5] py-3 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#245C48] py-3 text-sm font-semibold text-white"
              >
                <Save size={16} /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {confirm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F0DF] text-[#98743D]">
              <Power size={26} />
            </div>
            <h3 className="mt-4 text-center text-xl font-bold">
              {confirm.status === "Active"
                ? "Activate Apartment?"
                : "Suspend Apartment?"}
            </h3>
            <p className="mt-2 text-center text-sm leading-6 text-[#73786F]">
              {confirm.status === "Active"
                ? "This will mark the apartment account as active in this demo."
                : "This will mark the apartment account as suspended in this demo. In production, access should be restricted according to your policy."}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirm(null)}
                className="flex-1 rounded-xl border border-[#E9E2D5] py-3 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => changeStatus(confirm.id, confirm.status)}
                className="flex-1 rounded-xl bg-[#245C48] py-3 text-sm font-semibold text-white"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-xl bg-[#123D32] px-5 py-4 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={18} className="text-[#C5A46D]" />
          {toast}
        </div>
      )}
    </div>
  );
}
