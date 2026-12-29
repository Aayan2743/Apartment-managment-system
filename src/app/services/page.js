"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Filter,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Wrench,
  X,
  Zap,
  Sparkles,
  Paintbrush,
  Bug,
  WashingMachine,
  Trees,
  Snowflake,
  Hammer,
  Home,
  User,
} from "lucide-react";

const categories = [
  { name: "All Services", icon: BriefcaseBusiness },
  { name: "Plumbing", icon: Wrench },
  { name: "Electrical", icon: Zap },
  { name: "Cleaning", icon: Sparkles },
  { name: "Laundry", icon: WashingMachine },
  { name: "Painting", icon: Paintbrush },
  { name: "Pest Control", icon: Bug },
  { name: "Carpentry", icon: Hammer },
  { name: "AC Repair", icon: Snowflake },
  { name: "Gardening", icon: Trees },
];

const providers = [
  {
    id: 1,
    name: "Ravi Plumbing Services",
    category: "Plumbing",
    location: "Nellore",
    distance: 1.2,
    rating: 4.8,
    reviews: 124,
    experience: "8 years",
    price: "From ₹299",
    phone: "9876543210",
    description:
      "Professional plumbing services for apartments, homes and commercial properties. We handle leakage repairs, pipe installation, bathroom fittings and emergency plumbing.",
    services: [
      "Pipe Leakage Repair",
      "Bathroom Fittings",
      "Tap Installation",
      "Water Tank Cleaning",
    ],
    availability: "Available today",
    verified: true,
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=900",
  },
  {
    id: 2,
    name: "Sri Sai Electrical Works",
    category: "Electrical",
    location: "Nellore",
    distance: 2.4,
    rating: 4.7,
    reviews: 98,
    experience: "6 years",
    price: "From ₹249",
    phone: "9876543211",
    description:
      "Reliable electrical services including wiring, electrical repairs, switchboard installation, lighting and maintenance.",
    services: [
      "Electrical Repairs",
      "Wiring",
      "Fan Installation",
      "Lighting Installation",
    ],
    availability: "Available today",
    verified: true,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900",
  },
  {
    id: 3,
    name: "Clean Home Experts",
    category: "Cleaning",
    location: "Nellore",
    distance: 3.1,
    rating: 4.6,
    reviews: 87,
    experience: "5 years",
    price: "From ₹499",
    phone: "9876543212",
    description:
      "Professional home and apartment cleaning services. Our team provides deep cleaning, kitchen cleaning and bathroom sanitization.",
    services: [
      "Full Home Cleaning",
      "Kitchen Cleaning",
      "Bathroom Cleaning",
      "Sofa Cleaning",
    ],
    availability: "Available tomorrow",
    verified: true,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900",
  },
  {
    id: 4,
    name: "FreshWash Laundry",
    category: "Laundry",
    location: "Nellore",
    distance: 0.8,
    rating: 4.9,
    reviews: 156,
    experience: "4 years",
    price: "From ₹79/kg",
    phone: "9876543213",
    description:
      "Convenient laundry, dry cleaning, ironing and doorstep pickup and delivery services for apartment residents.",
    services: ["Wash & Fold", "Dry Cleaning", "Ironing", "Doorstep Pickup"],
    availability: "Available today",
    verified: true,
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=900",
  },
  {
    id: 5,
    name: "Royal Painting Solutions",
    category: "Painting",
    location: "Nellore",
    distance: 4.2,
    rating: 4.5,
    reviews: 65,
    experience: "10 years",
    price: "Free Estimate",
    phone: "9876543214",
    description:
      "Interior and exterior painting services with quality materials, professional painters and reliable project delivery.",
    services: [
      "Interior Painting",
      "Exterior Painting",
      "Wall Texture",
      "Waterproofing",
    ],
    availability: "Available this week",
    verified: true,
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900",
  },
  {
    id: 6,
    name: "SafeGuard Pest Control",
    category: "Pest Control",
    location: "Nellore",
    distance: 2.8,
    rating: 4.7,
    reviews: 112,
    experience: "7 years",
    price: "From ₹599",
    phone: "9876543215",
    description:
      "Professional pest control solutions for homes and apartments, including termite, cockroach and mosquito treatments.",
    services: [
      "Termite Control",
      "Cockroach Control",
      "Mosquito Control",
      "General Pest Control",
    ],
    availability: "Available today",
    verified: true,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900",
  },
  {
    id: 7,
    name: "CoolCare AC Services",
    category: "AC Repair",
    location: "Nellore",
    distance: 3.7,
    rating: 4.6,
    reviews: 74,
    experience: "6 years",
    price: "From ₹399",
    phone: "9876543216",
    description:
      "AC servicing, installation, gas refilling and repair services for residential and commercial customers.",
    services: ["AC Service", "AC Installation", "Gas Refilling", "AC Repair"],
    availability: "Available tomorrow",
    verified: true,
    image: "https://images.unsplash.com/photo-1631545806609-2c0c1b5b6c0e?w=900",
  },
  {
    id: 8,
    name: "Green Garden Services",
    category: "Gardening",
    location: "Nellore",
    distance: 5.1,
    rating: 4.5,
    reviews: 43,
    experience: "5 years",
    price: "From ₹349",
    phone: "9876543217",
    description:
      "Garden maintenance, plant care, lawn maintenance and landscaping services for apartments and homes.",
    services: [
      "Garden Maintenance",
      "Plant Care",
      "Lawn Cleaning",
      "Landscaping",
    ],
    availability: "Available this week",
    verified: true,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900",
  },
];

