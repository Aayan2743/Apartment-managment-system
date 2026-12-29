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
  Plus,
  MapPin,
  Phone,
  Mail,
  Star,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  Edit,
  Ban,
  Check,
  Filter,
  MoreVertical,
  BriefcaseBusiness,
  CalendarDays,
  IndianRupee,
  ShieldCheck,
  ChevronDown,
  Trash2,
} from "lucide-react";

const initialProviders = [
  {
    id: 1,
    name: "Ravi Plumbing Services",
    contact: "Ravi Kumar",
    phone: "9876543210",
    email: "ravi.plumbing@example.com",
    category: "Plumbing",
    location: "Nellore",
    address: "Main Road, Nellore, Andhra Pradesh",
    distance: "1.2 km",
    rating: 4.8,
    reviews: 124,
    subscription: "Active",
    payment: "Paid",
    approval: "Approved",
    status: "Active",
    joined: "12 Dec 2026",
    plan: "Provider Plan",
    amount: 99,
  },
  {
    id: 2,
    name: "Sri Sai Electrical Works",
    contact: "Suresh Reddy",
    phone: "9876543211",
    email: "srisai.electrical@example.com",
    category: "Electrical",
    location: "Nellore",
    address: "Trunk Road, Nellore, Andhra Pradesh",
    distance: "2.4 km",
    rating: 4.7,
    reviews: 98,
    subscription: "Active",
    payment: "Paid",
    approval: "Approved",
    status: "Active",
    joined: "10 Dec 2026",
    plan: "Provider Plan",
    amount: 99,
  },
  {
    id: 3,
    name: "FreshWash Laundry",
    contact: "Mohammed Imran",
    phone: "9876543212",
    email: "freshwash@example.com",
    category: "Laundry",
    location: "Chennai",
    address: "Anna Nagar, Chennai, Tamil Nadu",
    distance: "0.8 km",
    rating: 4.9,
    reviews: 210,
    subscription: "Expired",
    payment: "Unpaid",
    approval: "Approved",
    status: "Inactive",
    joined: "05 Nov 2026",
    plan: "Provider Plan",
    amount: 99,
  },
  {
    id: 4,
    name: "Clean Home Experts",
    contact: "Praveen Kumar",
    phone: "9876543213",
    email: "cleanhome@example.com",
    category: "Cleaning",
    location: "Vijayawada",
    address: "Benz Circle, Vijayawada, Andhra Pradesh",
    distance: "3.1 km",
    rating: 4.6,
    reviews: 76,
    subscription: "Active",
    payment: "Paid",
    approval: "Pending",
    status: "Pending",
    joined: "20 Dec 2026",
    plan: "Provider Plan",
    amount: 99,
  },
  {
    id: 5,
    name: "Royal Painting Solutions",
    contact: "Anil Kumar",
    phone: "9876543214",
    email: "royalpainting@example.com",
    category: "Painting",
    location: "Hyderabad",
    address: "Madhapur, Hyderabad, Telangana",
    distance: "4.2 km",
    rating: 4.5,
    reviews: 52,
    subscription: "Pending",
    payment: "Pending",
    approval: "Pending",
    status: "Pending",
    joined: "22 Dec 2026",
    plan: "Provider Plan",
    amount: 99,
  },
  {
    id: 6,
    name: "SafeGuard Pest Control",
    contact: "Kiran Reddy",
    phone: "9876543215",
    email: "safeguard@example.com",
    category: "Pest Control",
    location: "Nellore",
    address: "Magunta Layout, Nellore, Andhra Pradesh",
    distance: "2.8 km",
    rating: 4.7,
    reviews: 87,
    subscription: "Expired",
    payment: "Unpaid",
    approval: "Approved",
    status: "Suspended",
    joined: "15 Oct 2026",
    plan: "Provider Plan",
    amount: 99,
  },
];

