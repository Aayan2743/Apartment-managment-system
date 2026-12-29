"use client";

import { useMemo, useState } from "react";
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
  MapPin,
  Phone,
  Star,
  Clock,
  CalendarDays,
  ChevronRight,
  ChevronDown,
  Plus,
  CheckCircle2,
  AlertCircle,
  Eye,
  Filter,
  ArrowRight,
  ShieldCheck,
  Home,
  Droplets,
  Zap,
  Sparkles,
  Paintbrush,
  Bug,
  WashingMachine,
  Hammer,
  Send,
} from "lucide-react";

const providers = [
  {
    id: 1,
    name: "Ravi Plumbing Services",
    category: "Plumbing",
    description:
      "Professional plumbing repairs, bathroom fittings and leakage solutions.",
    distance: "1.2 km",
    rating: 4.8,
    reviews: 124,
    price: "From ₹250",
    phone: "9876543210",
    initials: "RP",
    color: "bg-emerald-100 text-emerald-700",
    available: true,
    services: ["Leakage Repair", "Tap Installation", "Bathroom Fittings"],
  },
  {
    id: 2,
    name: "Sri Sai Electrical Works",
    category: "Electrical",
    description:
      "Home electrical repairs, wiring, fans, lights and appliance connections.",
    distance: "2.4 km",
    rating: 4.7,
    reviews: 98,
    price: "From ₹200",
    phone: "9876543211",
    initials: "SE",
    color: "bg-amber-100 text-amber-700",
    available: true,
    services: ["Electrical Repair", "Fan Installation", "Lighting"],
  },
  {
    id: 3,
    name: "FreshWash Laundry",
    category: "Laundry",
    description: "Laundry, ironing, dry cleaning and doorstep pickup services.",
    distance: "0.8 km",
    rating: 4.9,
    reviews: 210,
    price: "From ₹80",
    phone: "9876543212",
    initials: "FW",
    color: "bg-sky-100 text-sky-700",
    available: true,
    services: ["Wash & Fold", "Ironing", "Dry Cleaning"],
  },
  {
    id: 4,
    name: "Clean Home Experts",
    category: "Cleaning",
    description:
      "Deep cleaning, kitchen cleaning, bathroom cleaning and home sanitization.",
    distance: "3.1 km",
    rating: 4.6,
    reviews: 86,
    price: "From ₹499",
    phone: "9876543213",
    initials: "CH",
    color: "bg-lime-100 text-lime-700",
    available: true,
    services: ["Deep Cleaning", "Kitchen Cleaning", "Bathroom Cleaning"],
  },
  {
    id: 5,
    name: "Royal Painting Solutions",
    category: "Painting",
    description:
      "Interior painting, exterior painting and wall touch-up services.",
    distance: "4.2 km",
    rating: 4.5,
    reviews: 65,
    price: "Get a Quote",
    phone: "9876543214",
    initials: "RP",
    color: "bg-orange-100 text-orange-700",
    available: false,
    services: ["Interior Painting", "Exterior Painting", "Wall Repair"],
  },
  {
    id: 6,
    name: "SafeGuard Pest Control",
    category: "Pest Control",
    description:
      "Reliable pest control and prevention treatments for residential properties.",
    distance: "2.8 km",
    rating: 4.7,
    reviews: 143,
    price: "From ₹399",
    phone: "9876543215",
    initials: "SG",
    color: "bg-rose-100 text-rose-700",
    available: true,
    services: ["Cockroach Control", "Termite Control", "Mosquito Control"],
  },
];

const categories = [
  { name: "All Services", icon: BriefcaseBusiness },
  { name: "Plumbing", icon: Droplets },
  { name: "Electrical", icon: Zap },
  { name: "Laundry", icon: WashingMachine },
  { name: "Cleaning", icon: Sparkles },
  { name: "Painting", icon: Paintbrush },
  { name: "Pest Control", icon: Bug },
];

