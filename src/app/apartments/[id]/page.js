"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Heart,
  Share2,
  BedDouble,
  Bath,
  Car,
  Maximize2,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
  Send,
  Building2,
  Wifi,
  Dumbbell,
  Trees,
  Waves,
  Camera,
  CalendarDays,
  X,
} from "lucide-react";

const properties = [
  {
    id: "1",
    name: "Green Valley Residency",
    location: "Nellore, Andhra Pradesh",
    price: "₹65 Lakhs",
    purpose: "For Sale",
    category: "Residential Apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 1450,
    parking: true,
    description:
      "Experience comfortable community living at Green Valley Residency. This spacious apartment offers a thoughtfully designed layout, excellent natural lighting and convenient access to everyday essentials. Ideal for families looking for a peaceful and well-connected residential location.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200",
    ],
    amenities: [
      "24/7 Security",
      "Power Backup",
      "Lift Facility",
      "Children's Play Area",
      "Community Hall",
      "CCTV Surveillance",
      "Visitor Parking",
      "Water Supply",
    ],
    features: [
      "Spacious Living Room",
      "Modular Kitchen",
      "Balcony",
      "Premium Flooring",
      "Natural Lighting",
      "Ventilated Bedrooms",
    ],
    owner: {
      name: "Apartment Sales Team",
      role: "Property Contact",
      phone: "+91 89192 73834",
      email: "support@apartmenthub.com",
    },
  },
  {
    id: "2",
    name: "Royal Palm Apartments",
    location: "Chennai, Tamil Nadu",
    price: "₹18,000 / month",
    purpose: "For Rent",
    category: "Residential Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    parking: true,
    description:
      "A comfortable residential apartment with practical living spaces and convenient connectivity to nearby facilities.",
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
    ],
    amenities: [
      "24/7 Security",
      "Lift Facility",
      "Power Backup",
      "Water Supply",
      "Visitor Parking",
    ],
    features: [
      "Spacious Living Room",
      "Balcony",
      "Modular Kitchen",
      "Natural Lighting",
    ],
    owner: {
      name: "Apartment Sales Team",
      role: "Property Contact",
      phone: "+91 89192 73834",
      email: "support@apartmenthub.com",
    },
  },
  {
    id: "3",
    name: "Business Square",
    location: "Hyderabad, Telangana",
    price: "₹95 Lakhs",
    purpose: "For Sale",
    category: "Commercial Space",
    bedrooms: 0,
    bathrooms: 2,
    area: 1800,
    parking: true,
    description:
      "A premium commercial space suitable for offices and business operations, with a practical layout and convenient access.",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
    ],
    amenities: [
      "Lift Facility",
      "Security",
      "Power Backup",
      "Visitor Parking",
      "Water Supply",
    ],
    features: [
      "Open Office Layout",
      "Reception Space",
      "Natural Lighting",
      "Commercial Access",
    ],
    owner: {
      name: "Apartment Sales Team",
      role: "Property Contact",
      phone: "+91 89192 73834",
      email: "support@apartmenthub.com",
    },
  },
  {
    id: "4",
    name: "Sunrise Luxury Homes",
    location: "Vijayawada, Andhra Pradesh",
    price: "₹25,000 / month",
    purpose: "For Rent",
    category: "Residential Apartment",
    bedrooms: 3,
    bathrooms: 3,
    area: 1650,
    parking: false,
    description:
      "An elegant family home with generous living space, comfortable bedrooms and a welcoming residential environment.",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    ],
    amenities: [
      "24/7 Security",
      "Power Backup",
      "Lift Facility",
      "Community Hall",
      "Water Supply",
    ],
    features: [
      "Spacious Living Room",
      "Balcony",
      "Modular Kitchen",
      "Premium Flooring",
    ],
    owner: {
      name: "Apartment Sales Team",
      role: "Property Contact",
      phone: "+91 89192 73834",
      email: "support@apartmenthub.com",
    },
  },
  {
    id: "5",
    name: "Lake View Residency",
    location: "Hyderabad, Telangana",
    price: "₹78 Lakhs",
    purpose: "For Sale",
    category: "Residential Apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 1550,
    parking: true,
    description:
      "A spacious apartment designed for comfortable family living, with convenient community facilities.",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
    ],
    amenities: [
      "Security",
      "Power Backup",
      "Lift Facility",
      "Visitor Parking",
      "Water Supply",
    ],
    features: [
      "Balcony",
      "Modular Kitchen",
      "Spacious Living Room",
      "Natural Lighting",
    ],
    owner: {
      name: "Apartment Sales Team",
      role: "Property Contact",
      phone: "+91 89192 73834",
      email: "support@apartmenthub.com",
    },
  },
  {
    id: "6",
    name: "City Centre Offices",
    location: "Nellore, Andhra Pradesh",
    price: "₹30,000 / month",
    purpose: "For Rent",
    category: "Commercial Space",
    bedrooms: 0,
    bathrooms: 1,
    area: 950,
    parking: true,
    description:
      "A practical commercial office space with a flexible layout, suitable for small businesses and professional services.",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
    ],
    amenities: ["Security", "Power Backup", "Lift Facility", "Visitor Parking"],
    features: ["Open Office Layout", "Reception Space", "Natural Lighting"],
    owner: {
      name: "Apartment Sales Team",
      role: "Property Contact",
      phone: "+91 89192 73834",
      email: "support@apartmenthub.com",
    },
  },
];

