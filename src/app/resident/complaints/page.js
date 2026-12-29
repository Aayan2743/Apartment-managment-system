"use client";

import { useMemo, useRef, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Wrench,
  CreditCard,
  Bell,
  MessageSquare,
  BriefcaseBusiness,
  UserRound,
  Menu,
  X,
  Search,
  Plus,
  ChevronDown,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  CircleDot,
  Paperclip,
  Image as ImageIcon,
  Send,
  Eye,
  Trash2,
  FileText,
  MessageCircle,
  ShieldCheck,
  Filter,
  XCircle,
} from "lucide-react";

const initialComplaints = [
  {
    id: "CMP-2026-001",
    subject: "Water leakage in bathroom",
    category: "Plumbing",
    priority: "High",
    description:
      "There is continuous water leakage from the bathroom ceiling. Please arrange an inspection and repair as soon as possible.",
    date: "2026-12-26",
    status: "In Progress",
    response:
      "Our maintenance team has been assigned. A plumber will visit your flat for inspection.",
    assignedTo: "Maintenance Team",
    images: [],
  },
  {
    id: "CMP-2026-002",
    subject: "Lift not working properly",
    category: "Lift & Elevator",
    priority: "Medium",
    description:
      "The lift in Block A is making unusual sounds and stopping between floors occasionally.",
    date: "2026-12-23",
    status: "Open",
    response: "",
    assignedTo: "Not assigned",
    images: [],
  },
  {
    id: "CMP-2026-003",
    subject: "Street light not working",
    category: "Electrical",
    priority: "Low",
    description: "The street light near the apartment entrance is not working.",
    date: "2026-12-18",
    status: "Resolved",
    response:
      "The electrical team replaced the damaged light and verified that it is working.",
    assignedTo: "Electrical Team",
    images: [],
  },
  {
    id: "CMP-2026-004",
    subject: "Garbage collection delay",
    category: "Housekeeping",
    priority: "Medium",
    description:
      "Garbage collection has been delayed for the last two days near Block B.",
    date: "2026-12-15",
    status: "Closed",
    response:
      "The housekeeping schedule has been corrected. Thank you for bringing this to our attention.",
    assignedTo: "Housekeeping Team",
    images: [],
  },
];

const categories = [
  "Plumbing",
  "Electrical",
  "Lift & Elevator",
  "Housekeeping",
  "Security",
  "Parking",
  "Noise",
  "Common Area",
  "Other",
];

const statusStyles = {
  Open: "bg-amber-50 text-amber-700",
  "In Progress": "bg-sky-50 text-sky-700",
  Resolved: "bg-emerald-50 text-emerald-700",
  Closed: "bg-stone-100 text-stone-600",
};

const priorityStyles = {
  High: "bg-rose-50 text-rose-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-emerald-50 text-emerald-700",
};