const initialRequests = [
  {
    id: "SR-2026-001",
    provider: "Ravi Plumbing Services",
    category: "Plumbing",
    service: "Leakage Repair",
    date: "2026-12-27",
    time: "10:00 AM",
    status: "In Progress",
    description: "Bathroom washbasin tap leakage.",
  },
  {
    id: "SR-2026-002",
    provider: "FreshWash Laundry",
    category: "Laundry",
    service: "Wash & Fold",
    date: "2026-12-24",
    time: "04:00 PM",
    status: "Completed",
    description: "Laundry pickup and delivery.",
  },
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Accepted: "bg-sky-50 text-sky-700",
  "In Progress": "bg-orange-50 text-orange-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-stone-100 text-stone-600",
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
              const active = item.href === "/resident/services";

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
            Resident Portal / Service Requests
          </p>
          <h1 className="mt-1 text-xl font-bold text-[#252C28] md:text-2xl">
            Local Services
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

function ProviderCard({ provider, onRequest, onView }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold ${provider.color}`}
          >
            {provider.initials}
          </div>
          <span
            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${
              provider.available
                ? "bg-emerald-50 text-emerald-700"
                : "bg-stone-100 text-stone-500"
            }`}
          >
            {provider.available ? "Available" : "Currently Busy"}
          </span>
        </div>

        <div className="mt-4">
          <p className="text-xs font-medium text-[#987C4D]">
            {provider.category}
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#252C28]">
            {provider.name}
          </h3>
          <p className="mt-2 min-h-[42px] text-sm leading-5 text-[#73786F]">
            {provider.description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#E9E2D5] py-3 text-xs text-[#73786F]">
          <span className="flex items-center gap-1.5">
            <Star size={14} className="fill-[#C5A46D] text-[#C5A46D]" />
            <strong className="text-[#252C28]">{provider.rating}</strong>(
            {provider.reviews})
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} />
            {provider.distance}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-[#73786F]">Service pricing</p>
            <p className="mt-1 text-sm font-bold text-[#123D32]">
              {provider.price}
            </p>
          </div>
          <button
            onClick={() => onView(provider)}
            className="text-xs font-semibold text-[#245C48] hover:underline"
          >
            View Details
          </button>
        </div>

        <button
          disabled={!provider.available}
          onClick={() => onRequest(provider)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#123D32] py-3 text-sm font-semibold text-white transition hover:bg-[#245C48] disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          <Plus size={16} />
          Request Service
        </button>
      </div>
    </div>
  );
}

function RequestModal({ provider, onClose, onSubmit }) {
  const [service, setService] = useState(provider?.services?.[0] || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00 AM");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  if (!provider) return null;

  const submit = (event) => {
    event.preventDefault();

    if (!service || !date) {
      setError("Please select a service and preferred date.");
      return;
    }

    onSubmit({
      provider: provider.name,
      category: provider.category,
      service,
      date,
      time,
      description: description.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
      <form
        onSubmit={submit}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
          <div>
            <p className="text-xs text-[#73786F]">New Service Request</p>
            <h2 className="mt-1 text-lg font-bold text-[#252C28]">
              {provider.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#73786F] hover:bg-[#FBF8F1]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252C28]">
              Select Service
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
            >
              {provider.services.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Preferred Date
              </label>
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Preferred Time
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              >
                {[
                  "09:00 AM",
                  "10:00 AM",
                  "11:00 AM",
                  "12:00 PM",
                  "02:00 PM",
                  "03:00 PM",
                  "04:00 PM",
                  "05:00 PM",
                ].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252C28]">
              Additional Details
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what service you need..."
              className="w-full resize-none rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
            />
          </div>

          <div className="rounded-xl bg-[#E5EEE9] p-4">
            <p className="text-xs font-semibold text-[#245C48]">
              Service Location
            </p>
            <p className="mt-2 text-sm font-semibold text-[#252C28]">
              Green Valley Residency
            </p>
            <p className="mt-1 text-xs text-[#73786F]">
              Block A, Second Floor, Flat A-2-005
            </p>
          </div>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-[#E9E2D5] py-3 text-sm font-semibold text-[#73786F]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#123D32] py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
            >
              <Send size={16} />
              Submit Request
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function ProviderDetails({ provider, onClose, onRequest }) {
  if (!provider) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E9E2D5] p-5">
          <h2 className="text-lg font-bold text-[#252C28]">Provider Details</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#73786F] hover:bg-[#FBF8F1]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold ${provider.color}`}
          >
            {provider.initials}
          </div>
          <p className="mt-4 text-xs font-semibold text-[#987C4D]">
            {provider.category}
          </p>
          <h3 className="mt-1 text-2xl font-bold text-[#252C28]">
            {provider.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#73786F]">
            {provider.description}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#FBF8F1] p-4">
              <Star size={17} className="fill-[#C5A46D] text-[#C5A46D]" />
              <p className="mt-2 text-lg font-bold text-[#252C28]">
                {provider.rating}/5
              </p>
              <p className="text-xs text-[#73786F]">
                {provider.reviews} reviews
              </p>
            </div>
            <div className="rounded-xl bg-[#FBF8F1] p-4">
              <MapPin size={17} className="text-[#245C48]" />
              <p className="mt-2 text-lg font-bold text-[#252C28]">
                {provider.distance}
              </p>
              <p className="text-xs text-[#73786F]">From your apartment</p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-[#252C28]">Services Offered</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {provider.services.map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-[#E5EEE9] px-3 py-2 text-xs font-medium text-[#245C48]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#E9E2D5] p-4">
            <Phone size={18} className="text-[#245C48]" />
            <div>
              <p className="text-xs text-[#73786F]">Contact number</p>
              <p className="mt-1 text-sm font-semibold text-[#252C28]">
                {provider.phone}
              </p>
            </div>
          </div>

          <button
            disabled={!provider.available}
            onClick={() => onRequest(provider)}
            className="mt-6 w-full rounded-xl bg-[#123D32] py-3 text-sm font-semibold text-white hover:bg-[#245C48] disabled:bg-stone-300"
          >
            Request This Service
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResidentServicesPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Services");
  const [search, setSearch] = useState("");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [requestProvider, setRequestProvider] = useState(null);
  const [requests, setRequests] = useState(initialRequests);
  const [activeTab, setActiveTab] = useState("Discover");
  const [success, setSuccess] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesCategory =
        activeCategory === "All Services" ||
        provider.category === activeCategory;

      const matchesSearch =
        provider.name.toLowerCase().includes(search.toLowerCase()) ||
        provider.category.toLowerCase().includes(search.toLowerCase()) ||
        provider.services.some((service) =>
          service.toLowerCase().includes(search.toLowerCase()),
        );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const filteredRequests = useMemo(() => {
    return requests.filter(
      (request) => statusFilter === "All" || request.status === statusFilter,
    );
  }, [requests, statusFilter]);

  const submitRequest = (data) => {
    const newRequest = {
      ...data,
      id: `SR-2026-${String(requests.length + 1).padStart(3, "0")}`,
      status: "Pending",
    };

    setRequests((prev) => [newRequest, ...prev]);
    setRequestProvider(null);
    setActiveTab("My Requests");
    setSuccess("Your service request has been submitted successfully.");
    setTimeout(() => setSuccess(""), 4000);
  };

  const openRequest = (provider) => {
    setSelectedProvider(null);
    setRequestProvider(provider);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1]">
      <ResidentSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="min-h-screen lg:ml-[303px]">
        <ResidentHeader setMobileOpen={setMobileOpen} />

        <main className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8 lg:p-10">
          <section className="relative overflow-hidden rounded-3xl bg-[#123D32] p-7 text-white md:p-10">
            <div className="relative z-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#C5A46D]">
                ApartmentHub Local Network
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
                Everyday Services,
                <br />
                Right Around You.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                Discover local professionals for your home. Find trusted service
                providers close to your apartment and request a visit.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/75">
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#C5A46D]" />
                  Green Valley Residency, Nellore
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">
                  Nearby services
                </span>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-10 -top-16 hidden h-80 w-80 rounded-full border-[35px] border-white/[0.05] md:block" />
            <div className="pointer-events-none absolute -bottom-28 right-24 hidden h-72 w-72 rounded-full bg-[#C5A46D]/10 md:block" />
            <div className="pointer-events-none absolute right-20 top-12 hidden text-[#C5A46D]/30 md:block">
              <Home size={120} strokeWidth={1} />
            </div>
          </section>

          {success && (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <CheckCircle2 size={19} />
              {success}
            </div>
          )}

          <div className="flex flex-wrap gap-2 border-b border-[#E9E2D5]">
            {["Discover", "My Requests"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border-b-2 px-5 py-3 text-sm font-semibold transition ${
                  activeTab === tab
                    ? "border-[#245C48] text-[#123D32]"
                    : "border-transparent text-[#73786F] hover:text-[#245C48]"
                }`}
              >
                {tab}
                {tab === "My Requests" && (
                  <span className="ml-2 rounded-full bg-[#E5EEE9] px-2 py-0.5 text-[10px] text-[#245C48]">
                    {requests.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {activeTab === "Discover" ? (
            <>
              <section>
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-[#252C28]">
                      Explore Services
                    </h2>
                    <p className="mt-1 text-sm text-[#73786F]">
                      Choose the service you need.
                    </p>
                  </div>
                  <span className="text-xs text-[#73786F]">
                    {filteredProviders.length} providers found
                  </span>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-3">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    const active = activeCategory === category.name;

                    return (
                      <button
                        key={category.name}
                        onClick={() => setActiveCategory(category.name)}
                        className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                          active
                            ? "border-[#123D32] bg-[#123D32] text-white"
                            : "border-[#E9E2D5] bg-white text-[#73786F] hover:border-[#245C48]"
                        }`}
                      >
                        <Icon size={16} />
                        {category.name}
                      </button>
                    );
                  })}
                </div>

                <div className="relative mt-3 max-w-xl">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#73786F]"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search providers or services..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#245C48]"
                  />
                </div>
              </section>

              <section>
                {filteredProviders.length === 0 ? (
                  <div className="rounded-2xl border border-[#E9E2D5] bg-white py-16 text-center">
                    <Search size={30} className="mx-auto text-[#73786F]" />
                    <h3 className="mt-3 font-bold text-[#252C28]">
                      No providers found
                    </h3>
                    <p className="mt-2 text-sm text-[#73786F]">
                      Try another category or search term.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProviders.map((provider) => (
                      <ProviderCard
                        key={provider.id}
                        provider={provider}
                        onRequest={openRequest}
                        onView={setSelectedProvider}
                      />
                    ))}
                  </div>
                )}
              </section>

              <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-[#252C28]">
                      Choose a service provider with confidence
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#73786F]">
                      Review provider information and pricing before submitting
                      a request. Confirm the final service charge directly with
                      the provider.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-[#E9E2D5] p-5 md:flex-row md:items-center md:px-7">
                <div>
                  <h2 className="text-lg font-bold text-[#252C28]">
                    My Service Requests
                  </h2>
                  <p className="mt-1 text-sm text-[#73786F]">
                    Track requests submitted to local service providers.
                  </p>
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Accepted">Accepted</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {filteredRequests.length === 0 ? (
                <div className="px-5 py-16 text-center">
                  <BriefcaseBusiness
                    size={32}
                    className="mx-auto text-[#73786F]"
                  />
                  <h3 className="mt-3 font-bold text-[#252C28]">
                    No service requests found
                  </h3>
                  <p className="mt-2 text-sm text-[#73786F]">
                    Your submitted service requests will appear here.
                  </p>
                  <button
                    onClick={() => setActiveTab("Discover")}
                    className="mt-5 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white"
                  >
                    Discover Services
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#E9E2D5]">
                  {filteredRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center md:px-7"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                          <BriefcaseBusiness size={21} />
                        </div>
                        <div>
                          <p className="text-xs text-[#987C4D]">{request.id}</p>
                          <h3 className="mt-1 font-bold text-[#252C28]">
                            {request.service}
                          </h3>
                          <p className="mt-1 text-sm text-[#73786F]">
                            {request.provider}
                          </p>
                          <p className="mt-2 text-xs text-[#73786F]">
                            {request.category} ·{" "}
                            {request.description || "No additional details"}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#73786F]">
                            <span className="flex items-center gap-1.5">
                              <CalendarDays size={14} />
                              {new Date(
                                request.date + "T00:00:00",
                              ).toLocaleDateString("en-IN")}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock size={14} />
                              {request.time}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span
                        className={`w-fit rounded-lg px-3 py-2 text-xs font-semibold ${statusStyles[request.status] || statusStyles.Pending}`}
                      >
                        {request.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          <div className="rounded-xl border border-[#E9E2D5] bg-[#E5EEE9]/60 px-5 py-4 text-xs leading-5 text-[#73786F]">
            <strong className="text-[#245C48]">Demo notice:</strong> Provider
            information, distances, ratings and request records are sample
            frontend data. Requests are stored only in page state. Actual
            provider discovery, location-based distance, phone verification,
            provider subscriptions, notifications and Laravel API integration
            will be implemented later.
          </div>
        </main>
      </div>

      <RequestModal
        provider={requestProvider}
        onClose={() => setRequestProvider(null)}
        onSubmit={submitRequest}
      />

      <ProviderDetails
        provider={selectedProvider}
        onClose={() => setSelectedProvider(null)}
        onRequest={openRequest}
      />
    </div>
  );
}
