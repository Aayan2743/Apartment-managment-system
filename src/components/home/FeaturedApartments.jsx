"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  CarFront,
  Heart,
  ArrowUpRight,
  Building2,
} from "lucide-react";

const properties = [
  {
    id: 1,
    name: "Green Valley Residency",
    location: "Nellore, Andhra Pradesh",
    price: "₹65 Lakhs",
    type: "Residential",
    purpose: "Sale",
    beds: 3,
    baths: 2,
    area: "1,450",
    parking: true,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    featured: true,
  },
  {
    id: 2,
    name: "Royal Palm Apartments",
    location: "Chennai, Tamil Nadu",
    price: "₹18,000/mo",
    type: "Residential",
    purpose: "Rent",
    beds: 2,
    baths: 2,
    area: "1,100",
    parking: true,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    featured: false,
  },
  {
    id: 3,
    name: "Business Square",
    location: "Hyderabad, Telangana",
    price: "₹95 Lakhs",
    type: "Commercial",
    purpose: "Sale",
    beds: null,
    baths: 1,
    area: "1,800",
    parking: true,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    featured: true,
  },
  {
    id: 4,
    name: "Sunrise Luxury Homes",
    location: "Vijayawada, Andhra Pradesh",
    price: "₹25,000/mo",
    type: "Residential",
    purpose: "Rent",
    beds: 3,
    baths: 3,
    area: "1,650",
    parking: false,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
    featured: false,
  },
];

const filters = ["All Properties", "For Sale", "For Rent", "Commercial"];

export default function FeaturedApartments() {
  const [activeFilter, setActiveFilter] = useState("All Properties");
  const [favorites, setFavorites] = useState([]);

  const filteredProperties = properties.filter((property) => {
    if (activeFilter === "For Sale") {
      return property.purpose === "Sale";
    }

    if (activeFilter === "For Rent") {
      return property.purpose === "Rent";
    }

    if (activeFilter === "Commercial") {
      return property.type === "Commercial";
    }

    return true;
  });

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#C5A46D]" />
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#9A7845]">
                Discover Properties
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#252C28] sm:text-4xl">
              Featured <span className="text-[#123D32]">Apartments</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#73786F] sm:text-base">
              Explore handpicked apartments, premium residences and commercial
              spaces in your favourite locations.
            </p>
          </div>

          <Link
            href="/apartments"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#D8D2C5] px-5 py-3 text-sm font-semibold text-[#123D32] transition hover:border-[#123D32] hover:bg-[#E5EEE9]"
          >
            View All Properties
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Filters */}
        <div className="mt-9 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-[#123D32] text-white shadow-lg shadow-[#123D32]/15"
                  : "border border-[#E9E2D5] bg-[#FBF8F1] text-[#555E56] hover:border-[#C5A46D] hover:text-[#123D32]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Property Cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProperties.map((property, index) => (
            <motion.article
              key={property.id}
              layout
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-[0_5px_25px_rgba(37,44,40,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(37,44,40,0.12)]"
            >
              {/* Property Image */}
              <div className="relative h-[225px] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5" />

                {/* Badges */}
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#123D32] px-3 py-1.5 text-[11px] font-bold text-white shadow-lg">
                    {property.purpose === "Sale" ? "FOR SALE" : "FOR RENT"}
                  </span>

                  {property.featured && (
                    <span className="rounded-full bg-[#C5A46D] px-3 py-1.5 text-[11px] font-bold text-[#252C28]">
                      FEATURED
                    </span>
                  )}
                </div>

                {/* Favourite */}
                <button
                  onClick={() => toggleFavorite(property.id)}
                  aria-label="Toggle favourite"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#123D32] shadow-md transition hover:scale-110"
                >
                  <Heart
                    size={19}
                    className={
                      favorites.includes(property.id)
                        ? "fill-[#B66B5B] text-[#B66B5B]"
                        : ""
                    }
                  />
                </button>

                {/* Property Type */}
                <span className="absolute bottom-4 left-4 rounded-lg border border-white/30 bg-black/30 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  {property.type}
                </span>
              </div>

              {/* Property Details */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#252C28] transition-colors group-hover:text-[#123D32]">
                      {property.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-1.5 text-sm text-[#73786F]">
                      <MapPin size={15} className="shrink-0 text-[#C5A46D]" />
                      <span>{property.location}</span>
                    </div>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-center justify-between border-t border-[#E9E2D5] pt-4">
                  <div>
                    <p className="text-xs text-[#92958C]">Starting Price</p>
                    <p className="mt-1 text-xl font-extrabold text-[#123D32]">
                      {property.price}
                    </p>
                  </div>

                  <Link
                    href={`/apartments/${property.id}`}
                    aria-label={`View ${property.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#123D32] transition hover:bg-[#123D32] hover:text-white"
                  >
                    <ArrowUpRight size={19} />
                  </Link>
                </div>

                {/* Specifications */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[#E9E2D5] pt-4 text-xs font-medium text-[#73786F]">
                  {property.beds !== null && (
                    <div className="flex items-center gap-1.5">
                      <BedDouble size={16} className="text-[#9A7845]" />
                      {property.beds} BHK
                    </div>
                  )}

                  <div className="flex items-center gap-1.5">
                    <Bath size={16} className="text-[#9A7845]" />
                    {property.baths} Bath
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Maximize size={16} className="text-[#9A7845]" />
                    {property.area} sqft
                  </div>

                  <div
                    className={`flex items-center gap-1.5 ${
                      property.parking ? "text-[#123D32]" : "text-[#A09D95]"
                    }`}
                  >
                    <CarFront size={16} className="text-[#9A7845]" />
                    {property.parking ? "Parking" : "No Parking"}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <div className="mt-8 rounded-2xl border border-[#E9E2D5] bg-[#FBF8F1] py-16 text-center">
            <Building2 size={35} className="mx-auto text-[#C5A46D]" />
            <h3 className="mt-4 text-lg font-bold text-[#252C28]">
              No properties found
            </h3>
            <p className="mt-2 text-sm text-[#73786F]">
              Try selecting another property category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
