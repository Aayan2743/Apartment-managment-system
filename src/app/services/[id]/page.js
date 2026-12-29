"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Star,
  Wrench,
  X,
  Zap,
  Menu,
  Home,
  Heart,
  Award,
  BriefcaseBusiness,
  ThumbsUp,
} from "lucide-react";

const providers = [
  {
    id: "1",
    slug: "ravi-plumbing-services",
    name: "Ravi Plumbing Services",
    category: "Plumbing",
    rating: 4.8,
    reviews: 124,
    distance: "1.2 km",
    startingPrice: 199,
    experience: "8+ Years",
    completedJobs: "450+",
    responseTime: "Within 30 minutes",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43210",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1200&q=85",
    description:
      "Professional plumbing services for apartments, homes and commercial properties. We provide reliable plumbing solutions with experienced technicians and quality materials.",
    services: [
      { name: "Tap and Faucet Repair", price: "₹199 onwards" },
      { name: "Bathroom Plumbing", price: "₹499 onwards" },
      { name: "Pipe Leakage Repair", price: "₹299 onwards" },
      { name: "Water Tank Installation", price: "₹999 onwards" },
      { name: "Drainage Cleaning", price: "₹399 onwards" },
      { name: "New Plumbing Installation", price: "Get a quote" },
    ],
    highlights: [
      "Experienced technicians",
      "Quick response",
      "Transparent pricing",
      "Quality materials",
      "Residential and commercial",
    ],
    hours: [
      { day: "Monday - Friday", time: "9:00 AM - 8:00 PM" },
      { day: "Saturday", time: "9:00 AM - 6:00 PM" },
      { day: "Sunday", time: "10:00 AM - 2:00 PM" },
    ],
  },
  {
    id: "2",
    slug: "sri-sai-electrical-works",
    name: "Sri Sai Electrical Works",
    category: "Electrical",
    rating: 4.7,
    reviews: 98,
    distance: "2.4 km",
    startingPrice: 249,
    experience: "7+ Years",
    completedJobs: "380+",
    responseTime: "Within 45 minutes",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43211",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=85",
    description:
      "Reliable electrical repair and installation services for residential apartments and commercial spaces. Our team handles electrical maintenance, wiring, lighting and troubleshooting.",
    services: [
      { name: "Electrical Inspection", price: "₹249 onwards" },
      { name: "Fan Installation", price: "₹299 onwards" },
      { name: "Switchboard Repair", price: "₹199 onwards" },
      { name: "Lighting Installation", price: "₹299 onwards" },
      { name: "Wiring and Rewiring", price: "Get a quote" },
      { name: "Electrical Fault Repair", price: "₹399 onwards" },
    ],
    highlights: [
      "Experienced electricians",
      "Safety-focused work",
      "Quick troubleshooting",
      "Residential and commercial",
      "Affordable service charges",
    ],
    hours: [
      { day: "Monday - Friday", time: "9:00 AM - 8:00 PM" },
      { day: "Saturday", time: "9:00 AM - 6:00 PM" },
      { day: "Sunday", time: "10:00 AM - 2:00 PM" },
    ],
  },
  {
    id: "3",
    slug: "clean-home-experts",
    name: "Clean Home Experts",
    category: "Housekeeping",
    rating: 4.6,
    reviews: 86,
    distance: "3.1 km",
    startingPrice: 499,
    experience: "5+ Years",
    completedJobs: "300+",
    responseTime: "Within 1 hour",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43212",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=85",
    description:
      "Professional home cleaning and housekeeping services. From regular home cleaning to deep cleaning, we help maintain a hygienic and comfortable living space.",
    services: [
      { name: "Basic Home Cleaning", price: "₹499 onwards" },
      { name: "Deep Home Cleaning", price: "₹1,499 onwards" },
      { name: "Kitchen Cleaning", price: "₹599 onwards" },
      { name: "Bathroom Cleaning", price: "₹399 onwards" },
      { name: "Move-in / Move-out Cleaning", price: "Get a quote" },
    ],
    highlights: [
      "Trained cleaning staff",
      "Professional cleaning equipment",
      "Flexible scheduling",
      "Residential cleaning",
      "Affordable packages",
    ],
    hours: [
      { day: "Monday - Saturday", time: "8:00 AM - 7:00 PM" },
      { day: "Sunday", time: "9:00 AM - 2:00 PM" },
    ],
  },
  {
    id: "4",
    slug: "freshwash-laundry",
    name: "FreshWash Laundry",
    category: "Laundry",
    rating: 4.9,
    reviews: 156,
    distance: "0.8 km",
    startingPrice: 99,
    experience: "6+ Years",
    completedJobs: "700+",
    responseTime: "Same-day pickup",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43213",
    image:
      "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1200&q=85",
    description:
      "Convenient laundry and dry-cleaning services with pickup and delivery options. We take care of your everyday laundry with professional washing and ironing.",
    services: [
      { name: "Regular Washing", price: "₹99 onwards" },
      { name: "Steam Ironing", price: "₹10 onwards" },
      { name: "Dry Cleaning", price: "₹149 onwards" },
      { name: "Blanket Cleaning", price: "₹199 onwards" },
      { name: "Pickup and Delivery", price: "Check availability" },
    ],
    highlights: [
      "Pickup and delivery",
      "Quality detergents",
      "Careful garment handling",
      "Express service options",
      "Affordable laundry packages",
    ],
    hours: [
      { day: "Monday - Saturday", time: "8:00 AM - 9:00 PM" },
      { day: "Sunday", time: "9:00 AM - 5:00 PM" },
    ],
  },
  {
    id: "5",
    slug: "royal-painting-solutions",
    name: "Royal Painting Solutions",
    category: "Painting",
    rating: 4.5,
    reviews: 72,
    distance: "4.2 km",
    startingPrice: 999,
    experience: "9+ Years",
    completedJobs: "250+",
    responseTime: "Within 2 hours",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43214",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1200&q=85",
    description:
      "Complete interior and exterior painting services for apartments and independent houses. We help transform your spaces with quality finishes and professional painters.",
    services: [
      { name: "Interior Painting", price: "Get a quote" },
      { name: "Exterior Painting", price: "Get a quote" },
      { name: "Wall Texture Design", price: "₹999 onwards" },
      { name: "Wall Putty Work", price: "Get a quote" },
      { name: "Waterproofing", price: "Get a quote" },
    ],
    highlights: [
      "Experienced painters",
      "Quality paint products",
      "Interior and exterior work",
      "Free initial estimate",
      "Professional finishing",
    ],
    hours: [
      { day: "Monday - Saturday", time: "9:00 AM - 7:00 PM" },
      { day: "Sunday", time: "By appointment" },
    ],
  },
  {
    id: "6",
    slug: "safeguard-pest-control",
    name: "SafeGuard Pest Control",
    category: "Pest Control",
    rating: 4.7,
    reviews: 91,
    distance: "2.8 km",
    startingPrice: 599,
    experience: "6+ Years",
    completedJobs: "420+",
    responseTime: "Within 1 hour",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43215",
    image:
      "https://images.unsplash.com/photo-1632935190508-b1a6f2b4c9d7?w=1200&q=85",
    description:
      "Professional pest control solutions for apartments and homes. Our services help manage common household pests with appropriate treatment methods.",
    services: [
      { name: "General Pest Control", price: "₹599 onwards" },
      { name: "Cockroach Treatment", price: "₹699 onwards" },
      { name: "Termite Treatment", price: "Get a quote" },
      { name: "Bed Bug Treatment", price: "₹999 onwards" },
      { name: "Mosquito Control", price: "₹799 onwards" },
    ],
    highlights: [
      "Trained service team",
      "Home and apartment treatments",
      "Scheduled appointments",
      "Multiple pest solutions",
      "Service guidance",
    ],
    hours: [
      { day: "Monday - Saturday", time: "9:00 AM - 6:00 PM" },
      { day: "Sunday", time: "By appointment" },
    ],
  },
  {
    id: "7",
    slug: "coolcare-ac-services",
    name: "CoolCare AC Services",
    category: "AC Repair",
    rating: 4.8,
    reviews: 105,
    distance: "3.5 km",
    startingPrice: 399,
    experience: "8+ Years",
    completedJobs: "500+",
    responseTime: "Within 1 hour",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43216",
    image:
      "https://images.unsplash.com/photo-1631545806609-8f7a9e6d2c0b?w=1200&q=85",
    description:
      "Air conditioning installation, servicing and repair for residential and commercial customers.",
    services: [
      { name: "AC General Service", price: "₹399 onwards" },
      { name: "AC Installation", price: "₹999 onwards" },
      { name: "AC Gas Refill", price: "Get a quote" },
      { name: "AC Repair", price: "₹499 onwards" },
    ],
    highlights: [
      "Experienced AC technicians",
      "Installation and repair",
      "Residential and commercial",
      "Scheduled appointments",
    ],
    hours: [
      { day: "Monday - Saturday", time: "9:00 AM - 7:00 PM" },
      { day: "Sunday", time: "10:00 AM - 4:00 PM" },
    ],
  },
  {
    id: "8",
    slug: "green-garden-services",
    name: "Green Garden Services",
    category: "Gardening",
    rating: 4.6,
    reviews: 64,
    distance: "3.9 km",
    startingPrice: 299,
    experience: "5+ Years",
    completedJobs: "180+",
    responseTime: "Within 2 hours",
    location: "Nellore, Andhra Pradesh",
    phone: "+91 98765 43217",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85",
    description:
      "Garden maintenance and landscaping services for apartment communities, homes and outdoor spaces.",
    services: [
      { name: "Garden Maintenance", price: "₹299 onwards" },
      { name: "Lawn Care", price: "₹499 onwards" },
      { name: "Plant Installation", price: "Get a quote" },
      { name: "Landscape Design", price: "Get a quote" },
    ],
    highlights: [
      "Garden maintenance",
      "Plant care guidance",
      "Residential and apartment gardens",
      "Flexible service plans",
    ],
    hours: [
      { day: "Monday - Saturday", time: "7:00 AM - 6:00 PM" },
      { day: "Sunday", time: "By appointment" },
    ],
  },
];

