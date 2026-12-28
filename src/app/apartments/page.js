"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Heart,
  Building2,
  X,
  SlidersHorizontal,
  ArrowUpDown,
  BedDouble,
  Bath,
  Car,
  Maximize2,
  CheckCircle2,
  Home,
  ChevronDown,
} from "lucide-react";

const properties = [
  {
    id: 1,
    name: "Green Valley Residency",
    location: "Nellore, Andhra Pradesh",
    price: 6500000,
    priceLabel: "₹65 Lakhs",
    purpose: "Sale",
    category: "Residential",
    bedrooms: 3,
    bathrooms: 2,
    area: 1450,
    parking: true,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    featured: true,
    description: "Spacious family apartment with modern amenities.",
  },
  {
    id: 2,
    name: "Royal Palm Apartments",
    location: "Chennai, Tamil Nadu",
    price: 18000,
    priceLabel: "₹18,000",
    purpose: "Rent",
    category: "Residential",
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    parking: true,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    featured: false,
    description: "Comfortable apartment in a well-connected location.",
  },
  {
    id: 3,
    name: "Business Square",
    location: "Hyderabad, Telangana",
    price: 9500000,
    priceLabel: "₹95 Lakhs",
    purpose: "Sale",
    category: "Commercial",
    bedrooms: 0,
    bathrooms: 2,
    area: 1800,
    parking: true,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    featured: true,
    description: "Premium commercial space for business operations.",
  },
  {
    id: 4,
    name: "Sunrise Luxury Homes",
    location: "Vijayawada, Andhra Pradesh",
    price: 25000,
    priceLabel: "₹25,000",
    purpose: "Rent",
    category: "Residential",
    bedrooms: 3,
    bathrooms: 3,
    area: 1650,
    parking: false,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    featured: false,
    description: "Elegant home with a spacious living area.",
  },
  {
    id: 5,
    name: "Lake View Residency",
    location: "Hyderabad, Telangana",
    price: 7800000,
    priceLabel: "₹78 Lakhs",
    purpose: "Sale",
    category: "Residential",
    bedrooms: 3,
    bathrooms: 2,
    area: 1550,
    parking: true,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
    featured: false,
    description: "Beautiful apartment with excellent community facilities.",
  },
  {
    id: 6,
    name: "City Centre Offices",
    location: "Nellore, Andhra Pradesh",
    price: 30000,
    priceLabel: "₹30,000",
    purpose: "Rent",
    category: "Commercial",
    bedrooms: 0,
    bathrooms: 1,
    area: 950,
    parking: true,
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900",
    featured: false,
    description: "Ready-to-use commercial office space.",
  },
];

const cities = [
  "All Locations",
  "Nellore",
  "Hyderabad",
  "Chennai",
  "Vijayawada",
];

