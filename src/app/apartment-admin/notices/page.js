"use client";

import { useMemo, useState } from "react";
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
  X,
  MapPin,
  CalendarDays,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Megaphone,
  Send,
  Archive,
  FileText,
  Menu,
} from "lucide-react";

const initialNotices = [
  {
    id: 1,
    title: "Monthly Maintenance Payment",
    category: "Maintenance",
    priority: "Important",
    audience: "All Residents",
    blocks: [],
    description:
      "All residents are requested to complete their monthly maintenance payment before the 10th of this month. Please contact the apartment office for payment assistance.",
    publishDate: "2026-12-25",
    expiryDate: "2027-01-10",
    status: "Published",
    createdAt: "25 Dec 2026",
  },
  {
    id: 2,
    title: "Water Tank Cleaning",
    category: "Maintenance",
    priority: "Urgent",
    audience: "All Residents",
    blocks: [],
    description:
      "Water tank cleaning work is scheduled. Residents are requested to store sufficient water in advance. Water supply may be temporarily interrupted during the maintenance work.",
    publishDate: "2026-12-27",
    expiryDate: "2027-01-02",
    status: "Published",
    createdAt: "27 Dec 2026",
  },
  {
    id: 3,
    title: "Parking Area Maintenance",
    category: "General",
    priority: "Normal",
    audience: "Selected Blocks",
    blocks: ["Block A", "Block B"],
    description:
      "Parking area maintenance work will be carried out. Please cooperate with the maintenance team and avoid parking in the marked area.",
    publishDate: "2026-12-30",
    expiryDate: "2027-01-05",
    status: "Scheduled",
    createdAt: "28 Dec 2026",
  },
  {
    id: 4,
    title: "Annual General Body Meeting",
    category: "Meeting",
    priority: "Important",
    audience: "All Residents",
    blocks: [],
    description:
      "The annual general body meeting will be conducted in the community hall. All apartment owners are requested to attend.",
    publishDate: "2026-12-20",
    expiryDate: "2026-12-28",
    status: "Expired",
    createdAt: "18 Dec 2026",
  },
  {
    id: 5,
    title: "Festival Celebration",
    category: "Event",
    priority: "Normal",
    audience: "All Residents",
    blocks: [],
    description:
      "Community festival celebrations will be organized in the apartment premises. All residents are welcome to participate.",
    publishDate: "2026-12-29",
    expiryDate: "2027-01-03",
    status: "Draft",
    createdAt: "28 Dec 2026",
  },
];

const initialForm = {
  title: "",
  category: "General",
  priority: "Normal",
  audience: "All Residents",
  blocks: [],
  description: "",
  publishDate: "2026-12-29",
  expiryDate: "",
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
    icon: Settings2,
  },
  { label: "Blocks", href: "/apartment-admin/blocks", icon: Building2 },
  { label: "Floors", href: "/apartment-admin/floors", icon: Layers3 },
  { label: "Flats", href: "/apartment-admin/flats", icon: Grid2X2 },
  { label: "Owners", href: "/apartment-admin/owners", icon: Users },
  { label: "Tenants", href: "/apartment-admin/tenants", icon: UserRound },
  { label: "Maintenance", href: "/apartment-admin/maintenance", icon: Wallet },
  { label: "Expenses", href: "/apartment-admin/expenses", icon: Receipt },
  { label: "Notices", href: "/apartment-admin/notices", icon: Bell },
];

