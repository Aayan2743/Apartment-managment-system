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
  Eye,
  Pencil,
  Power,
  ChevronDown,
  LogOut,
  ShieldCheck,
  ArrowUpRight,
  Home,
  UserRound,
  UserCheck,
  Save,
  Filter,
} from "lucide-react";

const initialResidents = [
  {
    id: 1,
    name: "Rahul Kumar",
    email: "rahul.kumar@example.com",
    phone: "9876543210",
    apartment: "Green Valley Residency",
    location: "Nellore",
    block: "A",
    flat: "A-2-005",
    role: "Owner",
    joined: "2026-11-15",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Kumar",
    email: "priya.kumar@example.com",
    phone: "9876543211",
    apartment: "Green Valley Residency",
    location: "Nellore",
    block: "A",
    flat: "A-2-005",
    role: "Tenant",
    joined: "2026-11-18",
    status: "Active",
  },
  {
    id: 3,
    name: "Suresh Reddy",
    email: "suresh.reddy@example.com",
    phone: "9876543212",
    apartment: "Royal Palm Apartments",
    location: "Chennai",
    block: "B",
    flat: "B-3-012",
    role: "Owner",
    joined: "2026-10-20",
    status: "Active",
  },
  {
    id: 4,
    name: "Mohammed Ali",
    email: "mohammed.ali@example.com",
    phone: "9876543213",
    apartment: "Sunrise Heights",
    location: "Vijayawada",
    block: "A",
    flat: "A-1-008",
    role: "Owner",
    joined: "2026-09-12",
    status: "Active",
  },
  {
    id: 5,
    name: "Anil Kumar",
    email: "anil.kumar@example.com",
    phone: "9876543214",
    apartment: "Lake View Homes",
    location: "Nellore",
    block: "B",
    flat: "B-2-004",
    role: "Owner",
    joined: "2026-07-18",
    status: "Inactive",
  },
  {
    id: 6,
    name: "Kiran Reddy",
    email: "kiran.reddy@example.com",
    phone: "9876543215",
    apartment: "Royal Palm Apartments",
    location: "Chennai",
    block: "A",
    flat: "A-4-021",
    role: "Tenant",
    joined: "2026-12-01",
    status: "Active",
  },
  {
    id: 7,
    name: "Vijay Kumar",
    email: "vijay.kumar@example.com",
    phone: "9876543216",
    apartment: "Green Valley Residency",
    location: "Nellore",
    block: "C",
    flat: "C-1-003",
    role: "Tenant",
    joined: "2026-11-20",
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
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        status === "Active"
          ? "bg-[#E5EEE9] text-[#245C48]"
          : "bg-[#F7F0DF] text-[#98743D]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Active" ? "bg-[#245C48]" : "bg-[#C5A46D]"
        }`}
      />
      {status}
    </span>
  );
}

function RoleBadge({ role }) {
  return (
    <span
      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
        role === "Owner"
          ? "bg-[#E5EEE9] text-[#245C48]"
          : "bg-[#F7F0DF] text-[#98743D]"
      }`}
    >
      {role}
    </span>
  );
}