function ResidentSidebar({ mobileOpen, setMobileOpen }) {
  const menuItems = [
    { label: "Dashboard", href: "/resident/dashboard", icon: LayoutDashboard },
    { label: "My Apartment", href: "/resident/apartment", icon: Building2 },
    { label: "Maintenance", href: "/resident/maintenance", icon: Wrench },
    { label: "Payment History", href: "/resident/payments", icon: CreditCard },
    { label: "Notices", href: "/resident/notices", icon: Bell },
    { label: "Complaints", href: "/resident/complaints", icon: MessageSquare },
    {
      label: "Service Requests",
      href: "/resident/services",
      icon: BriefcaseBusiness,
    },
    { label: "My Profile", href: "/resident/profile", icon: UserRound },
  ];

  return (
    <>
      {mobileOpen && (
        <button
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[303px] flex-col bg-[#123D32] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[132px] items-center justify-between border-b border-white/10 px-7">
          <a href="/resident/dashboard" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={25} />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">ApartmentHub</h2>
              <p className="mt-1 text-xs text-white/55">Resident Portal</p>
            </div>
          </a>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-white/10 px-6 py-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
            Your Community
          </p>
          <h3 className="text-sm font-semibold">Green Valley Residency</h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-white/55">
            <MapPin size={13} />
            Nellore, Andhra Pradesh
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
            Resident Menu
          </p>

          <div className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = item.href === "/resident/complaints";

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium transition ${
                    active
                      ? "bg-[#C5A46D] text-[#123D32] shadow-lg shadow-black/10"
                      : "text-white/65 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                  {active && <ChevronRight className="ml-auto" size={16} />}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-white/10 p-5">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.07] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A46D] text-sm font-bold text-[#123D32]">
              RK
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Rahul Kumar</p>
              <p className="mt-0.5 text-xs text-white/50">Resident</p>
            </div>
            <ChevronDown size={16} className="text-white/50" />
          </div>
        </div>
      </aside>
    </>
  );
}

function ResidentHeader({ setMobileOpen }) {
  return (
    <header className="sticky top-0 z-30 flex h-[94px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-5 backdrop-blur md:px-8 lg:px-10">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-xl border border-[#E9E2D5] bg-white p-2.5 text-[#123D32] lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div>
          <p className="text-xs font-medium text-[#73786F]">
            Resident Portal / Complaints
          </p>
          <h1 className="mt-1 text-xl font-bold text-[#252C28] md:text-2xl">
            Complaints
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-3 text-[#123D32]">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
        </button>

        <div className="hidden items-center gap-3 border-l border-[#E9E2D5] pl-4 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEE9] text-sm font-bold text-[#123D32]">
            RK
          </div>
          <div>
            <p className="text-sm font-semibold text-[#252C28]">Rahul Kumar</p>
            <p className="text-xs text-[#73786F]">Flat A-2-005</p>
          </div>
        </div>
      </div>
    </header>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#73786F]">{label}</p>
          <h3 className="mt-3 text-3xl font-bold text-[#252C28]">{value}</h3>
          <p className="mt-2 text-xs text-[#73786F]">{description}</p>
        </div>
        <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function ComplaintForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    subject: "",
    category: "",
    priority: "Medium",
    description: "",
  });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFiles = (event) => {
    const selected = Array.from(event.target.files || []);
    const valid = selected.filter(
      (file) => file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024,
    );

    if (valid.length !== selected.length) {
      setError("Only images up to 5 MB each are allowed.");
    } else {
      setError("");
    }

    setFiles((prev) => [...prev, ...valid].slice(0, 3));
    event.target.value = "";
  };

  const submit = (event) => {
    event.preventDefault();

    if (!form.subject.trim() || !form.category || !form.description.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    onSubmit({
      ...form,
      subject: form.subject.trim(),
      description: form.description.trim(),
      images: files.map((file) => file.name),
    });
  };

  return (
    <form
      onSubmit={submit}
      className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-[#E9E2D5] px-5 py-5 md:px-7">
        <div>
          <h2 className="text-lg font-bold text-[#252C28]">
            Submit a Complaint
          </h2>
          <p className="mt-1 text-sm text-[#73786F]">
            Tell the management team what needs attention.
          </p>
        </div>
        <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
          <MessageSquare size={21} />
        </div>
      </div>

      <div className="space-y-5 p-5 md:p-7">
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#252C28]">
            Complaint Subject <span className="text-rose-500">*</span>
          </label>
          <input
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            placeholder="Enter a short title for your complaint"
            maxLength={100}
            className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none transition focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252C28]">
              Category <span className="text-rose-500">*</span>
            </label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252C28]">
              Priority
            </label>
            <select
              value={form.priority}
              onChange={(e) => update("priority", e.target.value)}
              className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#252C28]">
            Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={5}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Describe the issue in detail. Include the location and any relevant information..."
            className="w-full resize-y rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none transition focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#252C28]">
            Attach Images{" "}
            <span className="font-normal text-[#73786F]">
              (Optional, max 3)
            </span>
          </label>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C5A46D] bg-[#FBF8F1] px-4 py-7 text-center transition hover:bg-[#E5EEE9]"
          >
            <ImageIcon size={25} className="text-[#245C48]" />
            <span className="mt-2 text-sm font-semibold text-[#252C28]">
              Upload complaint images
            </span>
            <span className="mt-1 text-xs text-[#73786F]">
              JPG, PNG or WEBP · Up to 5 MB per image
            </span>
          </button>

          {files.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {files.map((file, index) => (
                <span
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-2 rounded-lg bg-[#E5EEE9] px-3 py-2 text-xs text-[#245C48]"
                >
                  <Paperclip size={13} />
                  {file.name}
                  <button
                    type="button"
                    onClick={() =>
                      setFiles((prev) => prev.filter((_, i) => i !== index))
                    }
                    className="ml-1 text-rose-600"
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {error && (
          <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E9E2D5] pt-5 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[#E9E2D5] px-6 py-3 text-sm font-semibold text-[#73786F] hover:bg-[#FBF8F1]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48]"
          >
            <Send size={16} />
            Submit Complaint
          </button>
        </div>
      </div>
    </form>
  );
}

function ComplaintDetails({ complaint, onClose }) {
  if (!complaint) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
          <div>
            <p className="text-xs text-[#73786F]">{complaint.id}</p>
            <h2 className="mt-1 text-lg font-bold text-[#252C28]">
              Complaint Details
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#73786F] hover:bg-[#FBF8F1]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 p-5 md:p-7">
          <div>
            <h3 className="text-xl font-bold text-[#252C28]">
              {complaint.subject}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#73786F]">
              {complaint.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <div className="rounded-xl bg-[#FBF8F1] p-3">
              <p className="text-xs text-[#73786F]">Category</p>
              <p className="mt-2 text-sm font-semibold text-[#252C28]">
                {complaint.category}
              </p>
            </div>
            <div className="rounded-xl bg-[#FBF8F1] p-3">
              <p className="text-xs text-[#73786F]">Priority</p>
              <p className="mt-2 text-sm font-semibold text-[#252C28]">
                {complaint.priority}
              </p>
            </div>
            <div className="rounded-xl bg-[#FBF8F1] p-3">
              <p className="text-xs text-[#73786F]">Status</p>
              <p className="mt-2 text-sm font-semibold text-[#252C28]">
                {complaint.status}
              </p>
            </div>
            <div className="rounded-xl bg-[#FBF8F1] p-3">
              <p className="text-xs text-[#73786F]">Submitted</p>
              <p className="mt-2 text-sm font-semibold text-[#252C28]">
                {new Date(complaint.date + "T00:00:00").toLocaleDateString(
                  "en-IN",
                )}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E9E2D5] p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#245C48]" />
              <h4 className="font-semibold text-[#252C28]">
                Management Response
              </h4>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#73786F]">
              {complaint.response ||
                "Your complaint has been received. The management team has not added a response yet."}
            </p>
            <p className="mt-3 text-xs text-[#73786F]">
              Assigned to: {complaint.assignedTo || "Not assigned"}
            </p>
          </div>

          {complaint.images?.length > 0 && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-[#252C28]">
                Attached Images
              </h4>
              <div className="flex flex-wrap gap-2">
                {complaint.images.map((image, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-[#E5EEE9] px-3 py-2 text-xs text-[#245C48]"
                  >
                    {image}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full rounded-xl bg-[#123D32] py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResidentComplaintsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [complaints, setComplaints] = useState(initialComplaints);
  const [showForm, setShowForm] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [success, setSuccess] = useState("");

  const stats = useMemo(
    () => ({
      total: complaints.length,
      open: complaints.filter((item) => item.status === "Open").length,
      progress: complaints.filter((item) => item.status === "In Progress")
        .length,
      resolved: complaints.filter((item) =>
        ["Resolved", "Closed"].includes(item.status),
      ).length,
    }),
    [complaints],
  );

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const matchesSearch =
        item.subject.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [complaints, search, statusFilter, categoryFilter]);

  const handleSubmit = (data) => {
    const newComplaint = {
      ...data,
      id: `CMP-2026-${String(complaints.length + 1).padStart(3, "0")}`,
      date: new Date().toISOString().slice(0, 10),
      status: "Open",
      response: "",
      assignedTo: "Not assigned",
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    setShowForm(false);
    setSuccess("Your complaint has been submitted successfully.");
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1]">
      <ResidentSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="min-h-screen lg:ml-[303px]">
        <ResidentHeader setMobileOpen={setMobileOpen} />

        <main className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-sm text-[#73786F]">
                Green Valley Residency / Block A / Flat A-2-005
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#252C28]">
                Your Complaints
              </h2>
              <p className="mt-1 text-sm text-[#73786F]">
                Submit issues and follow their progress with your apartment
                management.
              </p>
            </div>

            <button
              onClick={() => setShowForm((prev) => !prev)}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#123D32]/10 transition hover:bg-[#245C48]"
            >
              {showForm ? <X size={17} /> : <Plus size={17} />}
              {showForm ? "Close Form" : "New Complaint"}
            </button>
          </div>

          {success && (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <CheckCircle2 size={19} />
              {success}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={FileText}
              label="Total Complaints"
              value={stats.total}
              description="All submitted complaints"
            />
            <StatCard
              icon={AlertCircle}
              label="Open"
              value={stats.open}
              description="Waiting for management"
            />
            <StatCard
              icon={Clock}
              label="In Progress"
              value={stats.progress}
              description="Currently being handled"
            />
            <StatCard
              icon={CheckCircle2}
              label="Resolved"
              value={stats.resolved}
              description="Resolved or closed complaints"
            />
          </div>

          {showForm && (
            <ComplaintForm
              onSubmit={handleSubmit}
              onCancel={() => setShowForm(false)}
            />
          )}

          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E9E2D5] p-5 md:flex-row md:items-center md:px-7">
              <div>
                <h2 className="text-lg font-bold text-[#252C28]">
                  Complaint History
                </h2>
                <p className="mt-1 text-sm text-[#73786F]">
                  View and track all your submitted complaints.
                </p>
              </div>
              <span className="rounded-lg bg-[#E5EEE9] px-3 py-2 text-xs font-semibold text-[#245C48]">
                {filteredComplaints.length} Records
              </span>
            </div>

            <div className="grid gap-3 border-b border-[#E9E2D5] p-5 md:grid-cols-3 md:px-7">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#73786F]"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search complaints..."
                  className="w-full rounded-xl border border-[#E9E2D5] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#245C48]"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              >
                <option value="All">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {filteredComplaints.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
                  <MessageSquare size={27} />
                </div>
                <h3 className="mt-4 font-bold text-[#252C28]">
                  No complaints found
                </h3>
                <p className="mt-2 text-sm text-[#73786F]">
                  Try changing your filters or submit a new complaint.
                </p>
              </div>
            ) : (
              <>
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full min-w-[850px]">
                    <thead className="bg-[#FBF8F1] text-left">
                      <tr className="text-xs uppercase tracking-wide text-[#73786F]">
                        <th className="px-7 py-4 font-semibold">Complaint</th>
                        <th className="px-4 py-4 font-semibold">Category</th>
                        <th className="px-4 py-4 font-semibold">Priority</th>
                        <th className="px-4 py-4 font-semibold">Date</th>
                        <th className="px-4 py-4 font-semibold">Status</th>
                        <th className="px-7 py-4 text-right font-semibold">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9E2D5]">
                      {filteredComplaints.map((item) => (
                        <tr
                          key={item.id}
                          className="transition hover:bg-[#FBF8F1]/70"
                        >
                          <td className="px-7 py-5">
                            <p className="font-semibold text-[#252C28]">
                              {item.subject}
                            </p>
                            <p className="mt-1 text-xs text-[#73786F]">
                              {item.id}
                            </p>
                          </td>
                          <td className="px-4 py-5 text-sm text-[#73786F]">
                            {item.category}
                          </td>
                          <td className="px-4 py-5">
                            <span
                              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${priorityStyles[item.priority]}`}
                            >
                              {item.priority}
                            </span>
                          </td>
                          <td className="px-4 py-5 text-sm text-[#73786F]">
                            {new Date(
                              item.date + "T00:00:00",
                            ).toLocaleDateString("en-IN")}
                          </td>
                          <td className="px-4 py-5">
                            <span
                              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="px-7 py-5 text-right">
                            <button
                              onClick={() => setSelectedComplaint(item)}
                              className="inline-flex items-center gap-2 rounded-lg border border-[#E9E2D5] px-3 py-2 text-xs font-semibold text-[#245C48] hover:bg-[#E5EEE9]"
                            >
                              <Eye size={14} />
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-3 p-4 md:hidden">
                  {filteredComplaints.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#E9E2D5] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-[#252C28]">
                            {item.subject}
                          </p>
                          <p className="mt-1 text-xs text-[#73786F]">
                            {item.id}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-semibold ${statusStyles[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#73786F]">
                        <span>{item.category}</span>
                        <span>·</span>
                        <span>{item.priority} Priority</span>
                        <span>·</span>
                        <span>
                          {new Date(item.date + "T00:00:00").toLocaleDateString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                      <button
                        onClick={() => setSelectedComplaint(item)}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#E5EEE9] py-2.5 text-xs font-semibold text-[#245C48]"
                      >
                        <Eye size={14} />
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="flex gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                <ShieldCheck size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-[#252C28]">
                  How complaints are handled
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#73786F]">
                  The management team reviews your complaint, assigns it to the
                  relevant team, and updates the status as work progresses.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5EFE2] text-[#987C4D]">
                <Phone size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-[#252C28]">
                  Need urgent assistance?
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#73786F]">
                  Contact your apartment management office for urgent
                  maintenance or safety concerns.
                </p>
                <p className="mt-2 text-sm font-semibold text-[#245C48]">
                  +91 89192 73834
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E9E2D5] bg-[#E5EEE9]/60 px-5 py-4 text-xs leading-5 text-[#73786F]">
            <strong className="text-[#245C48]">Demo notice:</strong> This
            frontend currently uses sample complaint records and browser state.
            Submissions and image filenames are not saved to a server. Laravel
            API integration, file storage, complaint assignment, notifications,
            and management responses will be connected later.
          </div>
        </main>
      </div>

      <ComplaintDetails
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
      />
    </div>
  );
}
