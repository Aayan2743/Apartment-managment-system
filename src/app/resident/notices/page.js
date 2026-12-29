"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  LayoutDashboard,
  Bell,
  Wallet,
  Receipt,
  UserRound,
  Wrench,
  MessageSquare,
  MapPin,
  Menu,
  X,
  ChevronRight,
  Search,
  Megaphone,
  CalendarDays,
  Clock,
  Eye,
  Filter,
  CheckCircle2,
  AlertCircle,
  FileText,
  Settings,
  Home,
  ArrowLeft,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "/resident/dashboard", icon: LayoutDashboard },
  { label: "My Apartment", href: "/resident/apartment", icon: Building2 },
  { label: "Maintenance", href: "/resident/maintenance", icon: Wallet },
  { label: "Payment History", href: "/resident/payments", icon: Receipt },
  { label: "Notices", href: "/resident/notices", icon: Bell },
  { label: "Complaints", href: "/resident/complaints", icon: MessageSquare },
  { label: "Service Requests", href: "/resident/services", icon: Wrench },
  { label: "My Profile", href: "/resident/profile", icon: UserRound },
];

const initialNotices = [
  {
    id: 1,
    title: "Monthly Maintenance Payment",
    category: "Maintenance",
    priority: "Important",
    status: "Published",
    audience: "All Residents",
    publishDate: "25 Dec 2026",
    expiryDate: "10 Jan 2027",
    description:
      "Dear Residents, this is a reminder to complete your monthly maintenance payment for January 2027. Please make the payment before the due date to avoid late payment charges. You can contact the apartment management office if you need any assistance.",
    author: "Apartment Management",
    pinned: true,
  },
  {
    id: 2,
    title: "Water Tank Cleaning",
    category: "Maintenance",
    priority: "Urgent",
    status: "Published",
    audience: "All Residents",
    publishDate: "27 Dec 2026",
    expiryDate: "02 Jan 2027",
    description:
      "Water tank cleaning and maintenance work is scheduled for our apartment community. Residents are requested to store sufficient water in advance. Water supply may be temporarily interrupted during the maintenance activity.",
    author: "Maintenance Department",
    pinned: true,
  },
  {
    id: 3,
    title: "Annual General Body Meeting",
    category: "Meeting",
    priority: "Normal",
    status: "Published",
    audience: "All Owners",
    publishDate: "26 Dec 2026",
    expiryDate: "05 Jan 2027",
    description:
      "All apartment owners are requested to attend the Annual General Body Meeting. Important topics including maintenance, community improvements, security and upcoming projects will be discussed.",
    author: "Apartment Committee",
    pinned: false,
  },
  {
    id: 4,
    title: "New Year Community Celebration",
    category: "Events",
    priority: "Normal",
    status: "Published",
    audience: "All Residents",
    publishDate: "24 Dec 2026",
    expiryDate: "01 Jan 2027",
    description:
      "We are happy to invite all residents to our New Year community celebration. Families and children are welcome. Please contact the apartment office for event participation details.",
    author: "Community Committee",
    pinned: false,
  },
  {
    id: 5,
    title: "Parking Area Maintenance",
    category: "General",
    priority: "Important",
    status: "Published",
    audience: "Block A Residents",
    publishDate: "23 Dec 2026",
    expiryDate: "04 Jan 2027",
    description:
      "Parking area maintenance work will be carried out in Block A. Residents are requested to cooperate with the management team and temporarily move vehicles if required.",
    author: "Apartment Management",
    pinned: false,
  },
];

const categories = [
  "All Categories",
  "Maintenance",
  "Meeting",
  "Events",
  "General",
  "Security",
];

const priorities = ["All Priorities", "Urgent", "Important", "Normal"];

