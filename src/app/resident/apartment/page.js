"use client";

import { useState } from "react";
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
  Settings,
  Home,
  Car,
  Users,
  BedDouble,
  Bath,
  Ruler,
  CalendarDays,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  DoorOpen,
  Trees,
  Dumbbell,
  Waves,
  ParkingCircle,
  Camera,
  ChevronRight,
  FileText,
  UserPlus,
  Clock,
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

const apartment = {
  name: "Green Valley Residency",
  address: "Nellore, Andhra Pradesh",
  fullAddress:
    "Green Valley Residency, Magunta Layout, Nellore, Andhra Pradesh",
  status: "Active Resident",
  block: "A",
  floor: "Second Floor",
  flat: "A-2-005",
  flatType: "3 BHK Apartment",
  area: "1,450 sq.ft",
  bedrooms: 3,
  bathrooms: 2,
  balcony: 2,
  parking: "Covered Parking",
  parkingSlot: "P-A-025",
  moveInDate: "15 March 2024",
  ownershipType: "Owner Occupied",
};

const residents = [
  {
    id: 1,
    name: "Rahul Kumar",
    relation: "Self",
    phone: "+91 98765 43210",
    age: 36,
    role: "Primary Owner",
    initials: "RK",
  },
  {
    id: 2,
    name: "Priya Kumar",
    relation: "Spouse",
    phone: "+91 98765 43211",
    age: 32,
    role: "Family Member",
    initials: "PK",
  },
  {
    id: 3,
    name: "Aarav Kumar",
    relation: "Son",
    phone: "Not provided",
    age: 5,
    role: "Family Member",
    initials: "AK",
  },
];

const amenities = [
  { name: "Swimming Pool", icon: Waves, status: "Available" },
  { name: "Gymnasium", icon: Dumbbell, status: "Available" },
  { name: "Children's Play Area", icon: Trees, status: "Available" },
  { name: "Covered Parking", icon: ParkingCircle, status: "Available" },
  { name: "24/7 Security", icon: ShieldCheck, status: "Available" },
  { name: "Community Hall", icon: Users, status: "Available" },
];

function InfoCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
        <Icon size={21} />
      </div>
      <p className="mt-4 text-sm text-[#73786F]">{label}</p>
      <h3 className="mt-1 text-lg font-bold text-[#123D32]">{value}</h3>
      {description && (
        <p className="mt-1 text-xs text-[#A39B8D]">{description}</p>
      )}
    </div>
  );
}