function formatDate(date) {
  if (!date) return "—";

  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getStatus(notice) {
  if (notice.status === "Draft" || notice.status === "Archived") {
    return notice.status;
  }

  const today = new Date().toISOString().slice(0, 10);

  if (notice.expiryDate && notice.expiryDate < today) {
    return "Expired";
  }

  if (notice.publishDate > today) {
    return "Scheduled";
  }

  return "Published";
}

function StatusBadge({ status }) {
  const styles = {
    Published: "bg-[#E5EEE9] text-[#245C48]",
    Scheduled: "bg-[#F5EEDC] text-[#94753C]",
    Expired: "bg-[#F3E8E5] text-[#A35D4D]",
    Draft: "bg-[#F0EDE6] text-[#73786F]",
    Archived: "bg-[#EEECE8] text-[#73786F]",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || styles.Draft}`}
    >
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    Normal: "bg-[#E5EEE9] text-[#245C48]",
    Important: "bg-[#F5EEDC] text-[#94753C]",
    Urgent: "bg-[#F3E8E5] text-[#A35D4D]",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[priority] || styles.Normal}`}
    >
      {priority}
    </span>
  );
}

function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#73786F]">{label}</p>
          <p className="mt-2 text-3xl font-bold text-[#123D32]">{value}</p>
        </div>

        <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

