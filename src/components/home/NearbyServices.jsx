"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  Zap,
  Shirt,
  Sparkles,
  Paintbrush,
  Bug,
  MapPin,
  Star,
  ArrowUpRight,
  Clock,
  BadgeCheck,
} from "lucide-react";
import Link from "next/link";

const categories = [
  "All Services",
  "Plumbing",
  "Electrical",
  "Laundry",
  "Cleaning",
  "Painting",
];

const services = [
  {
    id: 1,
    name: "Ravi Plumbing Services",
    category: "Plumbing",
    icon: Wrench,
    description: "Professional plumbing and bathroom repair services.",
    location: "Nellore",
    distance: "1.2 km",
    rating: "4.9",
    reviews: 128,
    price: "₹199",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=700&q=85",
    verified: true,
    available: "Available today",
  },
  {
    id: 2,
    name: "Sri Sai Electrical Works",
    category: "Electrical",
    icon: Zap,
    description: "Electrical installation, wiring and repair services.",
    location: "Nellore",
    distance: "2.4 km",
    rating: "4.8",
    reviews: 96,
    price: "₹249",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=700&q=85",
    verified: true,
    available: "Available today",
  },
  {
    id: 3,
    name: "FreshWash Laundry",
    category: "Laundry",
    icon: Shirt,
    description: "Doorstep laundry, ironing and dry-cleaning services.",
    location: "Nellore",
    distance: "0.8 km",
    rating: "4.7",
    reviews: 84,
    price: "₹49",
    image:
      "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=700&q=85",
    verified: true,
    available: "Open now",
  },
  {
    id: 4,
    name: "Clean Home Experts",
    category: "Cleaning",
    icon: Sparkles,
    description: "Deep cleaning for kitchens, bathrooms and homes.",
    location: "Nellore",
    distance: "3.1 km",
    rating: "4.9",
    reviews: 152,
    price: "₹499",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&q=85",
    verified: true,
    available: "Available tomorrow",
  },
  {
    id: 5,
    name: "Royal Painting Solutions",
    category: "Painting",
    icon: Paintbrush,
    description: "Interior and exterior painting with quality finishes.",
    location: "Nellore",
    distance: "4.2 km",
    rating: "4.6",
    reviews: 67,
    price: "₹999",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700&q=85",
    verified: false,
    available: "Available today",
  },
  {
    id: 6,
    name: "SafeGuard Pest Control",
    category: "Cleaning",
    icon: Bug,
    description: "Reliable pest control and preventive treatment.",
    location: "Nellore",
    distance: "2.8 km",
    rating: "4.8",
    reviews: 103,
    price: "₹399",
    image:
      "https://images.unsplash.com/photo-1635321593217-40050ad13c74?w=700&q=85",
    verified: true,
    available: "Available today",
  },
];

export default function NearbyServices() {
  const [activeCategory, setActiveCategory] = useState("All Services");

  const filteredServices =
    activeCategory === "All Services"
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <section className="bg-[#FBF8F1] py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#245C48]">
              <MapPin size={14} />
              Local Services
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#252C28] sm:text-4xl lg:text-5xl">
              Everything You Need,
              <span className="block text-[#245C48]">
                Just Around the Corner.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[#73786F]">
              Find trusted local professionals for your everyday needs. Discover
              services close to your apartment.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#123D32] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#245C48]"
          >
            Explore All Services
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>

        {/* Location bar */}
        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-[#E9E2D5] bg-white p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EEE9]">
            <MapPin size={21} className="text-[#245C48]" />
          </div>

          <div>
            <p className="text-xs text-[#73786F]">Showing services near</p>
            <p className="font-bold text-[#252C28]">
              Green Valley Residency, Nellore
            </p>
          </div>

          <div className="ml-auto rounded-full bg-[#E5EEE9] px-4 py-2 text-xs font-bold text-[#245C48]">
            Within 5 km
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-9 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                activeCategory === category
                  ? "bg-[#123D32] text-white shadow-lg"
                  : "border border-[#E9E2D5] bg-white text-[#73786F] hover:border-[#C5A46D] hover:text-[#245C48]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Service cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-3xl border border-[#E9E2D5] bg-white shadow-[0_8px_30px_rgba(37,44,40,0.05)] transition-all hover:shadow-[0_18px_45px_rgba(37,44,40,0.11)]"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#123D32]/65 via-transparent to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#245C48]">
                      {service.category}
                    </span>

                    <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                      <MapPin size={15} />
                      <span className="text-sm font-semibold">
                        {service.distance} away
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-[#123D32]">
                      From {service.price}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#252C28]">
                          {service.name}
                        </h3>

                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#73786F]">
                          <MapPin size={13} />
                          {service.location}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1 rounded-lg bg-[#F8F2E6] px-2.5 py-1.5">
                        <Star
                          size={14}
                          className="fill-[#C5A46D] text-[#C5A46D]"
                        />
                        <span className="text-sm font-bold text-[#252C28]">
                          {service.rating}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 min-h-12 text-sm leading-6 text-[#73786F]">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E9E2D5] pt-4">
                      <div className="flex items-center gap-2">
                        {service.verified && (
                          <BadgeCheck size={16} className="text-[#245C48]" />
                        )}
                        <span className="text-xs font-semibold text-[#73786F]">
                          {service.verified
                            ? "Verified provider"
                            : "Local provider"}
                        </span>
                      </div>

                      <span className="text-xs text-[#73786F]">
                        {service.reviews} reviews
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-[#245C48]">
                        <Clock size={14} />
                        {service.available}
                      </span>

                      <Link
                        href={`/services/${service.id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#245C48]"
                      >
                        View Service
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom provider CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#C5A46D]/30 bg-[#F4F0E7] p-7 sm:flex-row sm:p-10">
          <div>
            <h3 className="text-xl font-bold text-[#252C28] sm:text-2xl">
              Are You a Local Service Provider?
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#73786F]">
              List your business and connect with apartment residents. Provider
              subscription starts at ₹99/month.
            </p>
          </div>

          <Link
            href="/service-provider/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C5A46D] px-6 py-3.5 text-sm font-bold text-[#252C28] transition hover:bg-[#D8BD8B]"
          >
            Register Your Business
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