function SectionHeading({ title, description, action }) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-lg font-bold text-[#123D32] sm:text-xl">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-[#73786F]">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export default function ResidentApartmentPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");
  const [showContact, setShowContact] = useState(false);

  const tabs = ["Overview", "Family Members", "Parking", "Amenities"];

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
            <h3 className="mt-3 font-bold">{apartment.name}</h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-white/60">
              <MapPin size={14} />
              {apartment.address}
            </p>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-5 py-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
              Resident Menu
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = item.label === "My Apartment";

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
                  My Apartment
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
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
                  Your Community
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#123D32] sm:text-3xl">
                  Apartment Information
                </h2>
                <p className="mt-2 text-sm text-[#73786F]">
                  View your flat, ownership, family and community details.
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#E5EEE9] px-4 py-2 text-sm font-semibold text-[#245C48]">
                <CheckCircle2 size={17} />
                {apartment.status}
              </span>
            </section>

            {/* APARTMENT HERO */}
            <section className="overflow-hidden rounded-3xl border border-[#E9E2D5] bg-white shadow-sm">
              <div className="grid lg:grid-cols-[1.15fr_1fr]">
                <div className="relative flex min-h-[280px] flex-col justify-end overflow-hidden bg-[#245C48] p-7 text-white sm:p-10">
                  <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/5" />
                  <div className="absolute -right-4 top-16 h-36 w-36 rounded-full border-[20px] border-white/5" />

                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white">
                      <Building2 size={15} />
                      Registered Apartment
                    </span>

                    <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
                      {apartment.name}
                    </h2>

                    <p className="mt-3 flex items-center gap-2 text-sm text-white/75">
                      <MapPin size={17} />
                      {apartment.fullAddress}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <div className="rounded-xl border border-white/15 bg-white/10 px-5 py-3">
                        <p className="text-xs text-white/60">Block</p>
                        <p className="mt-1 text-xl font-bold">
                          {apartment.block}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/15 bg-white/10 px-5 py-3">
                        <p className="text-xs text-white/60">Floor</p>
                        <p className="mt-1 text-xl font-bold">02</p>
                      </div>
                      <div className="rounded-xl border border-white/15 bg-white/10 px-5 py-3">
                        <p className="text-xs text-white/60">Flat Number</p>
                        <p className="mt-1 text-xl font-bold">
                          {apartment.flat}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#73786F]">Your Residence</p>
                      <h3 className="mt-2 text-2xl font-bold text-[#123D32]">
                        {apartment.flatType}
                      </h3>
                    </div>
                    <div className="rounded-2xl bg-[#E5EEE9] p-4 text-[#245C48]">
                      <Home size={30} />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-[#73786F]">
                    Your registered residence details and apartment allocation
                    are shown here for your reference.
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-5">
                    <div>
                      <p className="text-xs text-[#A39B8D]">Ownership Type</p>
                      <p className="mt-1 font-semibold text-[#252C28]">
                        {apartment.ownershipType}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A39B8D]">Move-in Date</p>
                      <p className="mt-1 font-semibold text-[#252C28]">
                        {apartment.moveInDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A39B8D]">Apartment Area</p>
                      <p className="mt-1 font-semibold text-[#252C28]">
                        {apartment.area}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A39B8D]">Flat Number</p>
                      <p className="mt-1 font-semibold text-[#252C28]">
                        {apartment.flat}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowContact(!showContact)}
                    className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                  >
                    <Phone size={17} />
                    Contact Management
                    <ChevronRight size={16} />
                  </button>

                  {showContact && (
                    <div className="mt-4 rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] p-4">
                      <p className="font-semibold text-[#123D32]">
                        Apartment Management Office
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-sm text-[#73786F]">
                        <Phone size={15} /> +91 89192 73834
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-sm text-[#73786F]">
                        <Mail size={15} /> support@apartmenthub.com
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* QUICK DETAILS */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <InfoCard
                icon={Ruler}
                label="Total Area"
                value="1,450 sq.ft"
                description="Registered flat area"
              />
              <InfoCard
                icon={BedDouble}
                label="Bedrooms"
                value="3 Bedrooms"
                description="Three bedroom apartment"
              />
              <InfoCard
                icon={Bath}
                label="Bathrooms"
                value="2 Bathrooms"
                description="Attached and common"
              />
              <InfoCard
                icon={Car}
                label="Parking"
                value="1 Covered Slot"
                description="Parking ID: P-A-025"
              />
            </section>

            {/* TABS */}
            <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
              <div className="flex gap-2 overflow-x-auto border-b border-[#E9E2D5] px-4 pt-4 sm:px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition ${
                      activeTab === tab
                        ? "border-[#245C48] text-[#123D32]"
                        : "border-transparent text-[#73786F] hover:text-[#245C48]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-5 sm:p-7">
                {/* OVERVIEW TAB */}
                {activeTab === "Overview" && (
                  <div>
                    <SectionHeading
                      title="Flat Information"
                      description="Your registered apartment configuration."
                    />

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        ["Apartment Name", apartment.name],
                        ["Block", `Block ${apartment.block}`],
                        ["Floor", apartment.floor],
                        ["Flat Number", apartment.flat],
                        ["Flat Type", apartment.flatType],
                        ["Built-up Area", apartment.area],
                        ["Bedrooms", "3"],
                        ["Bathrooms", "2"],
                        ["Balconies", "2"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] p-4"
                        >
                          <p className="text-xs text-[#A39B8D]">{label}</p>
                          <p className="mt-2 text-sm font-bold text-[#123D32]">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 rounded-2xl border border-[#D9E5DE] bg-[#E5EEE9] p-5">
                      <div className="flex items-start gap-3">
                        <ShieldCheck
                          className="mt-0.5 text-[#245C48]"
                          size={22}
                        />
                        <div>
                          <h3 className="font-bold text-[#123D32]">
                            Apartment Registration Verified
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-[#596159]">
                            Your apartment and flat allocation are registered in
                            the community management system. Contact the
                            apartment office if any information needs
                            correction.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* FAMILY TAB */}
                {activeTab === "Family Members" && (
                  <div>
                    <SectionHeading
                      title="Family Members"
                      description="Residents associated with your flat."
                      action={
                        <button
                          onClick={() =>
                            alert(
                              "Family member management will be connected to the backend.",
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-4 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                        >
                          <UserPlus size={16} />
                          Request Update
                        </button>
                      }
                    />

                    <div className="space-y-3">
                      {residents.map((person) => (
                        <div
                          key={person.id}
                          className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9E2D5] p-4 sm:flex-row sm:items-center"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                              {person.initials}
                            </div>
                            <div>
                              <h3 className="font-bold text-[#123D32]">
                                {person.name}
                              </h3>
                              <p className="mt-1 text-xs text-[#73786F]">
                                {person.relation} · {person.age} years
                              </p>
                            </div>
                          </div>

                          <div className="sm:text-right">
                            <span className="rounded-full bg-[#E5EEE9] px-3 py-1 text-xs font-semibold text-[#245C48]">
                              {person.role}
                            </span>
                            <p className="mt-2 text-sm text-[#73786F]">
                              {person.phone}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="mt-5 text-xs leading-5 text-[#A39B8D]">
                      Family member details are sample data. Residents can
                      request corrections through apartment management.
                    </p>
                  </div>
                )}

                {/* PARKING TAB */}
                {activeTab === "Parking" && (
                  <div>
                    <SectionHeading
                      title="Parking Allocation"
                      description="Your assigned vehicle parking information."
                    />

                    <div className="grid gap-5 lg:grid-cols-2">
                      <div className="rounded-2xl bg-[#123D32] p-6 text-white">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-white/60">
                              Assigned Parking Slot
                            </p>
                            <h3 className="mt-3 text-3xl font-bold">
                              {apartment.parkingSlot}
                            </h3>
                          </div>
                          <div className="rounded-xl bg-white/10 p-4">
                            <Car size={30} />
                          </div>
                        </div>

                        <div className="mt-7 border-t border-white/15 pt-5">
                          <p className="text-xs text-white/60">Parking Type</p>
                          <p className="mt-1 font-semibold">
                            {apartment.parking}
                          </p>
                          <p className="mt-4 text-xs text-white/60">Location</p>
                          <p className="mt-1 font-semibold">
                            Basement Level 1 · Block A
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#E9E2D5] bg-[#FBF8F1] p-6">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                            <CheckCircle2 size={24} />
                          </div>
                          <div>
                            <h3 className="font-bold text-[#123D32]">
                              Parking Allocation Active
                            </h3>
                            <p className="mt-1 text-xs text-[#73786F]">
                              One parking slot assigned
                            </p>
                          </div>
                        </div>

                        <p className="mt-6 text-sm leading-7 text-[#73786F]">
                          This parking slot is allocated to your flat. Please
                          park only in the assigned area and follow community
                          parking rules.
                        </p>

                        <button
                          onClick={() =>
                            alert(
                              "Parking change request will be connected to the backend.",
                            )
                          }
                          className="mt-5 rounded-xl border border-[#245C48] px-4 py-3 text-sm font-semibold text-[#245C48] hover:bg-[#E5EEE9]"
                        >
                          Request Parking Change
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* AMENITIES TAB */}
                {activeTab === "Amenities" && (
                  <div>
                    <SectionHeading
                      title="Community Amenities"
                      description="Facilities available in your apartment community."
                    />

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {amenities.map((item) => {
                        const Icon = item.icon;

                        return (
                          <div
                            key={item.name}
                            className="rounded-2xl border border-[#E9E2D5] p-5 transition hover:border-[#C5A46D]"
                          >
                            <div className="flex items-center justify-between">
                              <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                                <Icon size={23} />
                              </div>
                              <CheckCircle2
                                size={19}
                                className="text-[#245C48]"
                              />
                            </div>
                            <h3 className="mt-4 font-bold text-[#123D32]">
                              {item.name}
                            </h3>
                            <p className="mt-2 text-xs font-medium text-[#245C48]">
                              {item.status}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* SUPPORT CARD */}
            <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E9E2D5] bg-white p-6 sm:flex-row sm:items-center sm:p-7">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#F5EEDC] p-3 text-[#94753C]">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#123D32]">
                    Need to update apartment information?
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#73786F]">
                    Contact your apartment management team for changes to flat,
                    family or parking details.
                  </p>
                </div>
              </div>

              <a
                href="/resident/complaints"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
              >
                Contact Management
                <ChevronRight size={17} />
              </a>
            </section>

            <p className="pb-3 text-center text-xs text-[#A39B8D]">
              © 2026 ApartmentHub · Resident Portal
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