export default function NoticesPage() {
  const [notices, setNotices] = useState(initialNotices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [modal, setModal] = useState(null);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [message, setMessage] = useState("");

  const stats = useMemo(() => {
    const activeNotices = notices.filter(
      (notice) => notice.status !== "Archived",
    );

    return [
      {
        label: "Total Notices",
        value: activeNotices.length,
        icon: Megaphone,
      },
      {
        label: "Published",
        value: activeNotices.filter(
          (notice) => getStatus(notice) === "Published",
        ).length,
        icon: CheckCircle2,
      },
      {
        label: "Scheduled",
        value: activeNotices.filter(
          (notice) => getStatus(notice) === "Scheduled",
        ).length,
        icon: Clock,
      },
      {
        label: "Drafts",
        value: activeNotices.filter((notice) => notice.status === "Draft")
          .length,
        icon: FileText,
      },
    ];
  }, [notices]);

  const filteredNotices = useMemo(() => {
    return notices.filter((notice) => {
      const matchesSearch =
        notice.title.toLowerCase().includes(search.toLowerCase()) ||
        notice.description.toLowerCase().includes(search.toLowerCase());

      const status = getStatus(notice);

      return (
        matchesSearch &&
        (statusFilter === "All" || status === statusFilter) &&
        (priorityFilter === "All" || notice.priority === priorityFilter) &&
        (categoryFilter === "All" || notice.category === categoryFilter)
      );
    });
  }, [notices, search, statusFilter, priorityFilter, categoryFilter]);

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const openCreate = () => {
    setForm({
      ...initialForm,
      publishDate: new Date().toISOString().slice(0, 10),
    });
    setErrors({});
    setSelectedNotice(null);
    setModal("create");
  };

  const openEdit = (notice) => {
    setSelectedNotice(notice);
    setForm({
      ...notice,
      blocks: [...notice.blocks],
    });
    setErrors({});
    setModal("edit");
  };

  const openView = (notice) => {
    setSelectedNotice(notice);
    setModal("view");
  };

  const updateField = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const toggleBlock = (block) => {
    setForm((prev) => ({
      ...prev,
      blocks: prev.blocks.includes(block)
        ? prev.blocks.filter((item) => item !== block)
        : [...prev.blocks, block],
    }));

    setErrors((prev) => ({
      ...prev,
      blocks: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Notice title is required.";
    }

    if (!form.description.trim()) {
      newErrors.description = "Please enter notice details.";
    }

    if (!form.publishDate) {
      newErrors.publishDate = "Publish date is required.";
    }

    if (form.expiryDate && form.expiryDate < form.publishDate) {
      newErrors.expiryDate = "Expiry date cannot be before publish date.";
    }

    if (form.audience === "Selected Blocks" && form.blocks.length === 0) {
      newErrors.blocks = "Select at least one block.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const saveNotice = (status) => {
    if (!validateForm()) return;

    const noticeData = {
      ...form,
      status,
      blocks: form.audience === "All Residents" ? [] : form.blocks,
      createdAt:
        selectedNotice?.createdAt || new Date().toLocaleDateString("en-IN"),
    };

    if (modal === "edit" && selectedNotice) {
      setNotices((prev) =>
        prev.map((notice) =>
          notice.id === selectedNotice.id
            ? { ...notice, ...noticeData }
            : notice,
        ),
      );

      showMessage("Notice updated successfully.");
    } else {
      setNotices((prev) => [
        {
          ...noticeData,
          id: Date.now(),
        },
        ...prev,
      ]);

      showMessage(
        status === "Published"
          ? "Notice published successfully."
          : "Draft saved successfully.",
      );
    }

    setModal(null);
  };

  const deleteNotice = (notice) => {
    if (!window.confirm(`Delete "${notice.title}"?`)) return;

    setNotices((prev) => prev.filter((item) => item.id !== notice.id));

    showMessage("Notice deleted successfully.");
  };

  const archiveNotice = (notice) => {
    setNotices((prev) =>
      prev.map((item) =>
        item.id === notice.id ? { ...item, status: "Archived" } : item,
      ),
    );

    showMessage("Notice archived successfully.");
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {message && (
        <div className="fixed right-5 top-5 z-[100] flex items-center gap-3 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={18} />
          {message}
          <button onClick={() => setMessage("")}>
            <X size={16} />
          </button>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* MOBILE SIDEBAR OVERLAY */}
        {sidebarOpen && (
          <button
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          />
        )}

        {/* SIDEBAR */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-[303px] flex-col bg-[#123D32] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* LOGO */}
          <div className="flex h-[132px] items-center justify-between border-b border-white/10 px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
                <Building2 size={27} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">ApartmentHub</h2>
                <p className="text-xs text-white/60">Community Management</p>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          {/* COMMUNITY */}
          <div className="border-b border-white/10 px-7 py-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Current Apartment
            </p>

            <h3 className="mt-3 text-base font-bold text-white">
              Green Valley Residency
            </h3>

            <p className="mt-2 flex items-center gap-2 text-xs text-white/60">
              <MapPin size={14} />
              Nellore, Andhra Pradesh
            </p>
          </div>

          {/* NAVIGATION */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-5 py-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
              Main Menu
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = item.label === "Notices";

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-4 rounded-xl px-4 py-4 text-sm transition-all duration-200 ${
                    active
                      ? "bg-[#C5A46D] font-bold text-[#123D32] shadow-sm"
                      : "font-medium text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} strokeWidth={2} />
                  <span>{item.label}</span>

                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-[#123D32]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* ADMIN PROFILE */}
          <div className="border-t border-white/10 p-5">
            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C5A46D] font-bold text-[#123D32]">
                GA
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  Green Valley Admin
                </p>
                <p className="mt-1 text-xs text-white/50">Approved Account</p>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1">
          {/* TOP HEADER */}
          <header className="sticky top-0 z-20 flex h-[94px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1] px-4 sm:px-8 lg:px-10">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl p-2 hover:bg-[#E9E2D5] lg:hidden"
              >
                <Menu size={23} />
              </button>

              <div>
                <p className="text-xs text-[#73786F]">Apartment Management</p>

                <h1 className="mt-1 text-xl font-bold text-[#252C28] sm:text-2xl">
                  Notices & Announcements
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-3 text-[#245C48] transition hover:bg-[#E5EEE9]">
                <Bell size={20} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
              </button>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                GA
              </div>
            </div>
          </header>

          {/* PAGE BODY */}
          <div className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-7 lg:p-10">
            {/* PAGE TITLE */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold text-[#123D32] sm:text-3xl">
                  Community Notices
                </h2>

                <p className="mt-2 text-sm text-[#73786F]">
                  Create, publish and manage apartment announcements.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start rounded-xl border border-[#D9E5DE] bg-[#E5EEE9] px-4 py-3 text-xs font-medium text-[#245C48] sm:self-auto">
                <CheckCircle2 size={17} />
                Admin access active
              </div>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <StatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  icon={stat.icon}
                />
              ))}
            </div>

            {/* FILTERS */}
            <div className="rounded-2xl border border-[#E9E2D5] bg-white p-4 shadow-sm sm:p-5">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A39B8D]"
                    size={18}
                  />

                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search notices..."
                    className="w-full rounded-xl border border-[#E9E2D5] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#245C48]"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                >
                  {[
                    "All",
                    "Published",
                    "Scheduled",
                    "Expired",
                    "Draft",
                    "Archived",
                  ].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>

                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                >
                  {["All", "Normal", "Important", "Urgent"].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                >
                  {[
                    "All",
                    "General",
                    "Maintenance",
                    "Meeting",
                    "Event",
                    "Emergency",
                  ].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* NOTICE TABLE */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#123D32]">
                  All Notices
                </h3>

                <p className="text-xs text-[#73786F]">
                  {filteredNotices.length} records found
                </p>
              </div>

              {filteredNotices.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#D9D1C3] bg-white py-16 text-center">
                  <Megaphone size={38} className="mx-auto text-[#C5A46D]" />

                  <h3 className="mt-4 font-bold text-[#123D32]">
                    No notices found
                  </h3>

                  <p className="mt-1 text-sm text-[#73786F]">
                    Try changing your filters or create a new notice.
                  </p>

                  <button
                    onClick={openCreate}
                    className="mt-5 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white"
                  >
                    Create Notice
                  </button>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
                  {/* DESKTOP TABLE */}
                  <div className="hidden overflow-x-auto lg:block">
                    <table className="w-full min-w-[1050px] text-left">
                      <thead className="bg-[#F2EFE6] text-xs uppercase tracking-wider text-[#73786F]">
                        <tr>
                          <th className="px-5 py-5">Notice</th>
                          <th className="px-5 py-5">Audience</th>
                          <th className="px-5 py-5">Priority</th>
                          <th className="px-5 py-5">Publish Date</th>
                          <th className="px-5 py-5">Expiry Date</th>
                          <th className="px-5 py-5">Status</th>
                          <th className="px-5 py-5 text-right">Actions</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#F0ECE4]">
                        {filteredNotices.map((notice) => (
                          <tr
                            key={notice.id}
                            className="transition hover:bg-[#FBF8F1]"
                          >
                            <td className="px-5 py-5">
                              <p className="font-bold text-[#252C28]">
                                {notice.title}
                              </p>

                              <p className="mt-1 text-xs text-[#73786F]">
                                {notice.category}
                              </p>
                            </td>

                            <td className="px-5 py-5 text-sm">
                              <p>{notice.audience}</p>

                              {notice.blocks.length > 0 && (
                                <p className="mt-1 text-xs text-[#73786F]">
                                  {notice.blocks.join(", ")}
                                </p>
                              )}
                            </td>

                            <td className="px-5 py-5">
                              <PriorityBadge priority={notice.priority} />
                            </td>

                            <td className="px-5 py-5 text-sm">
                              {formatDate(notice.publishDate)}
                            </td>

                            <td className="px-5 py-5 text-sm">
                              {formatDate(notice.expiryDate)}
                            </td>

                            <td className="px-5 py-5">
                              <StatusBadge status={getStatus(notice)} />
                            </td>

                            <td className="px-5 py-5">
                              <div className="flex justify-end gap-1">
                                <button
                                  onClick={() => openView(notice)}
                                  title="View"
                                  className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                                >
                                  <Eye size={18} />
                                </button>

                                <button
                                  onClick={() => openEdit(notice)}
                                  title="Edit"
                                  className="rounded-lg p-2 text-[#73786F] hover:bg-[#F5EEDC] hover:text-[#94753C]"
                                >
                                  <Pencil size={18} />
                                </button>

                                {notice.status !== "Archived" && (
                                  <button
                                    onClick={() => archiveNotice(notice)}
                                    title="Archive"
                                    className="rounded-lg p-2 text-[#73786F] hover:bg-[#F4F1E9]"
                                  >
                                    <Archive size={18} />
                                  </button>
                                )}

                                <button
                                  onClick={() => deleteNotice(notice)}
                                  title="Delete"
                                  className="rounded-lg p-2 text-[#A35D4D] hover:bg-[#F3E8E5]"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* MOBILE CARDS */}
                  <div className="divide-y divide-[#F0ECE4] lg:hidden">
                    {filteredNotices.map((notice) => (
                      <div key={notice.id} className="space-y-4 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-bold text-[#123D32]">
                              {notice.title}
                            </h4>

                            <p className="mt-1 text-xs text-[#73786F]">
                              {notice.category} · {notice.audience}
                            </p>
                          </div>

                          <StatusBadge status={getStatus(notice)} />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <PriorityBadge priority={notice.priority} />

                          <span className="text-xs text-[#73786F]">
                            Publish: {formatDate(notice.publishDate)}
                          </span>
                        </div>

                        <div className="flex justify-end gap-2 border-t border-[#F0ECE4] pt-3">
                          <button
                            onClick={() => openView(notice)}
                            className="rounded-lg bg-[#E5EEE9] p-2 text-[#245C48]"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => openEdit(notice)}
                            className="rounded-lg bg-[#F5EEDC] p-2 text-[#94753C]"
                          >
                            <Pencil size={17} />
                          </button>

                          {notice.status !== "Archived" && (
                            <button
                              onClick={() => archiveNotice(notice)}
                              className="rounded-lg bg-[#F4F1E9] p-2"
                            >
                              <Archive size={17} />
                            </button>
                          )}

                          <button
                            onClick={() => deleteNotice(notice)}
                            className="rounded-lg bg-[#F3E8E5] p-2 text-[#A35D4D]"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* DEMO NOTICE */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#E9E2D5] bg-[#F7EEDC] p-5">
              <AlertCircle
                className="mt-0.5 shrink-0 text-[#94753C]"
                size={20}
              />

              <div>
                <p className="font-semibold text-[#755C32]">
                  Frontend demo data
                </p>

                <p className="mt-1 text-sm leading-6 text-[#8B7653]">
                  Notices are currently stored in this page's temporary frontend
                  state. They are not connected to a database. Publishing does
                  not send WhatsApp messages, push notifications or emails.
                  Laravel integration will be added later.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* CREATE / EDIT / VIEW MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-3 sm:p-6">
          <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E2D5] px-5 py-5 sm:px-7">
              <div>
                <h2 className="text-lg font-bold text-[#123D32]">
                  {modal === "create"
                    ? "Create New Notice"
                    : modal === "edit"
                      ? "Edit Notice"
                      : "Notice Details"}
                </h2>

                <p className="mt-1 text-xs text-[#73786F]">
                  {modal === "view"
                    ? "Review announcement information"
                    : "Fill in the notice information below"}
                </p>
              </div>

              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 hover:bg-[#F4F1E9]"
              >
                <X size={20} />
              </button>
            </div>

            {/* VIEW MODAL */}
            {modal === "view" && selectedNotice ? (
              <div className="space-y-5 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={getStatus(selectedNotice)} />
                  <PriorityBadge priority={selectedNotice.priority} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#73786F]">
                    Notice title
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-[#123D32]">
                    {selectedNotice.title}
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F4F1E9] p-4">
                    <p className="text-xs text-[#73786F]">Category</p>
                    <p className="mt-1 font-semibold">
                      {selectedNotice.category}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4F1E9] p-4">
                    <p className="text-xs text-[#73786F]">Audience</p>
                    <p className="mt-1 font-semibold">
                      {selectedNotice.audience}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4F1E9] p-4">
                    <p className="text-xs text-[#73786F]">Publish date</p>
                    <p className="mt-1 font-semibold">
                      {formatDate(selectedNotice.publishDate)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4F1E9] p-4">
                    <p className="text-xs text-[#73786F]">Expiry date</p>
                    <p className="mt-1 font-semibold">
                      {formatDate(selectedNotice.expiryDate)}
                    </p>
                  </div>
                </div>

                {selectedNotice.blocks.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-[#73786F]">
                      Selected blocks
                    </p>

                    <p className="mt-1 text-sm">
                      {selectedNotice.blocks.join(", ")}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#73786F]">
                    Description
                  </p>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#4F574F]">
                    {selectedNotice.description}
                  </p>
                </div>

                <button
                  onClick={() => setModal(null)}
                  className="w-full rounded-xl bg-[#123D32] py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                >
                  Close
                </button>
              </div>
            ) : (
              /* CREATE / EDIT FORM */
              <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 sm:p-7">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Notice Title *
                  </label>

                  <input
                    value={form.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    placeholder="Enter notice title"
                    className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />

                  {errors.title && (
                    <p className="mt-1 text-xs text-red-600">{errors.title}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Category
                    </label>

                    <select
                      value={form.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      className="w-full rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                    >
                      {[
                        "General",
                        "Maintenance",
                        "Meeting",
                        "Event",
                        "Emergency",
                      ].map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Priority
                    </label>

                    <select
                      value={form.priority}
                      onChange={(e) => updateField("priority", e.target.value)}
                      className="w-full rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                    >
                      {["Normal", "Important", "Urgent"].map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Target Audience
                  </label>

                  <select
                    value={form.audience}
                    onChange={(e) => updateField("audience", e.target.value)}
                    className="w-full rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                  >
                    <option>All Residents</option>
                    <option>Selected Blocks</option>
                  </select>
                </div>

                {form.audience === "Selected Blocks" && (
                  <div className="rounded-xl border border-[#E9E2D5] p-4">
                    <label className="mb-3 block text-sm font-semibold">
                      Select Blocks *
                    </label>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {["Block A", "Block B", "Block C", "Block D"].map(
                        (block) => (
                          <label
                            key={block}
                            className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#F4F1E9] p-3 text-sm"
                          >
                            <input
                              type="checkbox"
                              checked={form.blocks.includes(block)}
                              onChange={() => toggleBlock(block)}
                              className="accent-[#245C48]"
                            />
                            {block}
                          </label>
                        ),
                      )}
                    </div>

                    {errors.blocks && (
                      <p className="mt-2 text-xs text-red-600">
                        {errors.blocks}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Notice Description *
                  </label>

                  <textarea
                    value={form.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    rows={5}
                    placeholder="Write complete announcement details..."
                    className="w-full resize-none rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />

                  {errors.description && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Publish Date *
                    </label>

                    <input
                      type="date"
                      value={form.publishDate}
                      onChange={(e) =>
                        updateField("publishDate", e.target.value)
                      }
                      className="w-full rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                    />

                    {errors.publishDate && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.publishDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Expiry Date
                    </label>

                    <input
                      type="date"
                      value={form.expiryDate}
                      min={form.publishDate}
                      onChange={(e) =>
                        updateField("expiryDate", e.target.value)
                      }
                      className="w-full rounded-xl border border-[#E9E2D5] px-3 py-3 text-sm outline-none focus:border-[#245C48]"
                    />

                    {errors.expiryDate && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.expiryDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* FORM ACTIONS */}
                <div className="flex flex-col-reverse gap-3 border-t border-[#E9E2D5] pt-5 sm:flex-row sm:justify-end">
                  <button
                    onClick={() => setModal(null)}
                    className="rounded-xl border border-[#E9E2D5] px-5 py-3 text-sm font-semibold hover:bg-[#F4F1E9]"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={() => saveNotice("Draft")}
                    className="rounded-xl bg-[#F4F1E9] px-5 py-3 text-sm font-semibold text-[#123D32] hover:bg-[#E9E2D5]"
                  >
                    Save as Draft
                  </button>

                  <button
                    onClick={() => saveNotice("Published")}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                  >
                    <Send size={16} />
                    Publish Notice
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
