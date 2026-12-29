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
  Check,
  Ban,
  Filter,
  ChevronDown,
  LogOut,
  ShieldCheck,
  ArrowUpRight,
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
    type: "Residential",
    date: "2026-12-28",
    status: "Pending",
    fee: 99,
    description:
      "A premium residential community with modern amenities and security facilities.",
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
    type: "Residential",
    date: "2026-12-26",
    status: "Pending",
    fee: 99,
    description:
      "A gated residential apartment community with dedicated parking and security.",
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
    type: "Residential",
    date: "2026-12-24",
    status: "Approved",
    fee: 99,
    description: "Residential apartment with community facilities.",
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
    type: "Residential",
    date: "2026-12-20",
    status: "Rejected",
    fee: 99,
    description: "Multi-block residential apartment community.",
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
    type: "Residential",
    date: "2026-12-29",
    status: "Pending",
    fee: 99,
    description: "Residential community near the city centre.",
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
    Pending: "bg-[#F7F0DF] text-[#98743D]",
    Approved: "bg-[#E5EEE9] text-[#245C48]",
    Rejected: "bg-[#F8E9E5] text-[#A64F40]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Pending"
            ? "bg-[#C5A46D]"
            : status === "Approved"
              ? "bg-[#245C48]"
              : "bg-[#A64F40]"
        }`}
      />
      {status}
    </span>
  );
}

export default function ApartmentRegistrationsPage() {
  const [apartments, setApartments] = useState(initialApartments);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const stats = useMemo(
    () => ({
      total: apartments.length,
      pending: apartments.filter((a) => a.status === "Pending").length,
      approved: apartments.filter((a) => a.status === "Approved").length,
      rejected: apartments.filter((a) => a.status === "Rejected").length,
    }),
    [apartments],
  );

  const filteredApartments = apartments.filter((apartment) => {
    const matchesSearch = [
      apartment.name,
      apartment.location,
      apartment.contact,
      apartment.phone,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesSearch && (filter === "All" || apartment.status === filter);
  });

  function updateStatus(id, status) {
    setApartments((current) =>
      current.map((apartment) =>
        apartment.id === id ? { ...apartment, status } : apartment,
      ),
    );

    setConfirm(null);
    setSelected(null);
    setToast(`Apartment registration ${status.toLowerCase()} successfully.`);
    setTimeout(() => setToast(""), 3000);
  }

  const selectedApartment = selected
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
              <p className="text-xl font-bold tracking-tight">ApartmentHub</p>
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
            const active = item.href === "/super-admin/apartments";

            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#C5A46D] text-[#123D32] shadow-lg"
                    : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {active && <ArrowUpRight className="ml-auto" size={16} />}
              </a>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 hover:bg-white/10 hover:text-white">
            <LogOut size={18} />
            Sign Out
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
              <h1 className="text-lg font-bold md:text-xl">
                Apartment Registrations
              </h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Review and manage apartment registration requests
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-2.5">
              <Bell size={19} className="text-[#245C48]" />
              {stats.pending > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
              )}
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
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-[#73786F]">
                Platform Management / Registrations
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                Registration Requests
              </h2>
              <p className="mt-2 text-sm text-[#73786F]">
                Review apartment details before granting management access.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm text-[#73786F]">
              <CalendarDays size={17} />
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E2D5] bg-white p-4 text-sm text-[#73786F]">
            <span className="font-semibold text-[#245C48]">Demo mode:</span>{" "}
            Registration records and approval actions are stored only in this
            page's temporary state. They are not connected to Laravel or a
            payment gateway yet.
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Total Registrations",
                value: stats.total,
                icon: Building2,
                note: "All requests",
              },
              {
                label: "Pending Review",
                value: stats.pending,
                icon: Clock,
                note: "Awaiting approval",
              },
              {
                label: "Approved",
                value: stats.approved,
                icon: CheckCircle2,
                note: "Access granted",
              },
              {
                label: "Rejected",
                value: stats.rejected,
                icon: XCircle,
                note: "Not approved",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                      <Icon size={21} />
                    </div>
                    <span className="text-xs text-[#73786F]">Overview</span>
                  </div>
                  <p className="mt-5 text-3xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-sm font-semibold">{stat.label}</p>
                  <p className="mt-1 text-xs text-[#73786F]">{stat.note}</p>
                </div>
              );
            })}
          </section>

          {stats.pending > 0 && (
            <section className="flex flex-col justify-between gap-4 rounded-2xl bg-[#123D32] p-6 text-white sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E3C58F]">
                  <ClipboardList size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">
                    You have {stats.pending} pending registrations
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
                    Review the apartment information and approve eligible
                    requests.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setFilter("Pending")}
                className="rounded-xl bg-[#C5A46D] px-5 py-3 text-sm font-semibold text-[#123D32] hover:bg-[#d4b987]"
              >
                Review Pending
              </button>
            </section>
          )}

          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E9E2D5] p-5 lg:flex-row lg:items-center">
              <div>
                <h3 className="text-lg font-bold">All Registrations</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  View and manage apartment registration submissions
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
                    placeholder="Search apartments..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#245C48] sm:w-60"
                  />
                </div>

                <div className="relative">
                  <Filter
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                    size={16}
                  />
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-2.5 pl-10 pr-9 text-sm outline-none focus:border-[#245C48] sm:w-44"
                  >
                    <option value="All">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                    size={15}
                  />
                </div>
              </div>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-[#FBF8F1] text-xs uppercase tracking-wider text-[#73786F]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Apartment</th>
                    <th className="px-6 py-4 font-semibold">Contact Person</th>
                    <th className="px-6 py-4 font-semibold">Property Size</th>
                    <th className="px-6 py-4 font-semibold">Submitted</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3]">
                  {filteredApartments.map((apartment) => (
                    <tr
                      key={apartment.id}
                      className="transition hover:bg-[#FBF8F1]/70"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                            <Building2 size={20} />
                          </div>
                          <div>
                            <p className="font-semibold">{apartment.name}</p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-[#73786F]">
                              <MapPin size={12} /> {apartment.location}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium">
                          {apartment.contact}
                        </p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {apartment.phone}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium">
                          {apartment.blocks} Blocks
                        </p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {apartment.floors} Floors · {apartment.flats} Flats
                        </p>
                      </td>
                      <td className="px-6 py-5 text-sm text-[#73786F]">
                        {new Date(
                          apartment.date + "T00:00:00",
                        ).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={apartment.status} />
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelected(apartment.id)}
                            title="View details"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48] hover:bg-[#E5EEE9]"
                          >
                            <Eye size={17} />
                          </button>
                          {apartment.status === "Pending" && (
                            <>
                              <button
                                onClick={() =>
                                  setConfirm({
                                    id: apartment.id,
                                    status: "Approved",
                                  })
                                }
                                title="Approve"
                                className="rounded-lg bg-[#E5EEE9] p-2 text-[#245C48] hover:bg-[#d5e5dc]"
                              >
                                <Check size={17} />
                              </button>
                              <button
                                onClick={() =>
                                  setConfirm({
                                    id: apartment.id,
                                    status: "Rejected",
                                  })
                                }
                                title="Reject"
                                className="rounded-lg bg-[#F8E9E5] p-2 text-[#A64F40] hover:bg-[#f1d9d2]"
                              >
                                <X size={17} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 p-4 md:hidden">
              {filteredApartments.map((apartment) => (
                <div
                  key={apartment.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                        <Building2 size={19} />
                      </div>
                      <div>
                        <p className="font-semibold">{apartment.name}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {apartment.location}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={apartment.status} />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-[#73786F]">Contact</p>
                      <p className="mt-1 font-semibold">{apartment.contact}</p>
                    </div>
                    <div>
                      <p className="text-[#73786F]">Total Flats</p>
                      <p className="mt-1 font-semibold">{apartment.flats}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2 border-t border-[#E9E2D5] pt-3">
                    <button
                      onClick={() => setSelected(apartment.id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E9E2D5] py-2 text-sm font-medium text-[#245C48]"
                    >
                      <Eye size={16} /> View
                    </button>
                    {apartment.status === "Pending" && (
                      <>
                        <button
                          onClick={() =>
                            setConfirm({ id: apartment.id, status: "Approved" })
                          }
                          className="flex items-center justify-center gap-1 rounded-lg bg-[#E5EEE9] px-3 py-2 text-sm font-semibold text-[#245C48]"
                        >
                          <Check size={16} /> Approve
                        </button>
                        <button
                          onClick={() =>
                            setConfirm({ id: apartment.id, status: "Rejected" })
                          }
                          className="rounded-lg bg-[#F8E9E5] px-3 py-2 text-sm font-semibold text-[#A64F40]"
                        >
                          <X size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {filteredApartments.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Building2 className="mx-auto text-[#C5A46D]" size={35} />
                <p className="mt-3 font-semibold">No registrations found</p>
                <p className="mt-1 text-sm text-[#73786F]">
                  Try changing your search or filter.
                </p>
              </div>
            )}

            <div className="border-t border-[#E9E2D5] px-5 py-4 text-xs text-[#73786F]">
              Showing {filteredApartments.length} of {apartments.length}{" "}
              registrations
            </div>
          </section>
        </div>
      </main>

      {selectedApartment && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
              <div>
                <h3 className="text-lg font-bold">Registration Details</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Review the submitted apartment information
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 hover:bg-[#FBF8F1]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#F4F5EF] p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{selectedApartment.name}</h4>
                    <p className="mt-1 text-xs text-[#73786F]">
                      {selectedApartment.type} Apartment
                    </p>
                  </div>
                </div>
                <StatusBadge status={selectedApartment.status} />
              </div>

              <div>
                <h4 className="mb-3 text-sm font-bold">
                  Apartment Information
                </h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Location", selectedApartment.location, MapPin],
                    ["Full Address", selectedApartment.address, MapPin],
                    ["Blocks", selectedApartment.blocks, Building2],
                    ["Floors", selectedApartment.floors, Building2],
                    ["Total Flats", selectedApartment.flats, Building2],
                    [
                      "Registration Fee",
                      `₹${selectedApartment.fee}`,
                      CreditCard,
                    ],
                    [
                      "Submitted Date",
                      new Date(
                        selectedApartment.date + "T00:00:00",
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
              </div>

              <div>
                <h4 className="mb-3 text-sm font-bold">Contact Information</h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#FBF8F1] p-4">
                    <p className="text-xs text-[#73786F]">Contact Person</p>
                    <p className="mt-1 font-semibold">
                      {selectedApartment.contact}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FBF8F1] p-4">
                    <p className="flex items-center gap-2 text-xs text-[#73786F]">
                      <Phone size={13} /> Mobile
                    </p>
                    <p className="mt-1 font-semibold">
                      {selectedApartment.phone}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FBF8F1] p-4 sm:col-span-2">
                    <p className="flex items-center gap-2 text-xs text-[#73786F]">
                      <Mail size={13} /> Email
                    </p>
                    <p className="mt-1 font-semibold">
                      {selectedApartment.email}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-bold">Description</h4>
                <p className="rounded-xl bg-[#FBF8F1] p-4 text-sm leading-6 text-[#73786F]">
                  {selectedApartment.description}
                </p>
              </div>

              {selectedApartment.status === "Pending" && (
                <div className="flex flex-col gap-3 border-t border-[#E9E2D5] pt-5 sm:flex-row">
                  <button
                    onClick={() =>
                      setConfirm({
                        id: selectedApartment.id,
                        status: "Approved",
                      })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#245C48] py-3 text-sm font-semibold text-white hover:bg-[#123D32]"
                  >
                    <CheckCircle2 size={18} /> Approve Registration
                  </button>
                  <button
                    onClick={() =>
                      setConfirm({
                        id: selectedApartment.id,
                        status: "Rejected",
                      })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5C9C0] py-3 text-sm font-semibold text-[#A64F40] hover:bg-[#F8E9E5]"
                  >
                    <Ban size={18} /> Reject Registration
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {confirm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div
              className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                confirm.status === "Approved"
                  ? "bg-[#E5EEE9] text-[#245C48]"
                  : "bg-[#F8E9E5] text-[#A64F40]"
              }`}
            >
              {confirm.status === "Approved" ? (
                <CheckCircle2 size={27} />
              ) : (
                <XCircle size={27} />
              )}
            </div>
            <h3 className="mt-4 text-center text-xl font-bold">
              {confirm.status === "Approved"
                ? "Approve Registration?"
                : "Reject Registration?"}
            </h3>
            <p className="mt-2 text-center text-sm leading-6 text-[#73786F]">
              {confirm.status === "Approved"
                ? "This demo action will mark the apartment as approved. In the live system, approval will enable Apartment Admin access."
                : "This demo action will mark the registration as rejected. The live system should record a rejection reason."}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirm(null)}
                className="flex-1 rounded-xl border border-[#E9E2D5] py-3 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => updateStatus(confirm.id, confirm.status)}
                className={`flex-1 rounded-xl py-3 text-sm font-semibold text-white ${
                  confirm.status === "Approved"
                    ? "bg-[#245C48]"
                    : "bg-[#A64F40]"
                }`}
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