const amenityIcons = [ShieldCheck, Wifi, Dumbbell, Trees, Waves, CheckCircle2];

export default function ApartmentDetailsPage() {
  const params = useParams();
  const property = properties.find((item) => item.id === String(params.id));

  const [activeImage, setActiveImage] = useState(0);
  const [favorite, setFavorite] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!property) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FBF8F1] px-5">
        <div className="text-center">
          <Building2 size={48} className="mx-auto text-[#245C48]" />
          <h1 className="mt-5 text-2xl font-semibold text-[#252C28]">
            Property not found
          </h1>
          <p className="mt-2 text-sm text-[#73786F]">
            This property may no longer be available.
          </p>
          <Link
            href="/apartments"
            className="mt-6 inline-flex rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white"
          >
            Browse Apartments
          </Link>
        </div>
      </main>
    );
  }

  const similarProperties = properties.filter(
    (item) => item.id !== property.id && item.category === property.category,
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      {/* Top Navigation */}
      <nav className="border-b border-[#E9E2D5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/apartments"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#245C48] hover:text-[#123D32]"
          >
            <ArrowLeft size={18} />
            Back to properties
          </Link>

          <Link href="/" className="text-lg font-bold text-[#123D32]">
            ApartmentHub
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#73786F]">
          <Link href="/" className="hover:text-[#245C48]">
            Home
          </Link>
          <span>/</span>
          <Link href="/apartments" className="hover:text-[#245C48]">
            Apartments
          </Link>
          <span>/</span>
          <span className="text-[#252C28]">{property.name}</span>
        </div>

        {/* Property Title */}
        <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E5EEE9] px-3 py-1.5 text-xs font-semibold text-[#245C48]">
                {property.purpose}
              </span>
              <span className="rounded-full bg-[#F0E8D9] px-3 py-1.5 text-xs font-semibold text-[#876A3D]">
                {property.category}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-[#252C28] sm:text-4xl">
              {property.name}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-[#73786F]">
              <MapPin size={17} className="text-[#245C48]" />
              {property.location}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setFavorite(!favorite)}
              className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm text-[#252C28]"
            >
              <Heart
                size={17}
                className={favorite ? "fill-red-500 text-red-500" : ""}
              />
              Save
            </button>

            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: property.name,
                    url: window.location.href,
                  });
                } else {
                  navigator.clipboard?.writeText(window.location.href);
                }
              }}
              className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm text-[#252C28]"
            >
              <Share2 size={17} />
              Share
            </button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid gap-3 overflow-hidden rounded-2xl md:grid-cols-2">
          <button
            onClick={() => setShowGallery(true)}
            className="group relative h-[280px] overflow-hidden sm:h-[420px]"
          >
            <img
              src={property.images[0]}
              alt={property.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#123D32]">
              <Camera size={15} />
              View all photos
            </span>
          </button>

          <div className="hidden grid-cols-2 grid-rows-2 gap-3 md:grid">
            {property.images.slice(1, 5).map((image, index) => (
              <button
                key={image}
                onClick={() => {
                  setActiveImage(index + 1);
                  setShowGallery(true);
                }}
                className="overflow-hidden"
              >
                <img
                  src={image}
                  alt={`${property.name} ${index + 2}`}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details Layout */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:grid-cols-4">
              {property.bedrooms > 0 && (
                <div className="text-center">
                  <BedDouble size={22} className="mx-auto text-[#245C48]" />
                  <p className="mt-2 text-lg font-bold text-[#252C28]">
                    {property.bedrooms}
                  </p>
                  <p className="text-xs text-[#73786F]">Bedrooms</p>
                </div>
              )}

              <div className="text-center">
                <Bath size={22} className="mx-auto text-[#245C48]" />
                <p className="mt-2 text-lg font-bold text-[#252C28]">
                  {property.bathrooms}
                </p>
                <p className="text-xs text-[#73786F]">Bathrooms</p>
              </div>

              <div className="text-center">
                <Maximize2 size={22} className="mx-auto text-[#245C48]" />
                <p className="mt-2 text-lg font-bold text-[#252C28]">
                  {property.area}
                </p>
                <p className="text-xs text-[#73786F]">Sq. Ft.</p>
              </div>

              <div className="text-center">
                <Car size={22} className="mx-auto text-[#245C48]" />
                <p className="mt-2 text-lg font-bold text-[#252C28]">
                  {property.parking ? "Yes" : "No"}
                </p>
                <p className="text-xs text-[#73786F]">Parking</p>
              </div>
            </div>

            {/* Description */}
            <section className="mt-8 rounded-2xl border border-[#E9E2D5] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#252C28]">
                About this property
              </h2>
              <p className="mt-4 text-sm leading-8 text-[#73786F]">
                {property.description}
              </p>
            </section>

            {/* Amenities */}
            <section className="mt-8 rounded-2xl border border-[#E9E2D5] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#252C28]">
                Apartment amenities
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {property.amenities.map((amenity, index) => {
                  const Icon = amenityIcons[index % amenityIcons.length];

                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 text-sm text-[#4B554E]"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9]">
                        <Icon size={18} className="text-[#245C48]" />
                      </span>
                      {amenity}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Features */}
            <section className="mt-8 rounded-2xl border border-[#E9E2D5] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#252C28]">
                Property features
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {property.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full bg-[#FBF8F1] px-4 py-2.5 text-xs font-medium text-[#4B554E]"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </section>

            {/* Location */}
            <section className="mt-8 rounded-2xl border border-[#E9E2D5] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#252C28]">
                Property location
              </h2>

              <p className="mt-3 flex items-center gap-2 text-sm text-[#73786F]">
                <MapPin size={17} className="text-[#245C48]" />
                {property.location}
              </p>

              <div className="mt-5 flex h-56 items-center justify-center rounded-xl bg-[#E5EEE9]">
                <div className="text-center">
                  <MapPin size={35} className="mx-auto text-[#245C48]" />
                  <p className="mt-3 text-sm font-semibold text-[#123D32]">
                    Location map integration
                  </p>
                  <p className="mt-1 text-xs text-[#73786F]">
                    Connect Google Maps or another map provider later.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Enquiry Sidebar */}
          <aside>
            <div className="sticky top-6 rounded-2xl border border-[#E9E2D5] bg-white p-6 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wider text-[#73786F]">
                Property price
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#123D32]">
                {property.price}
              </h2>

              <div className="mt-5 flex items-center gap-3 border-b border-[#F0ECE4] pb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5EEE9]">
                  <Building2 size={22} className="text-[#245C48]" />
                </div>
                <div>
                  <p className="font-semibold text-[#252C28]">
                    {property.owner.name}
                  </p>
                  <p className="text-xs text-[#73786F]">
                    {property.owner.role}
                  </p>
                </div>
                <CheckCircle2 size={18} className="ml-auto text-[#245C48]" />
              </div>

              <h3 className="mt-5 font-semibold text-[#252C28]">
                Send an enquiry
              </h3>

              {submitted ? (
                <div className="mt-5 rounded-xl bg-[#E5EEE9] p-5 text-center">
                  <CheckCircle2 size={32} className="mx-auto text-[#245C48]" />
                  <p className="mt-3 font-semibold text-[#123D32]">
                    Enquiry submitted!
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#73786F]">
                    This is a frontend demo. Connect an API to save and deliver
                    enquiries.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-[#245C48] underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />

                  <input
                    required
                    type="tel"
                    pattern="[0-9]{10}"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />

                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="Email address (optional)"
                    className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />

                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="I'm interested in this property..."
                    className="w-full resize-none rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                  />

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123D32] py-4 text-sm font-semibold text-white transition hover:bg-[#245C48]"
                  >
                    <Send size={17} />
                    Send Enquiry
                  </button>
                </form>
              )}

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${property.owner.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#E9E2D5] py-3 text-xs font-semibold text-[#245C48]"
                >
                  <Phone size={15} />
                  Call
                </a>

                <a
                  href={`mailto:${property.owner.email}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#E9E2D5] py-3 text-xs font-semibold text-[#245C48]"
                >
                  <Mail size={15} />
                  Email
                </a>
              </div>

              <p className="mt-5 text-center text-[11px] leading-5 text-[#999B93]">
                Never share payment details or sensitive personal information
                before verifying a property.
              </p>
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="mt-16">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17D45]">
                Discover more
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#252C28]">
                Similar properties
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similarProperties.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  href={`/apartments/${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-lg font-semibold text-[#252C28]">
                      {item.name}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-[#73786F]">
                      <MapPin size={14} />
                      {item.location}
                    </p>
                    <p className="mt-4 font-bold text-[#245C48]">
                      {item.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Image Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button
            onClick={() => setShowGallery(false)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <X size={22} />
          </button>

          <div className="w-full max-w-5xl">
            <img
              src={property.images[activeImage]}
              alt={property.name}
              className="mx-auto max-h-[70vh] w-full rounded-xl object-contain"
            />

            <div className="mt-5 flex justify-center gap-3">
              {property.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setActiveImage(index)}
                  className={`h-16 w-20 overflow-hidden rounded-lg border-2 ${
                    activeImage === index
                      ? "border-[#C5A46D]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