function ProviderCard({ provider, onView, onEnquire, favorite, onFavorite }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden bg-[#E5EEE9]">
        <img
          src={provider.image}
          alt={provider.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#245C48] shadow-sm">
            {provider.category}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onFavorite(provider.id)}
          aria-label="Add to favorites"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105"
        >
          <Heart
            size={18}
            className={
              favorite ? "fill-red-500 text-red-500" : "text-[#73786F]"
            }
          />
        </button>

        <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-lg bg-[#123D32]/90 px-3 py-1.5 text-xs font-semibold text-white">
          <MapPin size={13} />
          {provider.distance} km away
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-bold text-[#252C28]">
                {provider.name}
              </h3>
              {provider.verified && (
                <BadgeCheck size={17} className="shrink-0 text-[#245C48]" />
              )}
            </div>
            <p className="mt-1 text-xs text-[#73786F]">
              {provider.experience} experience
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-[#FBF5E8] px-2 py-1.5">
            <Star size={14} className="fill-[#C5A46D] text-[#C5A46D]" />
            <span className="text-xs font-bold text-[#252C28]">
              {provider.rating}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#F0ECE3] pt-4">
          <span className="text-sm font-bold text-[#245C48]">
            {provider.price}
          </span>
          <span className="flex items-center gap-1 text-xs text-[#73786F]">
            <MessageCircle size={14} />
            {provider.reviews} reviews
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onView(provider)}
            className="rounded-xl border border-[#DCD5C7] px-3 py-3 text-xs font-semibold text-[#245C48] transition hover:bg-[#F8F6EF]"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => onEnquire(provider)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-3 py-3 text-xs font-semibold text-white transition hover:bg-[#245C48]"
          >
            Enquire Now
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

function ServiceModal({ provider, onClose, onEnquire }) {
  if (!provider) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="relative h-56">
          <img
            src={provider.image}
            alt={provider.name}
            className="h-full w-full rounded-t-3xl object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#252C28] shadow"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-[#E5EEE9] px-3 py-1.5 text-xs font-bold text-[#245C48]">
              {provider.category}
            </span>
            <span className="flex items-center gap-1 text-sm font-bold text-[#252C28]">
              <Star size={16} className="fill-[#C5A46D] text-[#C5A46D]" />
              {provider.rating} ({provider.reviews} reviews)
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-[#123D32]">
            {provider.name}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#73786F]">
            {provider.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#FBF8F1] p-4">
              <p className="text-xs text-[#73786F]">Experience</p>
              <p className="mt-1 font-bold text-[#252C28]">
                {provider.experience}
              </p>
            </div>
            <div className="rounded-xl bg-[#FBF8F1] p-4">
              <p className="text-xs text-[#73786F]">Distance</p>
              <p className="mt-1 font-bold text-[#252C28]">
                {provider.distance} km
              </p>
            </div>
            <div className="rounded-xl bg-[#FBF8F1] p-4">
              <p className="text-xs text-[#73786F]">Starting price</p>
              <p className="mt-1 font-bold text-[#245C48]">{provider.price}</p>
            </div>
            <div className="rounded-xl bg-[#FBF8F1] p-4">
              <p className="text-xs text-[#73786F]">Availability</p>
              <p className="mt-1 font-bold text-[#252C28]">
                {provider.availability}
              </p>
            </div>
          </div>

          <h3 className="mt-7 font-bold text-[#252C28]">Services Offered</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {provider.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-[#E9E2D5] px-3 py-2 text-xs text-[#53635A]"
              >
                {service}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${provider.phone}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCD5C7] px-5 py-3 text-sm font-semibold text-[#245C48]"
            >
              <Phone size={16} />
              Call Provider
            </a>
            <button
              type="button"
              onClick={() => onEnquire(provider)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
            >
              Send Enquiry
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EnquiryModal({ provider, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!provider) return null;

  const submitEnquiry = (e) => {
    e.preventDefault();

    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim()) || !service) {
      setError("Please enter your name, valid mobile number and service.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#A7834E]">
              Service Enquiry
            </span>
            <h2 className="mt-2 text-xl font-bold text-[#123D32]">
              {submitted ? "Enquiry Submitted" : "Request a Service"}
            </h2>
            <p className="mt-1 text-sm text-[#73786F]">{provider.name}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#F5F2EA] p-2 text-[#252C28]"
          >
            <X size={19} />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5EEE9]">
              <CheckCircle2 size={34} className="text-[#245C48]" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#123D32]">
              Thank you, {name}!
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#73786F]">
              Your enquiry has been recorded in this demo. The provider can
              contact you after backend integration.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 rounded-xl bg-[#123D32] px-7 py-3 text-sm font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submitEnquiry} className="mt-7 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Your Name *
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Mobile Number *
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={10}
                inputMode="numeric"
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Required Service *
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              >
                <option value="">Select a service</option>
                {provider.services.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Preferred Date
              </label>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Additional Details
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe what you need..."
                className="w-full resize-none rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123D32] py-4 text-sm font-semibold text-white transition hover:bg-[#245C48]"
            >
              Submit Enquiry
              <ArrowRight size={16} />
            </button>
            <p className="text-center text-xs text-[#92968D]">
              Demo only. Enquiries are not saved or sent to providers yet.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Nellore");
  const [category, setCategory] = useState("All Services");
  const [sort, setSort] = useState("recommended");
  const [favorites, setFavorites] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [enquiryProvider, setEnquiryProvider] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  const filteredProviders = useMemo(() => {
    let result = providers.filter((provider) => {
      const matchesCategory =
        category === "All Services" || provider.category === category;

      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        provider.name.toLowerCase().includes(query) ||
        provider.category.toLowerCase().includes(query) ||
        provider.services.some((service) =>
          service.toLowerCase().includes(query),
        ) ||
        provider.location.toLowerCase().includes(query);

      const matchesLocation =
        location === "All Locations" ||
        provider.location.toLowerCase() === location.toLowerCase();

      const matchesFavorite = !showFavorites || favorites.includes(provider.id);

      return (
        matchesCategory && matchesSearch && matchesLocation && matchesFavorite
      );
    });

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === "distance") {
      result.sort((a, b) => a.distance - b.distance);
    } else if (sort === "price") {
      result.sort(
        (a, b) =>
          Number(a.price.replace(/\D/g, "")) -
          Number(b.price.replace(/\D/g, "")),
      );
    }

    return result;
  }, [search, location, category, sort, favorites, showFavorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const openEnquiry = (provider) => {
    setSelectedProvider(null);
    setEnquiryProvider(provider);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-[#E9E2D5] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32]">
              <Building2 size={24} className="text-[#C5A46D]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#123D32]">ApartmentHub</h1>
              <p className="text-[9px] uppercase tracking-[2px] text-[#73786F]">
                Community Living
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              href="/"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              Home
            </Link>
            <Link
              href="/apartments"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              Apartments
            </Link>
            <Link href="/services" className="text-sm font-bold text-[#245C48]">
              Services
            </Link>
            <Link
              href="/#pricing"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              Pricing
            </Link>
            <Link
              href="/#about"
              className="text-sm font-medium text-[#73786F] hover:text-[#245C48]"
            >
              About
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden text-sm font-semibold text-[#245C48] sm:block"
            >
              Login
            </Link>
            <Link
              href="/service-provider/register"
              className="rounded-xl bg-[#123D32] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#245C48] sm:px-5 sm:text-sm"
            >
              Join as Provider
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#123D32]">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-5 -top-16 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#245C48]/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-white/5 px-4 py-2 text-xs font-semibold text-[#E5D1A8]">
              <Sparkles size={15} />
              LOCAL SERVICES, MADE SIMPLE
            </span>

            <h2 className="mt-7 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Everything Your Home
              <span className="block text-[#D8BE8B]">Needs, Nearby.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              Find trusted local professionals for your everyday home needs.
              Connect with service providers around your apartment community.
            </p>

            <div className="mt-9 grid gap-3 rounded-2xl bg-white p-3 shadow-2xl sm:grid-cols-[1fr_190px_auto]">
              <div className="flex items-center gap-3 px-3">
                <Search size={20} className="shrink-0 text-[#A7834E]" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="What service do you need?"
                  className="w-full bg-transparent py-3 text-sm text-[#252C28] outline-none placeholder:text-[#92968D]"
                />
              </div>

              <div className="flex items-center gap-3 border-t border-[#E9E2D5] px-3 sm:border-l sm:border-t-0">
                <MapPin size={19} className="shrink-0 text-[#A7834E]" />
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent py-3 text-sm text-[#252C28] outline-none"
                >
                  <option>Nellore</option>
                  <option>All Locations</option>
                  <option>Chennai</option>
                  <option>Hyderabad</option>
                  <option>Vijayawada</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("service-list")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center justify-center gap-2 rounded-xl bg-[#C5A46D] px-7 py-3 text-sm font-bold text-[#123D32] transition hover:bg-[#D8BE8B]"
              >
                Find Services
                <ArrowRight size={17} />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/70">
              <span className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#D8BE8B]" /> Verified
                providers
              </span>
              <span className="flex items-center gap-2">
                <Star size={15} className="text-[#D8BE8B]" /> Customer ratings
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-[#D8BE8B]" /> Nearby
                professionals
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-[#E9E2D5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-7 sm:grid-cols-4 sm:px-8">
          {[
            ["08+", "Service Categories"],
            ["Verified", "Local Professionals"],
            ["Nearby", "Service Discovery"],
            ["Simple", "Service Enquiries"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <p className="text-xl font-bold text-[#123D32]">{value}</p>
              <p className="mt-1 text-xs text-[#73786F]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A7834E]">
              Browse by category
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#123D32] sm:text-3xl">
              What do you need today?
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#73786F]">
            Choose a service category to discover professionals near your
            community.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
          {categories.map((item) => {
            const Icon = item.icon;
            const active = category === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setCategory(item.name)}
                className={`flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border p-3 text-center transition ${
                  active
                    ? "border-[#245C48] bg-[#123D32] text-white shadow-lg"
                    : "border-[#E9E2D5] bg-white text-[#53635A] hover:border-[#245C48] hover:bg-[#E5EEE9]"
                }`}
              >
                <Icon
                  size={25}
                  className={active ? "text-[#D8BE8B]" : "text-[#A7834E]"}
                />
                <span className="text-xs font-semibold">{item.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* PROVIDER LIST */}
      <section id="service-list" className="bg-[#F4F1E9] py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#A7834E]">
                Local professionals
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#123D32] sm:text-3xl">
                Services Near You
              </h2>
              <p className="mt-2 text-sm text-[#73786F]">
                Discover professionals serving{" "}
                {location === "All Locations" ? "multiple locations" : location}
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowFavorites((prev) => !prev)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold ${
                  showFavorites
                    ? "border-red-200 bg-red-50 text-red-600"
                    : "border-[#DCD5C7] bg-white text-[#53635A]"
                }`}
              >
                <Heart
                  size={15}
                  className={showFavorites ? "fill-red-500" : ""}
                />
                Favorites ({favorites.length})
              </button>

              <div className="flex items-center gap-2 rounded-xl border border-[#DCD5C7] bg-white px-3">
                <ArrowUpDown size={15} className="text-[#73786F]" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-transparent py-3 text-xs font-semibold text-[#53635A] outline-none"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Top Rated</option>
                  <option value="distance">Nearest First</option>
                  <option value="price">Price: Low to High</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92968D]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search provider, category or service..."
                className="w-full rounded-xl border border-[#E9E2D5] bg-white py-4 pl-11 pr-4 text-sm outline-none focus:border-[#245C48]"
              />
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4">
              <Filter size={17} className="text-[#A7834E]" />
              <span className="text-xs font-semibold text-[#53635A]">
                {filteredProviders.length} providers found
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProviders.map((provider) => (
              <ProviderCard
                key={provider.id}
                provider={provider}
                onView={setSelectedProvider}
                onEnquire={openEnquiry}
                favorite={favorites.includes(provider.id)}
                onFavorite={toggleFavorite}
              />
            ))}
          </div>

          {filteredProviders.length === 0 && (
            <div className="rounded-3xl border border-dashed border-[#DCD5C7] bg-white px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5EEE9]">
                <Search size={28} className="text-[#245C48]" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#123D32]">
                No services found
              </h3>
              <p className="mt-2 text-sm text-[#73786F]">
                Try another search term or select a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All Services");
                  setLocation("Nellore");
                  setShowFavorites(false);
                }}
                className="mt-5 rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PROVIDER CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#123D32] px-7 py-10 sm:px-12 sm:py-14">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#D8BE8B]">
                Grow with ApartmentHub
              </span>
              <h2 className="mt-3 text-3xl font-bold text-white">
                Are you a Service Professional?
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Register your business, connect with nearby apartment
                communities and receive service enquiries from local residents.
              </p>
              <p className="mt-4 text-sm font-semibold text-[#D8BE8B]">
                Provider subscription: ₹99 / month
              </p>
            </div>

            <Link
              href="/service-provider/register"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#C5A46D] px-7 py-4 text-sm font-bold text-[#123D32] transition hover:bg-[#D8BE8B]"
            >
              Register Your Business
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#102F28] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D]">
                <Building2 size={22} className="text-[#123D32]" />
              </div>
              <span className="text-lg font-bold">ApartmentHub</span>
            </div>
            <p className="mt-3 text-xs text-white/60">
              Better communities. Easier living.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-white/70">
            <Link href="/" className="hover:text-[#D8BE8B]">
              Home
            </Link>
            <Link href="/apartments" className="hover:text-[#D8BE8B]">
              Apartments
            </Link>
            <Link href="/services" className="hover:text-[#D8BE8B]">
              Services
            </Link>
            <Link href="/login" className="hover:text-[#D8BE8B]">
              Login
            </Link>
            <Link
              href="/service-provider/register"
              className="hover:text-[#D8BE8B]"
            >
              Become a Provider
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-center text-xs text-white/40">
          © {new Date().getFullYear()} ApartmentHub. All rights reserved.
        </div>
      </footer>

      {/* MODALS */}
      <ServiceModal
        provider={selectedProvider}
        onClose={() => setSelectedProvider(null)}
        onEnquire={openEnquiry}
      />

      <EnquiryModal
        provider={enquiryProvider}
        onClose={() => setEnquiryProvider(null)}
      />
    </main>
  );
}
