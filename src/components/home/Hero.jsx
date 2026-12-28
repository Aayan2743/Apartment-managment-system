"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Search,
  House,
  KeyRound,
  Building2,
  CarFront,
  ChevronDown,
} from "lucide-react";

const tabs = [
  { name: "All", icon: Sparkles },
  { name: "Buy", icon: House },
  { name: "Rent", icon: KeyRound },
  { name: "Commercial", icon: Building2 },
  { name: "With Parking", icon: CarFront },
];

const cities = ["Nellore", "Chennai", "Hyderabad", "Vijayawada", "Bengaluru"];

export default function Hero() {
  const [activeTab, setActiveTab] = useState("All");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("All Properties");

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (location) params.set("location", location);

    if (activeTab !== "All") {
      params.set("purpose", activeTab.toLowerCase());
    }

    if (propertyType !== "All Properties") {
      params.set("type", propertyType);
    }

    if (activeTab === "With Parking") {
      params.set("parking", "true");
    }

    window.location.href = `/apartments?${params.toString()}`;
  };

  return (
    <section className="relative overflow-hidden bg-[#FBF8F1]">
      {/* Apartment Background */}
      <div
        className="absolute inset-0 bg-cover bg-center lg:bg-[position:center_48%]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90')",
        }}
      />

      {/* Warm Ivory Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FBF8F1] via-[#FBF8F1]/95 to-[#FBF8F1]/10" />

      {/* Subtle Gold Glow */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#C5A46D]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 lg:min-h-[490px] lg:px-10 lg:pb-14 lg:pt-10">
        <div className="max-w-[740px]">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D8C6A5] bg-[#F2EADB]/90 px-4 py-2 text-sm font-semibold text-[#123D32]"
          >
            <Sparkles size={16} className="text-[#B18B4D]" />
            Smart Apartment Living Platform
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#252C28] sm:text-5xl lg:text-[58px]"
          >
            Find. Manage.
            <span className="text-[#123D32]"> Live Better.</span>
          </motion.h1>

          {/* Description */}
          <p className="mt-4 max-w-[620px] text-base leading-7 text-[#626A62] sm:text-lg">
            Discover apartments for Sale, Rent or Commercial spaces, manage your
            community, and access trusted local services — all in one place.
          </p>

          {/* Quick Links */}
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              {
                icon: House,
                title: "Buy & Sell",
                subtitle: "Apartments",
              },
              {
                icon: KeyRound,
                title: "Rent",
                subtitle: "Apartments",
              },
              {
                icon: Building2,
                title: "Manage",
                subtitle: "Your Apartment",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4 }}
                  className="flex min-w-[150px] items-center gap-3 rounded-2xl border border-white/80 bg-[#FFFDF9]/85 px-4 py-3 shadow-sm backdrop-blur-md transition-shadow hover:shadow-md"
                >
                  <Icon size={27} className="text-[#123D32]" />

                  <div>
                    <p className="text-sm font-bold text-[#252C28]">
                      {item.title}
                    </p>
                    <p className="text-sm text-[#73786F]">{item.subtitle}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Search Panel */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-6 rounded-[22px] border border-[#E9E2D5] bg-[#FFFDF9]/95 p-4 shadow-[0_15px_50px_rgba(37,44,40,0.12)] backdrop-blur-xl sm:p-5"
          >
            {/* Search Tabs */}
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.name;

                return (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                      active
                        ? "bg-[#123D32] text-white shadow-lg shadow-[#123D32]/20"
                        : "text-[#555E56] hover:bg-[#E5EEE9] hover:text-[#123D32]"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Inputs */}
            <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_auto]">
              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-[#DED9CE] bg-white px-4 py-3 transition focus-within:border-[#C5A46D] focus-within:ring-2 focus-within:ring-[#C5A46D]/20">
                <MapPin size={20} className="shrink-0 text-[#123D32]" />

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter city, area or PIN code"
                  className="w-full bg-transparent text-sm text-[#252C28] outline-none placeholder:text-[#9A9B92]"
                />
              </div>

              {/* Property Type */}
              <div className="relative">
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#DED9CE] bg-white px-4 py-3.5 pr-10 text-sm text-[#555E56] outline-none transition focus:border-[#C5A46D]"
                >
                  <option>All Properties</option>
                  <option>Residential Apartment</option>
                  <option>Commercial Property</option>
                  <option>Independent House</option>
                </select>

                <ChevronDown
                  size={17}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#73786F]"
                />
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123D32] to-[#245C48] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#123D32]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Search size={19} />
                Search
              </button>
            </div>

            {/* Popular Locations */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-semibold text-[#252C28]">
                Popular:
              </span>

              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setLocation(city)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    location === city
                      ? "bg-[#E5EEE9] text-[#123D32]"
                      : "bg-[#F2EFE8] text-[#555E56] hover:bg-[#E5EEE9] hover:text-[#123D32]"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gold Accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#123D32] via-[#C5A46D] to-[#123D32]" />
    </section>
  );
}