const relatedProviders = [
  "ravi-plumbing-services",
  "sri-sai-electrical-works",
  "clean-home-experts",
  "freshwash-laundry",
  "royal-painting-solutions",
  "safeguard-pest-control",
  "coolcare-ac-services",
  "green-garden-services",
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9E2D5] bg-[#FBF8F1]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32] text-[#C5A46D]">
            <Home size={23} />
          </div>
          <div>
            <p className="text-xl font-bold tracking-tight text-[#123D32]">
              ApartmentHub
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B8054]">
              Better community living
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {[
            ["Home", "/"],
            ["Apartments", "/apartments"],
            ["Services", "/services"],
            ["Pricing", "/pricing"],
            ["About", "/about"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className={`text-sm font-medium transition ${
                label === "Services"
                  ? "text-[#123D32]"
                  : "text-[#73786F] hover:text-[#123D32]"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/service-provider/register"
            className="rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48]"
          >
            Join as Provider
            <ArrowUpRight className="ml-2 inline" size={15} />
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-[#E9E2D5] p-2 text-[#123D32] lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E9E2D5] bg-[#FBF8F1] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {[
              ["Home", "/"],
              ["Apartments", "/apartments"],
              ["Services", "/services"],
              ["Pricing", "/pricing"],
              ["About", "/about"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#252C28]"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/service-provider/register"
              className="rounded-xl bg-[#123D32] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Join as Provider
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#123D32] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Home size={22} />
            </div>
            <span className="text-2xl font-bold">ApartmentHub</span>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/65">
            A smarter way to manage apartments, connect residents and discover
            trusted local service providers.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-[#D8BD8C]">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <Link href="/apartments">Explore Apartments</Link>
            <Link href="/services">Find Services</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About Us</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-[#D8BD8C]">Contact</h3>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <a href="tel:+918919273834">+91 89192 73834</a>
            <a href="mailto:support@apartmenthub.com">
              support@apartmenthub.com
            </a>
            <span>India</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} ApartmentHub. All rights reserved.
      </div>
    </footer>
  );
}

function WhatsAppButton({ phone, providerName }) {
  const message = encodeURIComponent(
    `Hello ${providerName}, I found your service on ApartmentHub. I would like to know more about your services.`,
  );

  const digits = phone.replace(/\D/g, "");
  const whatsappNumber = digits.startsWith("91") ? digits : `91${digits}`;

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D9E8DD] bg-[#F0F7F1] px-5 py-3.5 text-sm font-semibold text-[#245C48] transition hover:bg-[#E5EEE9]"
    >
      <MessageCircle size={18} />
      WhatsApp Provider
    </a>
  );
}

function EnquiryModal({ provider, onClose }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  if (!provider) return null;

  function updateField(e) {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!form.service) {
      nextErrors.service = "Please select a service.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please enter your enquiry.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#10251E]/70 p-4 backdrop-blur-sm">
      <div className="my-8 w-full max-w-xl rounded-3xl bg-[#FBF8F1] p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A18453]">
              Contact service provider
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#123D32]">
              Send an enquiry
            </h2>
            <p className="mt-1 text-sm text-[#73786F]">{provider.name}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-[#E9E2D5] p-2 text-[#73786F] hover:bg-[#E9E2D5]"
            aria-label="Close enquiry"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5EEE9] text-[#245C48]">
              <CheckCircle2 size={34} />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#123D32]">
              Enquiry submitted!
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#73786F]">
              This is a frontend demonstration. Your enquiry has not been sent
              or saved to a server.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-xl bg-[#123D32] px-7 py-3 text-sm font-semibold text-white"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Your Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#E5DED1] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#245C48]"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                  Mobile Number *
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  maxLength={10}
                  inputMode="numeric"
                  placeholder="10-digit number"
                  className="w-full rounded-xl border border-[#E5DED1] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="Your email"
                  className="w-full rounded-xl border border-[#E5DED1] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Select Service *
              </label>
              <select
                name="service"
                value={form.service}
                onChange={updateField}
                className="w-full rounded-xl border border-[#E5DED1] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              >
                <option value="">Choose a service</option>
                {provider.services.map((service) => (
                  <option key={service.name} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="mt-1 text-xs text-red-600">{errors.service}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                Message *
              </label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={updateField}
                placeholder="Describe what service you need..."
                className="w-full resize-none rounded-xl border border-[#E5DED1] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#245C48]"
            >
              Submit Enquiry
              <Send size={17} />
            </button>
            <p className="text-center text-xs text-[#92958D]">
              Demo form only. Connect your Laravel API to send real enquiries.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function RelatedCard({ provider }) {
  return (
    <Link
      href={`/services/${provider.slug}`}
      className="group overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={provider.image}
          alt={provider.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-[#FBF8F1] px-3 py-1.5 text-xs font-semibold text-[#123D32]">
          {provider.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-[#123D32]">{provider.name}</h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs font-semibold text-[#9A7B47]">
            <Star size={14} fill="currentColor" />
            {provider.rating} ({provider.reviews})
          </span>
          <span className="text-xs text-[#73786F]">{provider.distance}</span>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[#F0EBE1] pt-3">
          <span className="text-xs text-[#73786F]">Starting from</span>
          <span className="font-bold text-[#123D32]">
            ₹{provider.startingPrice}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ServiceProviderDetailsPage() {
  const params = useParams();
  const slug = String(params?.slug || "");

  const provider = providers.find((item) => item.slug === slug);

  const [activeTab, setActiveTab] = useState("overview");
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);

  if (!provider) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FBF8F1] px-5">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E5EEE9] text-[#245C48]">
            <Wrench size={34} />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-[#123D32]">
            Service provider not found
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#73786F]">
            The service provider you are looking for may have been removed or
            the URL may be incorrect.
          </p>
          <Link
            href="/services"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={17} />
            Back to Services
          </Link>
        </div>
      </main>
    );
  }

  const related = providers
    .filter(
      (item) =>
        item.slug !== provider.slug && item.category === provider.category,
    )
    .concat(
      providers.filter(
        (item) =>
          item.slug !== provider.slug && item.category !== provider.category,
      ),
    )
    .slice(0, 3);

  const visibleServices = showAllServices
    ? provider.services
    : provider.services.slice(0, 4);

  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      <Navbar />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-5 pt-7 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#92958D]">
          <Link href="/" className="hover:text-[#123D32]">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link href="/services" className="hover:text-[#123D32]">
            Services
          </Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-[#123D32]">{provider.name}</span>
        </div>

        <Link
          href="/services"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#245C48] hover:text-[#123D32]"
        >
          <ArrowLeft size={17} />
          Back to all services
        </Link>
      </div>

      {/* Main provider section */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            {/* Cover */}
            <div className="relative h-[280px] overflow-hidden rounded-3xl sm:h-[390px]">
              <img
                src={provider.image}
                alt={provider.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10251E]/70 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <span className="mb-3 inline-flex rounded-lg bg-[#C5A46D] px-3 py-1.5 text-xs font-bold text-[#123D32]">
                    {provider.category}
                  </span>
                  <h1 className="text-2xl font-bold text-white sm:text-4xl">
                    {provider.name}
                  </h1>
                  <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
                    <MapPin size={16} />
                    {provider.location}
                  </p>
                </div>
                <div className="flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-sm font-bold text-[#123D32]">
                  <Star size={16} fill="#C5A46D" className="text-[#C5A46D]" />
                  {provider.rating}
                  <span className="font-normal text-[#73786F]">
                    ({provider.reviews} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  icon: BriefcaseBusiness,
                  label: "Experience",
                  value: provider.experience,
                },
                {
                  icon: ThumbsUp,
                  label: "Completed Jobs",
                  value: provider.completedJobs,
                },
                {
                  icon: MapPin,
                  label: "Distance",
                  value: provider.distance,
                },
                {
                  icon: Clock,
                  label: "Response",
                  value: provider.responseTime,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#E9E2D5] bg-white p-4"
                >
                  <stat.icon size={20} className="text-[#A18453]" />
                  <p className="mt-3 text-lg font-bold text-[#123D32]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#92958D]">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mt-9 flex gap-6 overflow-x-auto border-b border-[#E9E2D5]">
              {[
                ["overview", "Overview"],
                ["services", "Services & Pricing"],
                ["hours", "Working Hours"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`relative shrink-0 pb-4 text-sm font-semibold transition ${
                    activeTab === key
                      ? "text-[#123D32]"
                      : "text-[#92958D] hover:text-[#245C48]"
                  }`}
                >
                  {label}
                  {activeTab === key && (
                    <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#C5A46D]" />
                  )}
                </button>
              ))}
            </div>

            {/* Overview */}
            {activeTab === "overview" && (
              <div className="space-y-8 pt-8">
                <div>
                  <h2 className="text-xl font-bold text-[#123D32]">
                    About this provider
                  </h2>
                  <p className="mt-4 text-sm leading-8 text-[#73786F]">
                    {provider.description}
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#123D32]">
                    Why choose {provider.name}?
                  </h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {provider.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-xl border border-[#E9E2D5] bg-white p-4"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E5EEE9] text-[#245C48]">
                          <Check size={16} />
                        </span>
                        <span className="text-sm font-medium text-[#252C28]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#123D32]">
                    Service location
                  </h2>
                  <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                      <MapPin size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#123D32]">
                        {provider.location}
                      </p>
                      <p className="mt-1 text-xs text-[#92958D]">
                        Approx. {provider.distance} from the selected location
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Services */}
            {activeTab === "services" && (
              <div className="pt-8">
                <h2 className="text-xl font-bold text-[#123D32]">
                  Services and pricing
                </h2>
                <p className="mt-2 text-sm text-[#73786F]">
                  Explore the services offered by this provider.
                </p>

                <div className="mt-5 space-y-3">
                  {provider.services.map((service) => (
                    <div
                      key={service.name}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E2D5] bg-white p-5"
                    >
                      <div>
                        <h3 className="font-semibold text-[#123D32]">
                          {service.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#92958D]">
                          Service price
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-[#245C48]">
                          {service.price}
                        </span>
                        <button
                          onClick={() => setShowEnquiry(true)}
                          className="rounded-lg bg-[#E5EEE9] px-3 py-2 text-xs font-bold text-[#245C48] hover:bg-[#D9E8DD]"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Working hours */}
            {activeTab === "hours" && (
              <div className="pt-8">
                <h2 className="text-xl font-bold text-[#123D32]">
                  Working hours
                </h2>
                <div className="mt-5 overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white">
                  {provider.hours.map((item, index) => (
                    <div
                      key={item.day}
                      className={`flex flex-wrap justify-between gap-3 p-5 ${
                        index !== provider.hours.length - 1
                          ? "border-b border-[#F0EBE1]"
                          : ""
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#252C28]">
                        {item.day}
                      </span>
                      <span className="text-sm text-[#73786F]">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Enquiry sidebar */}
          <aside className="h-fit space-y-5 lg:sticky lg:top-28">
            <div className="rounded-3xl border border-[#E9E2D5] bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A18453]">
                Service starting from
              </p>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-4xl font-bold text-[#123D32]">
                  ₹{provider.startingPrice}
                </span>
                <span className="pb-1 text-sm text-[#92958D]">/ service</span>
              </div>

              <div className="my-6 border-t border-[#F0EBE1]" />

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#73786F]">Customer rating</span>
                  <span className="flex items-center gap-1 font-bold text-[#123D32]">
                    <Star size={15} fill="#C5A46D" className="text-[#C5A46D]" />
                    {provider.rating}/5
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#73786F]">Reviews</span>
                  <span className="font-semibold text-[#252C28]">
                    {provider.reviews}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#73786F]">Distance</span>
                  <span className="font-semibold text-[#252C28]">
                    {provider.distance}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#73786F]">Experience</span>
                  <span className="font-semibold text-[#252C28]">
                    {provider.experience}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowEnquiry(true)}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#245C48]"
              >
                Request a Service
                <ArrowRight size={17} />
              </button>

              <div className="mt-3">
                <WhatsAppButton
                  phone={provider.phone}
                  providerName={provider.name}
                />
              </div>

              <a
                href={`tel:${provider.phone.replace(/\s/g, "")}`}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E9E2D5] px-5 py-3.5 text-sm font-semibold text-[#123D32] transition hover:bg-[#FBF8F1]"
              >
                <Phone size={17} />
                Call Provider
              </a>

              <p className="mt-5 text-center text-xs leading-5 text-[#92958D]">
                Service prices and availability should be confirmed directly
                with the provider.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9E2D5] bg-[#F0F4ED] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#245C48]">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#123D32]">
                    Book with confidence
                  </h3>
                  <p className="mt-1 text-xs text-[#73786F]">
                    Connect directly with providers
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related providers */}
      <section className="border-t border-[#E9E2D5] bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A18453]">
                Discover more
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#123D32] sm:text-3xl">
                Other service providers
              </h2>
              <p className="mt-2 text-sm text-[#73786F]">
                Explore more professionals in your area.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#245C48]"
            >
              View all services
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <RelatedCard key={item.slug} provider={item} />
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {showEnquiry && (
        <EnquiryModal
          provider={provider}
          onClose={() => setShowEnquiry(false)}
        />
      )}
    </main>
  );
}