function PriorityBadge({ priority }) {
  const styles = {
    Urgent: "bg-[#F3E8E5] text-[#A35D4D]",
    Important: "bg-[#F5EEDC] text-[#94753C]",
    Normal: "bg-[#E5EEE9] text-[#245C48]",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[priority] || styles.Normal}`}
    >
      {priority}
    </span>
  );
}

function CategoryBadge({ category }) {
  return (
    <span className="rounded-full bg-[#F4F1E9] px-3 py-1 text-xs font-medium text-[#73786F]">
      {category}
    </span>
  );
}

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#73786F]">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-[#123D32]">{value}</h3>
          <p className="mt-2 text-xs text-[#73786F]">{subtitle}</p>
        </div>
        <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

export default function ResidentNoticesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notices] = useState(initialNotices);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [priority, setPriority] = useState("All Priorities");
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [activeTab, setActiveTab] = useState("All");

  const filteredNotices = useMemo(() => {
    return notices.filter((notice) => {
      const matchesSearch =
        notice.title.toLowerCase().includes(search.toLowerCase()) ||
        notice.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || notice.category === category;

      const matchesPriority =
        priority === "All Priorities" || notice.priority === priority;

      const matchesTab =
        activeTab === "All" || (activeTab === "Pinned" && notice.pinned);

      return matchesSearch && matchesCategory && matchesPriority && matchesTab;
    });
  }, [notices, search, category, priority, activeTab]);

  const urgentCount = notices.filter((n) => n.priority === "Urgent").length;
  const pinnedCount = notices.filter((n) => n.pinned).length;

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          aria-label="Close sidebar"
        />
      )}

      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-[303px] flex-col bg-[#123D32] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-[132px] items-center justify-between border-b border-white/10 px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
                <Building2 size={27} />
              </div>
              <div>
                <h2 className="text-lg font-bold">ApartmentHub</h2>
                <p className="text-xs text-white/60">Resident Portal</p>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          <div className="border-b border-white/10 px-7 py-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
              My Apartment
            </p>
            <h3 className="mt-3 font-bold">Green Valley Residency</h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-white/60">
              <MapPin size={14} />
              Nellore, Andhra Pradesh
            </p>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-5 py-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
              Resident Menu
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = item.label === "Notices";

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-4 rounded-xl px-4 py-4 text-sm transition-all ${
                    active
                      ? "bg-[#C5A46D] font-bold text-[#123D32]"
                      : "font-medium text-white/75 hover:bg-white/10 hover:text-white"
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
            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C5A46D] font-bold text-[#123D32]">
                RK
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">Rahul Kumar</p>
                <p className="text-xs text-white/50">Flat Owner · A-2-005</p>
              </div>
              <Settings size={17} className="text-white/60" />
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1">
          {/* HEADER */}
          <header className="sticky top-0 z-20 flex h-[94px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1] px-4 sm:px-8 lg:px-10">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl p-2 hover:bg-[#E9E2D5] lg:hidden"
              >
                <Menu size={23} />
              </button>

              <div>
                <p className="text-xs text-[#73786F]">Resident Portal</p>
                <h1 className="mt-1 text-xl font-bold sm:text-2xl">
                  Notices & Announcements
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Bell size={21} className="text-[#245C48]" />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#C5A46D]" />
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                RK
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-7 lg:p-10">
            {/* PAGE INTRO */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-[#94753C]">
                  Community Communication
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#123D32] sm:text-3xl">
                  Community Notices
                </h2>
                <p className="mt-2 text-sm text-[#73786F]">
                  Stay informed about important updates from your apartment
                  management.
                </p>
              </div>

              <a
                href="/resident/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm font-semibold text-[#245C48] hover:bg-[#E5EEE9]"
              >
                <ArrowLeft size={17} />
                Back to Dashboard
              </a>
            </section>

            {/* DEMO INFO */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#E9E2D5] bg-[#F4F1E9] p-4">
              <FileText size={20} className="mt-0.5 shrink-0 text-[#94753C]" />
              <div>
                <p className="text-sm font-semibold text-[#725B31]">
                  Resident announcement board
                </p>
                <p className="mt-1 text-xs leading-5 text-[#73786F]">
                  These are sample announcements for the frontend demonstration.
                  Only published notices intended for your account are
                  displayed.
                </p>
              </div>
            </div>

            {/* STATS */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Notices"
                value={notices.length}
                subtitle="Available announcements"
                icon={Megaphone}
              />
              <StatCard
                title="Urgent Notices"
                value={urgentCount}
                subtitle="Require your attention"
                icon={AlertCircle}
              />
              <StatCard
                title="Pinned Notices"
                value={pinnedCount}
                subtitle="Important community updates"
                icon={CheckCircle2}
              />
              <StatCard
                title="Categories"
                value={categories.length - 1}
                subtitle="Announcement categories"
                icon={FileText}
              />
            </section>

            {/* FILTER PANEL */}
            <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h3 className="font-bold text-[#123D32]">
                    Find an Announcement
                  </h3>
                  <p className="mt-1 text-xs text-[#73786F]">
                    Search and filter published community notices.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["All", "Pinned"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                        activeTab === tab
                          ? "bg-[#123D32] text-white"
                          : "bg-[#F4F1E9] text-[#73786F] hover:bg-[#E5EEE9]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 lg:grid-cols-3">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A39B8D]"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search notices..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#245C48]"
                  />
                </div>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                >
                  {priorities.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            {/* NOTICE LIST */}
            <section>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#123D32]">
                    {activeTab === "Pinned" ? "Pinned Notices" : "All Notices"}
                  </h3>
                  <p className="mt-1 text-xs text-[#73786F]">
                    {filteredNotices.length} announcements found
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#73786F]">
                  <Filter size={15} />
                  Filtered results
                </div>
              </div>

              {filteredNotices.length > 0 ? (
                <div className="grid gap-5 xl:grid-cols-2">
                  {filteredNotices.map((notice) => (
                    <article
                      key={notice.id}
                      className="group rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#C5A46D] hover:shadow-md sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                            <Megaphone size={22} />
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <CategoryBadge category={notice.category} />
                              {notice.pinned && (
                                <span className="rounded-full bg-[#F5EEDC] px-3 py-1 text-xs font-semibold text-[#94753C]">
                                  Pinned
                                </span>
                              )}
                            </div>
                            <h3 className="mt-3 text-base font-bold text-[#123D32] sm:text-lg">
                              {notice.title}
                            </h3>
                          </div>
                        </div>

                        <PriorityBadge priority={notice.priority} />
                      </div>

                      <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#73786F]">
                        {notice.description}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#FBF8F1] p-4">
                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-[#A39B8D]">
                            Published
                          </p>
                          <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-[#252C28]">
                            <CalendarDays
                              size={14}
                              className="text-[#245C48]"
                            />
                            {notice.publishDate}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-[#A39B8D]">
                            Expiry Date
                          </p>
                          <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-[#252C28]">
                            <Clock size={14} className="text-[#94753C]" />
                            {notice.expiryDate}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#F0ECE4] pt-4 sm:flex-row sm:items-center">
                        <div>
                          <p className="text-xs text-[#A39B8D]">Published by</p>
                          <p className="mt-1 text-sm font-semibold text-[#252C28]">
                            {notice.author}
                          </p>
                        </div>

                        <button
                          onClick={() => setSelectedNotice(notice)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48]"
                        >
                          <Eye size={17} />
                          Read Full Notice
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#D9D0C0] bg-white px-5 py-16 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
                    <Search size={28} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#123D32]">
                    No notices found
                  </h3>
                  <p className="mt-2 text-sm text-[#73786F]">
                    Try changing your search term or filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("All Categories");
                      setPriority("All Priorities");
                      setActiveTab("All");
                    }}
                    className="mt-5 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </section>

            {/* FOOTER */}
            <p className="pb-3 text-center text-xs text-[#A39B8D]">
              © 2026 ApartmentHub · Resident Portal
            </p>
          </div>
        </main>
      </div>

      {/* NOTICE DETAILS MODAL */}
      {selectedNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                  <Megaphone size={24} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#94753C]">
                    Community Announcement
                  </p>
                  <p className="mt-1 text-sm text-[#73786F]">
                    Green Valley Residency
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedNotice(null)}
                className="rounded-lg p-2 hover:bg-[#F4F1E9]"
                aria-label="Close notice"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              <CategoryBadge category={selectedNotice.category} />
              <PriorityBadge priority={selectedNotice.priority} />
              {selectedNotice.pinned && (
                <span className="rounded-full bg-[#F5EEDC] px-3 py-1 text-xs font-semibold text-[#94753C]">
                  Pinned Notice
                </span>
              )}
            </div>

            <h2 className="mt-5 text-2xl font-bold leading-tight text-[#123D32]">
              {selectedNotice.title}
            </h2>

            <div className="mt-5 grid gap-4 rounded-xl bg-[#FBF8F1] p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#A39B8D]">Published Date</p>
                <p className="mt-1 text-sm font-semibold text-[#252C28]">
                  {selectedNotice.publishDate}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A39B8D]">Expiry Date</p>
                <p className="mt-1 text-sm font-semibold text-[#252C28]">
                  {selectedNotice.expiryDate}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A39B8D]">Audience</p>
                <p className="mt-1 text-sm font-semibold text-[#252C28]">
                  {selectedNotice.audience}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A39B8D]">Published By</p>
                <p className="mt-1 text-sm font-semibold text-[#252C28]">
                  {selectedNotice.author}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <h3 className="font-bold text-[#123D32]">Notice Details</h3>
              <p className="mt-3 whitespace-pre-line text-sm leading-8 text-[#596159]">
                {selectedNotice.description}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-[#D9E5DE] bg-[#E5EEE9] p-4">
              <CheckCircle2 size={20} className="shrink-0 text-[#245C48]" />
              <p className="text-xs leading-5 text-[#245C48]">
                This announcement is available in your resident portal. Please
                contact apartment management if you need clarification.
              </p>
            </div>

            <button
              onClick={() => setSelectedNotice(null)}
              className="mt-7 w-full rounded-xl bg-[#123D32] py-3.5 text-sm font-semibold text-white transition hover:bg-[#245C48]"
            >
              Close Notice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