const categories = [
  "Plumbing",
  "Electrical",
  "Laundry",
  "Cleaning",
  "Painting",
  "Pest Control",
  "Carpentry",
  "Security",
  "Other",
];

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

const emptyForm = {
  name: "",
  contact: "",
  phone: "",
  email: "",
  category: "Plumbing",
  location: "",
  address: "",
  approval: "Pending",
  status: "Pending",
  subscription: "Pending",
  payment: "Pending",
};

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#73786F]">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-[#252C28]">{value}</h3>
          <p className="mt-1 text-xs text-[#73786F]">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ value }) {
  const styles = {
    Active: "bg-[#E5EEE9] text-[#245C48]",
    Approved: "bg-[#E5EEE9] text-[#245C48]",
    Paid: "bg-[#E5EEE9] text-[#245C48]",
    Pending: "bg-[#FFF4DD] text-[#9A6B22]",
    Expired: "bg-[#FCEBE7] text-[#B65A45]",
    Unpaid: "bg-[#FCEBE7] text-[#B65A45]",
    Inactive: "bg-[#F1F0EC] text-[#73786F]",
    Suspended: "bg-[#FCEBE7] text-[#B65A45]",
    Rejected: "bg-[#FCEBE7] text-[#B65A45]",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[value] || "bg-[#F1F0EC] text-[#73786F]"
      }`}
    >
      {value}
    </span>
  );
}

function Modal({ title, subtitle, onClose, children, wide = false }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17231E]/60 p-3 backdrop-blur-sm">
      <div
        className={`max-h-[92vh] w-full ${
          wide ? "max-w-3xl" : "max-w-xl"
        } overflow-y-auto rounded-2xl bg-[#FBF8F1] shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1] px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-[#123D32]">{title}</h2>
            {subtitle && (
              <p className="mt-1 text-sm text-[#73786F]">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9]"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#3D4942]">
        {label}
      </span>
      {children}
    </label>
  );
}

function Input({ ...props }) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-[#E2DCCE] bg-white px-4 py-3 text-sm text-[#252C28] outline-none transition placeholder:text-[#A3A49C] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10 ${props.className || ""}`}
    />
  );
}

function Select({ children, ...props }) {
  return (
    <select
      {...props}
      className="w-full rounded-xl border border-[#E2DCCE] bg-white px-4 py-3 text-sm text-[#252C28] outline-none focus:border-[#245C48]"
    >
      {children}
    </select>
  );
}