export default function ApartmentsPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [purpose, setPurpose] = useState("All");
  const [category, setCategory] = useState("All");
  const [parkingOnly, setParkingOnly] = useState(false);
  const [sort, setSort] = useState("default");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const initialLocation = params.get("location");
    const initialType = params.get("type");
    const initialParking = params.get("parking");

    if (initialLocation) {
      setSearch(initialLocation);
    }

    if (initialType) {
      const normalized = initialType.toLowerCase();

      if (normalized === "buy" || normalized === "sale") {
        setPurpose("Sale");
      } else if (normalized === "rent") {
        setPurpose("Rent");
      } else if (normalized === "commercial") {
        setCategory("Commercial");
      }
    }

    if (initialParking === "true") {
      setParkingOnly(true);
    }
  }, []);

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    if (search.trim()) {
      const keyword = search.toLowerCase();

      result = result.filter(
        (property) =>
          property.name.toLowerCase().includes(keyword) ||
          property.location.toLowerCase().includes(keyword),
      );
    }

    if (location !== "All Locations") {
      result = result.filter((property) =>
        property.location.toLowerCase().includes(location.toLowerCase()),
      );
    }

    if (purpose !== "All") {
      result = result.filter((property) => property.purpose === purpose);
    }

    if (category !== "All") {
      result = result.filter((property) => property.category === category);
    }

    if (parkingOnly) {
      result = result.filter((property) => property.parking);
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, location, purpose, category, parkingOnly, sort]);

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const clearFilters = () => {
    setSearch("");
    setLocation("All Locations");
    setPurpose("All");
    setCategory("All");
    setParkingOnly(false);
    setSort("default");
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      {/* Header */}
      <header className="bg-[#123D32] text-white">
        <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-[#C5A46D]"
          >
            <Building2 size={17} />
            ApartmentHub
          </Link>

          <div className="pb-8 pt-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
              Find your perfect space
            </p>

            <h1 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
              Discover apartments that feel like home.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Explore residential apartments, rental homes and commercial
              properties in your preferred location.
            </p>
          </div>
        </div>
      </header>

      {/* Search */}
      <section className="relative z-10 mx-auto -mt-6 max-w-7xl px-5 sm:px-8">
        <div className="grid gap-3 rounded-2xl border border-[#E9E2D5] bg-white p-4 shadow-lg md:grid-cols-[1fr_220px_auto] md:p-5">
          <div className="flex items-center gap-3 rounded-xl bg-[#FBF8F1] px-4">
            <Search size={19} className="text-[#73786F]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search apartment or location..."
              className="w-full bg-transparent py-4 text-sm text-[#252C28] outline-none placeholder:text-[#9A9D95]"
            />
            {search && (
              <button onClick={() => setSearch("")}>
                <X size={17} className="text-[#73786F]" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-[#FBF8F1] px-4">
            <MapPin size={18} className="text-[#245C48]" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent py-4 text-sm text-[#252C28] outline-none"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setSearch(search.trim())}
            className="rounded-xl bg-[#245C48] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#123D32]"
          >
            Search Properties
          </button>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17D45]">
              Property collection
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#252C28] sm:text-3xl">
              Explore available properties
            </h2>
            <p className="mt-2 text-sm text-[#73786F]">
              {filteredProperties.length} properties found
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4">
              <ArrowUpDown size={16} className="text-[#73786F]" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent py-3 text-sm text-[#252C28] outline-none"
              >
                <option value="default">Recommended</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>

            <button
              onClick={clearFilters}
              className="rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm font-medium text-[#245C48] hover:bg-[#E5EEE9]"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 rounded-2xl border border-[#E9E2D5] bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#252C28]">
            <SlidersHorizontal size={17} />
            Refine your search
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Sale", "Rent"].map((item) => (
              <button
                key={item}
                onClick={() => setPurpose(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  purpose === item
                    ? "bg-[#123D32] text-white"
                    : "bg-[#FBF8F1] text-[#73786F] hover:bg-[#E5EEE9]"
                }`}
              >
                {item === "All"
                  ? "All Properties"
                  : item === "Sale"
                    ? "Buy"
                    : "Rent"}
              </button>
            ))}

            <div className="mx-1 hidden h-9 w-px bg-[#E9E2D5] sm:block" />

            {["All", "Residential", "Commercial"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  category === item
                    ? "bg-[#245C48] text-white"
                    : "bg-[#FBF8F1] text-[#73786F] hover:bg-[#E5EEE9]"
                }`}
              >
                {item === "All" ? "All Types" : item}
              </button>
            ))}
          </div>

          <div className="mt-5 border-t border-[#F0ECE4] pt-4">
            <label className="inline-flex cursor-pointer items-center gap-3 text-sm text-[#4B554E]">
              <input
                type="checkbox"
                checked={parkingOnly}
                onChange={(e) => setParkingOnly(e.target.checked)}
                className="h-4 w-4 accent-[#245C48]"
              />
              Show properties with parking only
            </label>
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property, index) => (
              <motion.article
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 flex gap-2">
                    <span className="rounded-full bg-[#123D32] px-3 py-1.5 text-xs font-semibold text-white">
                      {property.purpose === "Sale" ? "For Sale" : "For Rent"}
                    </span>

                    {property.featured && (
                      <span className="rounded-full bg-[#C5A46D] px-3 py-1.5 text-xs font-semibold text-[#252C28]">
                        Featured
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => toggleFavorite(property.id)}
                    aria-label="Toggle favorite"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md"
                  >
                    <Heart
                      size={19}
                      className={
                        favorites.includes(property.id)
                          ? "fill-red-500 text-red-500"
                          : "text-[#73786F]"
                      }
                    />
                  </button>

                  <div className="absolute bottom-4 left-4 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#245C48]">
                    {property.category}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-[#252C28]">
                        {property.name}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-[#73786F]">
                        <MapPin size={15} />
                        {property.location}
                      </p>
                    </div>

                    <CheckCircle2
                      size={19}
                      className="mt-1 shrink-0 text-[#245C48]"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#73786F]">
                    {property.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-4 border-y border-[#F0ECE4] py-4 text-xs text-[#73786F]">
                    {property.bedrooms > 0 && (
                      <span className="flex items-center gap-1.5">
                        <BedDouble size={16} />
                        {property.bedrooms} Beds
                      </span>
                    )}

                    <span className="flex items-center gap-1.5">
                      <Bath size={16} />
                      {property.bathrooms} Baths
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Maximize2 size={15} />
                      {property.area} sqft
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Car size={16} />
                      {property.parking ? "Parking" : "No Parking"}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#73786F]">
                        {property.purpose === "Rent" ? "Monthly rent" : "Price"}
                      </p>
                      <p className="mt-1 text-xl font-bold text-[#123D32]">
                        {property.priceLabel}
                        {property.purpose === "Rent" && (
                          <span className="text-xs font-normal text-[#73786F]">
                            /mo
                          </span>
                        )}
                      </p>
                    </div>

                    <Link
                      href={`/apartments/${property.id}`}
                      className="rounded-xl bg-[#E5EEE9] px-4 py-3 text-sm font-semibold text-[#245C48] transition hover:bg-[#245C48] hover:text-white"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#D9D2C5] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5EEE9]">
              <Home size={28} className="text-[#245C48]" />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-[#252C28]">
              No properties found
            </h3>

            <p className="mt-2 text-sm text-[#73786F]">
              Try changing your search or removing some filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="rounded-3xl bg-[#E5EEE9] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17D45]">
                Have a property?
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[#123D32] sm:text-3xl">
                List your apartment with us.
              </h2>
              <p className="mt-3 text-sm text-[#73786F]">
                Connect with residents and people searching for properties.
              </p>
            </div>

            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-xl bg-[#123D32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#245C48]"
            >
              List Your Apartment
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