export default function SuperAdminResidentsPage() {
  const [residents, setResidents] = useState(initialResidents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("All");
  const [apartmentFilter, setApartmentFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const apartments = [...new Set(residents.map((r) => r.apartment))];

  const stats = useMemo(
    () => ({
      total: residents.length,
      active: residents.filter((r) => r.status === "Active").length,
      owners: residents.filter((r) => r.role === "Owner").length,
      tenants: residents.filter((r) => r.role === "Tenant").length,
    }),
    [residents],
  );

  const filteredResidents = residents.filter((resident) => {
    const term = search.toLowerCase();

    const matchesSearch = [
      resident.name,
      resident.email,
      resident.phone,
      resident.apartment,
      resident.flat,
    ]
      .join(" ")
      .toLowerCase()
      .includes(term);

    return (
      matchesSearch &&
      (statusFilter === "All" || resident.status === statusFilter) &&
      (roleFilter === "All" || resident.role === roleFilter) &&
      (apartmentFilter === "All" || resident.apartment === apartmentFilter)
    );
  });

  function notify(message) {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  }

  function updateStatus(id, status) {
    setResidents((current) =>
      current.map((r) => (r.id === id ? { ...r, status } : r)),
    );
    setConfirm(null);
    setSelected(null);
    notify(`Resident account ${status.toLowerCase()} successfully.`);
  }

  function saveResident() {
    if (
      !editing.name.trim() ||
      !editing.phone.trim() ||
      !editing.email.trim()
    ) {
      notify("Please fill in all required fields.");
      return;
    }

    setResidents((current) =>
      current.map((r) => (r.id === editing.id ? editing : r)),
    );
    setEditing(null);
    notify("Resident details updated successfully.");
  }

  const currentResident = selected
    ? residents.find((r) => r.id === selected)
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
            const active = item.href === "/super-admin/residents";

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
              <h1 className="text-lg font-bold md:text-xl">
                Residents Management
              </h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Manage residents across all apartment communities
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
              Platform Management / Residents
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
              All Residents
            </h2>
            <p className="mt-2 text-sm text-[#73786F]">
              Manage owner and tenant accounts across registered communities.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E9E2D5] bg-white p-4 text-sm text-[#73786F]">
            <span className="font-semibold text-[#245C48]">Demo mode:</span>{" "}
            These are sample resident records. Updates and account status
            changes are temporary and are not saved to Laravel.
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Total Residents",
                value: stats.total,
                icon: Users,
                note: "All registered accounts",
              },
              {
                label: "Active Residents",
                value: stats.active,
                icon: UserCheck,
                note: "Active accounts",
              },
              {
                label: "Flat Owners",
                value: stats.owners,
                icon: Home,
                note: "Registered owners",
              },
              {
                label: "Tenants",
                value: stats.tenants,
                icon: UserRound,
                note: "Registered tenants",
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

          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E9E2D5] p-5">
              <div>
                <h3 className="text-lg font-bold">Resident Directory</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Search and manage all platform residents.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div className="relative sm:col-span-2 xl:col-span-1">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                    size={17}
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Name, phone, email..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>

                <select
                  value={apartmentFilter}
                  onChange={(e) => setApartmentFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-3 py-2.5 text-sm outline-none focus:border-[#245C48]"
                >
                  <option value="All">All Apartments</option>
                  {apartments.map((apartment) => (
                    <option key={apartment} value={apartment}>
                      {apartment}
                    </option>
                  ))}
                </select>

                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-3 py-2.5 text-sm outline-none focus:border-[#245C48]"
                >
                  <option value="All">All Roles</option>
                  <option value="Owner">Owners</option>
                  <option value="Tenant">Tenants</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-3 py-2.5 text-sm outline-none focus:border-[#245C48]"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[1050px] text-left">
                <thead className="bg-[#FBF8F1] text-xs uppercase tracking-wider text-[#73786F]">
                  <tr>
                    <th className="px-6 py-4">Resident</th>
                    <th className="px-6 py-4">Apartment</th>
                    <th className="px-6 py-4">Flat</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Joined Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3]">
                  {filteredResidents.map((resident) => (
                    <tr key={resident.id} className="hover:bg-[#FBF8F1]/70">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                            {resident.name
                              .split(" ")
                              .map((n) => n[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                          <div>
                            <p className="font-semibold">{resident.name}</p>
                            <p className="mt-1 text-xs text-[#73786F]">
                              {resident.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium">
                          {resident.apartment}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#73786F]">
                          <MapPin size={12} /> {resident.location}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-semibold">{resident.flat}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          Block {resident.block}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <RoleBadge role={resident.role} />
                      </td>
                      <td className="px-6 py-5 text-sm text-[#73786F]">
                        {new Date(
                          resident.joined + "T00:00:00",
                        ).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={resident.status} />
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelected(resident.id)}
                            title="View details"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#245C48] hover:bg-[#E5EEE9]"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => setEditing({ ...resident })}
                            title="Edit"
                            className="rounded-lg border border-[#E9E2D5] p-2 text-[#98743D] hover:bg-[#F7F0DF]"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() =>
                              setConfirm({
                                id: resident.id,
                                status:
                                  resident.status === "Active"
                                    ? "Inactive"
                                    : "Active",
                              })
                            }
                            title="Change account status"
                            className="rounded-lg bg-[#F7F0DF] p-2 text-[#98743D]"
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
              {filteredResidents.map((resident) => (
                <div
                  key={resident.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                        {resident.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div>
                        <p className="font-semibold">{resident.name}</p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {resident.phone}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={resident.status} />
                  </div>
                  <div className="mt-4 space-y-2 text-xs">
                    <p>
                      <span className="text-[#73786F]">Apartment: </span>
                      <span className="font-semibold">
                        {resident.apartment}
                      </span>
                    </p>
                    <p>
                      <span className="text-[#73786F]">Flat: </span>
                      <span className="font-semibold">{resident.flat}</span>
                    </p>
                    <RoleBadge role={resident.role} />
                  </div>
                  <div className="mt-4 flex gap-2 border-t border-[#E9E2D5] pt-3">
                    <button
                      onClick={() => setSelected(resident.id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E9E2D5] py-2 text-sm text-[#245C48]"
                    >
                      <Eye size={15} /> View
                    </button>
                    <button
                      onClick={() => setEditing({ ...resident })}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F7F0DF] py-2 text-sm text-[#98743D]"
                    >
                      <Pencil size={15} /> Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredResidents.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Users className="mx-auto text-[#C5A46D]" size={35} />
                <p className="mt-3 font-semibold">No residents found</p>
                <p className="mt-1 text-sm text-[#73786F]">
                  Try changing your filters or search.
                </p>
              </div>
            )}

            <div className="border-t border-[#E9E2D5] px-5 py-4 text-xs text-[#73786F]">
              Showing {filteredResidents.length} of {residents.length} residents
            </div>
          </section>
        </div>
      </main>

      {currentResident && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
              <div>
                <h3 className="text-lg font-bold">Resident Details</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Account and apartment information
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
              <div className="flex items-center gap-3 rounded-xl bg-[#F4F5EF] p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E5EEE9] text-lg font-bold text-[#245C48]">
                  {currentResident.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold">{currentResident.name}</h4>
                  <p className="mt-1 truncate text-xs text-[#73786F]">
                    {currentResident.email}
                  </p>
                  <div className="mt-2 flex gap-2">
                    <RoleBadge role={currentResident.role} />
                    <StatusBadge status={currentResident.status} />
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Phone", currentResident.phone, Phone],
                  ["Email", currentResident.email, Mail],
                  ["Apartment", currentResident.apartment, Building2],
                  ["Location", currentResident.location, MapPin],
                  ["Block", currentResident.block, Building2],
                  ["Flat Number", currentResident.flat, Home],
                  [
                    "Joined Date",
                    new Date(
                      currentResident.joined + "T00:00:00",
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
                    <div className="min-w-0">
                      <p className="text-xs text-[#73786F]">{label}</p>
                      <p className="mt-1 break-words text-sm font-semibold">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 border-t border-[#E9E2D5] pt-5">
                <button
                  onClick={() => {
                    setEditing({ ...currentResident });
                    setSelected(null);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#245C48] py-3 text-sm font-semibold text-white"
                >
                  <Pencil size={16} /> Edit Resident
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-[#E9E2D5] px-5 py-3 text-sm font-semibold"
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
                <h3 className="text-lg font-bold">Edit Resident</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Update resident account information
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
                { key: "name", label: "Full Name" },
                { key: "phone", label: "Mobile Number" },
                { key: "email", label: "Email Address" },
                { key: "apartment", label: "Apartment Name" },
                { key: "location", label: "Location" },
                { key: "block", label: "Block" },
                { key: "flat", label: "Flat Number" },
              ].map((field) => (
                <label key={field.key} className="block">
                  <span className="mb-2 block text-xs font-semibold text-[#73786F]">
                    {field.label}
                  </span>
                  <input
                    value={editing[field.key]}
                    onChange={(e) =>
                      setEditing({ ...editing, [field.key]: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                  />
                </label>
              ))}

              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-[#73786F]">
                  Resident Role
                </span>
                <select
                  value={editing.role}
                  onChange={(e) =>
                    setEditing({ ...editing, role: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-3 py-3 text-sm outline-none"
                >
                  <option value="Owner">Owner</option>
                  <option value="Tenant">Tenant</option>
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
                onClick={saveResident}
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
                ? "Activate Resident?"
                : "Deactivate Resident?"}
            </h3>
            <p className="mt-2 text-center text-sm leading-6 text-[#73786F]">
              {confirm.status === "Active"
                ? "This will mark the resident account as active in this demo."
                : "This will mark the resident account as inactive in this demo."}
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