export default function ServiceProvidersPage() {
  const [providers, setProviders] = useState(initialProviders);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [approvalFilter, setApprovalFilter] = useState("All Statuses");
  const [subscriptionFilter, setSubscriptionFilter] =
    useState("All Subscriptions");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [modal, setModal] = useState("");
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const stats = useMemo(
    () => ({
      total: providers.length,
      active: providers.filter((p) => p.status === "Active").length,
      pending: providers.filter((p) => p.approval === "Pending").length,
      suspended: providers.filter((p) => p.status === "Suspended").length,
      subscribed: providers.filter((p) => p.subscription === "Active").length,
    }),
    [providers],
  );

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const term = search.toLowerCase();

      const matchesSearch =
        provider.name.toLowerCase().includes(term) ||
        provider.contact.toLowerCase().includes(term) ||
        provider.phone.includes(term) ||
        provider.location.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "All Categories" ||
        provider.category === categoryFilter;

      const matchesApproval =
        approvalFilter === "All Statuses" ||
        provider.approval === approvalFilter ||
        provider.status === approvalFilter;

      const matchesSubscription =
        subscriptionFilter === "All Subscriptions" ||
        provider.subscription === subscriptionFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesApproval &&
        matchesSubscription
      );
    });
  }, [providers, search, categoryFilter, approvalFilter, subscriptionFilter]);

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModal("form");
  };

  const openEdit = (provider) => {
    setEditingId(provider.id);
    setForm({
      name: provider.name,
      contact: provider.contact,
      phone: provider.phone,
      email: provider.email,
      category: provider.category,
      location: provider.location,
      address: provider.address,
      approval: provider.approval,
      status: provider.status,
      subscription: provider.subscription,
      payment: provider.payment,
    });
    setModal("form");
  };

  const saveProvider = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.contact.trim() ||
      !form.phone.trim() ||
      !form.location.trim()
    ) {
      alert("Please fill in the required provider details.");
      return;
    }

    if (editingId) {
      setProviders((prev) =>
        prev.map((p) => (p.id === editingId ? { ...p, ...form } : p)),
      );
    } else {
      setProviders((prev) => [
        {
          ...form,
          id: Date.now(),
          distance: "Not calculated",
          rating: 0,
          reviews: 0,
          joined: new Date().toLocaleDateString("en-IN"),
          plan: "Provider Plan",
          amount: 99,
        },
        ...prev,
      ]);
    }

    setModal("");
  };

  const approveProvider = (provider) => {
    setProviders((prev) =>
      prev.map((p) =>
        p.id === provider.id
          ? { ...p, approval: "Approved", status: "Active" }
          : p,
      ),
    );
    setConfirmAction(null);
  };

  const toggleStatus = (provider) => {
    const nextStatus = provider.status === "Suspended" ? "Active" : "Suspended";

    setProviders((prev) =>
      prev.map((p) =>
        p.id === provider.id ? { ...p, status: nextStatus } : p,
      ),
    );

    setConfirmAction(null);
  };

  const deleteProvider = (provider) => {
    setProviders((prev) => prev.filter((p) => p.id !== provider.id));
    setConfirmAction(null);
  };

  const exportCSV = () => {
    const headers = [
      "Provider",
      "Contact Person",
      "Phone",
      "Email",
      "Category",
      "Location",
      "Approval",
      "Status",
      "Subscription",
      "Payment",
    ];

    const rows = filteredProviders.map((p) => [
      p.name,
      p.contact,
      p.phone,
      p.email,
      p.category,
      p.location,
      p.approval,
      p.status,
      p.subscription,
      p.payment,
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
    link.download = "service-providers.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const SidebarContent = () => (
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
          const active = item.label === "Service Providers";

          return (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenu(false)}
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
        <div className="absolute right-3 top-3">
          <button
            onClick={() => setMobileMenu(false)}
            className="rounded-lg p-2 text-white hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>
        <SidebarContent />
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
                Service Providers
              </h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Manage local service professionals and subscriptions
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
                <span className="font-semibold text-[#245C48]">
                  Service Providers
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#123D32]">
                Service Provider Directory
              </h2>
              <p className="mt-1 text-sm text-[#73786F]">
                Review registrations and manage provider accounts.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={exportCSV}
                className="rounded-xl border border-[#DCD5C8] bg-white px-4 py-3 text-sm font-semibold text-[#245C48] hover:bg-[#E5EEE9]"
              >
                Export CSV
              </button>
              <button
                onClick={openAdd}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#245C48]"
              >
                <Plus size={18} />
                Add Provider
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard
              title="Total Providers"
              value={stats.total}
              subtitle="All registered providers"
              icon={BriefcaseBusiness}
              color="bg-[#E5EEE9] text-[#245C48]"
            />
            <StatCard
              title="Active Providers"
              value={stats.active}
              subtitle="Currently active"
              icon={CheckCircle2}
              color="bg-[#E5EEE9] text-[#245C48]"
            />
            <StatCard
              title="Pending Approval"
              value={stats.pending}
              subtitle="Awaiting review"
              icon={Clock}
              color="bg-[#FFF4DD] text-[#A77B35]"
            />
            <StatCard
              title="Suspended"
              value={stats.suspended}
              subtitle="Restricted accounts"
              icon={Ban}
              color="bg-[#FCEBE7] text-[#B65A45]"
            />
            <StatCard
              title="Subscribed"
              value={stats.subscribed}
              subtitle="Active ₹99 plans"
              icon={CreditCard}
              color="bg-[#F2EBDD] text-[#967344]"
            />
          </div>

          <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h3 className="font-bold text-[#123D32]">
                  All Service Providers
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  {filteredProviders.length} providers found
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
                    placeholder="Search providers..."
                    className="w-full rounded-xl border border-[#E9E2D5] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option>All Categories</option>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={approvalFilter}
                  onChange={(e) => setApprovalFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option>All Statuses</option>
                  <option>Pending</option>
                  <option>Approved</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Suspended</option>
                </select>
                <select
                  value={subscriptionFilter}
                  onChange={(e) => setSubscriptionFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option>All Subscriptions</option>
                  <option>Active</option>
                  <option>Pending</option>
                  <option>Expired</option>
                </select>
              </div>
            </div>

            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[1050px] text-left">
                <thead>
                  <tr className="border-y border-[#EEE9DF] bg-[#FBF8F1] text-xs uppercase tracking-wide text-[#73786F]">
                    <th className="px-4 py-4 font-semibold">Provider</th>
                    <th className="px-4 py-4 font-semibold">Category</th>
                    <th className="px-4 py-4 font-semibold">Location</th>
                    <th className="px-4 py-4 font-semibold">Rating</th>
                    <th className="px-4 py-4 font-semibold">Approval</th>
                    <th className="px-4 py-4 font-semibold">Subscription</th>
                    <th className="px-4 py-4 font-semibold">Account</th>
                    <th className="px-4 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE4]">
                  {filteredProviders.map((provider) => (
                    <tr
                      key={provider.id}
                      className="transition hover:bg-[#FBF8F1]/70"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] font-bold text-[#245C48]">
                            {provider.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#252C28]">
                              {provider.name}
                            </p>
                            <p className="mt-1 text-xs text-[#73786F]">
                              {provider.contact}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-[#3D4942]">
                        {provider.category}
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm text-[#3D4942]">
                          {provider.location}
                        </p>
                        <p className="mt-1 text-xs text-[#92958D]">
                          {provider.distance}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1 text-sm font-semibold text-[#967344]">
                          <Star size={15} fill="currentColor" />
                          {provider.rating ? provider.rating : "—"}
                        </div>
                        <p className="mt-1 text-xs text-[#92958D]">
                          {provider.reviews} reviews
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge value={provider.approval} />
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge value={provider.subscription} />
                        <p className="mt-1 text-xs text-[#92958D]">₹99/month</p>
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge value={provider.status} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => {
                              setSelected(provider);
                              setModal("view");
                            }}
                            title="View"
                            className="rounded-lg p-2 text-[#245C48] hover:bg-[#E5EEE9]"
                          >
                            <Eye size={17} />
                          </button>
                          <button
                            onClick={() => openEdit(provider)}
                            title="Edit"
                            className="rounded-lg p-2 text-[#967344] hover:bg-[#F2EBDD]"
                          >
                            <Edit size={17} />
                          </button>
                          <button
                            onClick={() =>
                              setConfirmAction({ type: "delete", provider })
                            }
                            title="Delete"
                            className="rounded-lg p-2 text-[#B65A45] hover:bg-[#FCEBE7]"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredProviders.length === 0 && (
                <div className="py-12 text-center text-sm text-[#73786F]">
                  No service providers found.
                </div>
              )}
            </div>

            <div className="space-y-3 lg:hidden">
              {filteredProviders.map((provider) => (
                <div
                  key={provider.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EEE9] font-bold text-[#245C48]">
                        {provider.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#123D32]">
                          {provider.name}
                        </p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          {provider.category} · {provider.location}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelected(provider);
                        setModal("view");
                      }}
                      className="rounded-lg p-2 text-[#245C48] hover:bg-[#E5EEE9]"
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <StatusBadge value={provider.approval} />
                    <StatusBadge value={provider.subscription} />
                    <StatusBadge value={provider.status} />
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#EEE9DF] pt-3">
                    <span className="text-xs text-[#73786F]">₹99 / month</span>
                    <div className="flex gap-2">
                      {provider.approval === "Pending" && (
                        <button
                          onClick={() =>
                            setConfirmAction({ type: "approve", provider })
                          }
                          className="rounded-lg bg-[#245C48] px-3 py-2 text-xs font-semibold text-white"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        onClick={() => openEdit(provider)}
                        className="rounded-lg border border-[#E9E2D5] px-3 py-2 text-xs font-semibold text-[#245C48]"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() =>
                          setConfirmAction({ type: "delete", provider })
                        }
                        className="rounded-lg border border-[#F0D9D3] px-3 py-2 text-xs font-semibold text-[#B65A45]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredProviders.length === 0 && (
                <div className="py-10 text-center text-sm text-[#73786F]">
                  No service providers found.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E2D5] bg-[#F2EBDD] p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 shrink-0 text-[#967344]" size={22} />
              <div>
                <h3 className="font-bold text-[#123D32]">
                  Provider Subscription Policy
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#62685F]">
                  Service providers are charged ₹99 per month. Review provider
                  details before approval. Subscription payment verification and
                  automatic account restrictions should be connected to the
                  backend and payment gateway.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {modal === "form" && (
        <Modal
          title={editingId ? "Edit Service Provider" : "Add Service Provider"}
          subtitle="Enter the provider's business and contact information."
          onClose={() => setModal("")}
          wide
        >
          <form onSubmit={saveProvider} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField label="Business / Provider Name *">
                <Input
                  required
                  value={form.name}
                  onChange={(e) => updateForm("name", e.target.value)}
                  placeholder="Enter business name"
                />
              </FormField>
              <FormField label="Contact Person *">
                <Input
                  required
                  value={form.contact}
                  onChange={(e) => updateForm("contact", e.target.value)}
                  placeholder="Enter contact person"
                />
              </FormField>
              <FormField label="Mobile Number *">
                <Input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateForm("phone", e.target.value)}
                  placeholder="Enter mobile number"
                />
              </FormField>
              <FormField label="Email Address">
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateForm("email", e.target.value)}
                  placeholder="Enter email address"
                />
              </FormField>
              <FormField label="Service Category">
                <Select
                  value={form.category}
                  onChange={(e) => updateForm("category", e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </Select>
              </FormField>
              <FormField label="City / Location *">
                <Input
                  required
                  value={form.location}
                  onChange={(e) => updateForm("location", e.target.value)}
                  placeholder="Enter city"
                />
              </FormField>
              <div className="md:col-span-2">
                <FormField label="Business Address">
                  <Input
                    value={form.address}
                    onChange={(e) => updateForm("address", e.target.value)}
                    placeholder="Enter complete address"
                  />
                </FormField>
              </div>
            </div>

            <div className="rounded-xl border border-[#E9E2D5] bg-white p-4">
              <h3 className="mb-4 text-sm font-bold text-[#123D32]">
                Account & Subscription
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField label="Approval Status">
                  <Select
                    value={form.approval}
                    onChange={(e) => updateForm("approval", e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </Select>
                </FormField>
                <FormField label="Account Status">
                  <Select
                    value={form.status}
                    onChange={(e) => updateForm("status", e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Suspended</option>
                  </Select>
                </FormField>
                <FormField label="Subscription">
                  <Select
                    value={form.subscription}
                    onChange={(e) => updateForm("subscription", e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Active</option>
                    <option>Expired</option>
                  </Select>
                </FormField>
                <FormField label="Payment Status">
                  <Select
                    value={form.payment}
                    onChange={(e) => updateForm("payment", e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                  </Select>
                </FormField>
              </div>
              <p className="mt-3 text-xs text-[#73786F]">
                Provider subscription price: ₹99 per month.
              </p>
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E9E2D5] pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => setModal("")}
                className="rounded-xl border border-[#DCD5C8] px-5 py-3 text-sm font-semibold text-[#73786F]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
              >
                {editingId ? "Save Changes" : "Add Provider"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {modal === "view" && selected && (
        <Modal
          title="Provider Details"
          subtitle="Service provider information and account status."
          onClose={() => setModal("")}
          wide
        >
          <div className="mb-5 flex items-center gap-4 rounded-xl bg-[#E5EEE9] p-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#245C48] text-xl font-bold text-white">
              {selected.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-[#123D32]">{selected.name}</h3>
              <p className="mt-1 text-sm text-[#73786F]">
                {selected.category} · {selected.location}
              </p>
            </div>
            <StatusBadge value={selected.status} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              ["Contact Person", selected.contact, Users],
              ["Phone Number", selected.phone, Phone],
              ["Email Address", selected.email, Mail],
              ["Location", selected.address, MapPin],
              ["Joined Date", selected.joined, CalendarDays],
              [
                "Rating",
                selected.rating
                  ? `${selected.rating} / 5 (${selected.reviews} reviews)`
                  : "No ratings yet",
                Star,
              ],
              ["Approval", selected.approval, ShieldCheck],
              [
                "Subscription",
                `${selected.subscription} · ₹99/month`,
                CreditCard,
              ],
              ["Payment Status", selected.payment, IndianRupee],
            ].map(([label, value, Icon]) => (
              <div
                key={label}
                className="rounded-xl border border-[#E9E2D5] bg-white p-4"
              >
                <div className="mb-2 flex items-center gap-2 text-xs text-[#73786F]">
                  <Icon size={15} />
                  {label}
                </div>
                <p className="break-words text-sm font-semibold text-[#252C28]">
                  {value || "Not provided"}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-[#E9E2D5] pt-5">
            {selected.approval === "Pending" && (
              <button
                onClick={() => {
                  approveProvider(selected);
                  setSelected({
                    ...selected,
                    approval: "Approved",
                    status: "Active",
                  });
                }}
                className="rounded-xl bg-[#245C48] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Approve Provider
              </button>
            )}
            <button
              onClick={() => {
                setModal("");
                openEdit(selected);
              }}
              className="rounded-xl border border-[#DCD5C8] px-4 py-2.5 text-sm font-semibold text-[#245C48]"
            >
              Edit Details
            </button>
          </div>
        </Modal>
      )}

      {confirmAction && (
        <Modal
          title={
            confirmAction.type === "approve"
              ? "Approve Provider"
              : confirmAction.type === "delete"
                ? "Delete Provider"
                : confirmAction.provider.status === "Suspended"
                  ? "Activate Provider"
                  : "Suspend Provider"
          }
          subtitle="Please confirm this action."
          onClose={() => setConfirmAction(null)}
        >
          <p className="text-sm leading-6 text-[#62685F]">
            {confirmAction.type === "approve"
              ? `Approve ${confirmAction.provider.name}? The provider account will become active.`
              : confirmAction.type === "delete"
                ? `Are you sure you want to delete ${confirmAction.provider.name} from this demo list?`
                : `Are you sure you want to ${confirmAction.provider.status === "Suspended" ? "activate" : "suspend"} ${confirmAction.provider.name}?`}
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setConfirmAction(null)}
              className="rounded-xl border border-[#DCD5C8] px-4 py-2.5 text-sm font-semibold text-[#73786F]"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (confirmAction.type === "approve")
                  approveProvider(confirmAction.provider);
                else if (confirmAction.type === "delete")
                  deleteProvider(confirmAction.provider);
                else toggleStatus(confirmAction.provider);
              }}
              className="rounded-xl bg-[#123D32] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Confirm
            </button>
          </div>
        </Modal>
      )}

      <div className="px-4 pb-6 text-center text-xs text-[#92958D] lg:ml-[285px]">
        ApartmentHub · Service Provider Management · Frontend Demo
      </div>
    </div>
  );
}
