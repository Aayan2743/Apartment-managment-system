"use client";

import { useRef, useState } from "react";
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
  Camera,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Save,
  Pencil,
  User,
  Heart,
  Home,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  ChevronRight,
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

const initialProfile = {
  firstName: "Rahul",
  lastName: "Kumar",
  email: "rahul.kumar@example.com",
  phone: "9876543210",
  alternatePhone: "9876543211",
  dateOfBirth: "1990-05-15",
  gender: "Male",
  occupation: "Software Engineer",
  address: "Green Valley Residency, Magunta Layout",
  city: "Nellore",
  state: "Andhra Pradesh",
  pincode: "524003",
  emergencyName: "Priya Kumar",
  emergencyRelation: "Spouse",
  emergencyPhone: "9876543211",
};

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#4E584F]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm text-[#252C28] outline-none transition placeholder:text-[#B2AB9F] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10 disabled:bg-[#F4F1E9] disabled:text-[#73786F]"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#4E584F]">
        {label}
      </label>
      <select
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm text-[#252C28] outline-none focus:border-[#245C48]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function SectionCard({ icon: Icon, title, description, children, action }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-3 border-b border-[#F0ECE4] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
            <Icon size={21} />
          </div>
          <div>
            <h2 className="font-bold text-[#123D32]">{title}</h2>
            <p className="mt-1 text-xs text-[#73786F]">{description}</p>
          </div>
        </div>
        {action}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

export default function ResidentProfilePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [profileImage, setProfileImage] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [message, setMessage] = useState("");
  const fileInputRef = useRef(null);

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setProfileImage(reader.result);
    reader.readAsDataURL(file);
    setMessage("");
  };

  const saveProfile = () => {
    if (!profile.firstName.trim() || !profile.lastName.trim()) {
      setMessage("First name and last name are required.");
      return;
    }

    if (!/^\d{10}$/.test(profile.phone)) {
      setMessage("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(profile.email)) {
      setMessage("Enter a valid email address.");
      return;
    }

    setEditing(false);
    setMessage("Profile updated in this demo successfully.");
  };

  const changePassword = () => {
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      setMessage("Please complete all password fields.");
      return;
    }

    if (passwords.new.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.new !== passwords.confirm) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    setPasswords({ current: "", new: "", confirm: "" });
    setShowPasswordForm(false);
    setMessage("Password change is a frontend demo only.");
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          aria-label="Close sidebar"
        />
      )}

      <div className="flex min-h-screen">
        {/* SIDEBAR - SAME RESIDENT PORTAL DESIGN */}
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
            <h3 className="mt-3 font-bold">Green Valley Residency</h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-white/60">
              <MapPin size={14} />
              Nellore, Andhra Pradesh
            </p>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-5 py-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
              Resident Menu
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = item.label === "My Profile";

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
                  My Profile
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Bell size={21} className="text-[#245C48]" />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#C5A46D]" />
              </div>
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#E5EEE9] font-bold text-[#245C48]">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  "RK"
                )}
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1450px] space-y-7 p-4 sm:p-7 lg:p-10">
            {/* PAGE INTRO */}
            <section>
              <p className="text-sm font-medium text-[#94753C]">
                Account Settings
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#123D32] sm:text-3xl">
                Personal Information
              </h2>
              <p className="mt-2 text-sm text-[#73786F]">
                Manage your resident account and personal contact details.
              </p>
            </section>

            {message && (
              <div className="flex items-start justify-between gap-3 rounded-xl border border-[#D9E5DE] bg-[#E5EEE9] p-4 text-sm text-[#245C48]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} />
                  {message}
                </div>
                <button onClick={() => setMessage("")}>
                  <X size={17} />
                </button>
              </div>
            )}

            {/* PROFILE HERO */}
            <section className="overflow-hidden rounded-3xl border border-[#E9E2D5] bg-white shadow-sm">
              <div className="h-32 bg-[#123D32] sm:h-40">
                <div className="h-full bg-[radial-gradient(circle_at_80%_30%,rgba(197,164,109,0.25),transparent_35%)]" />
              </div>

              <div className="px-5 pb-6 sm:px-8">
                <div className="-mt-14 flex flex-col justify-between gap-5 sm:-mt-16 sm:flex-row sm:items-end">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                    <div className="relative h-28 w-28 shrink-0 rounded-2xl border-4 border-white bg-[#E5EEE9] shadow-md sm:h-32 sm:w-32">
                      {profileImage ? (
                        <img
                          src={profileImage}
                          alt="Resident profile"
                          className="h-full w-full rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-[#245C48]">
                          RK
                        </div>
                      )}
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute -bottom-2 -right-2 rounded-full border-2 border-white bg-[#C5A46D] p-2 text-[#123D32] shadow"
                        aria-label="Upload profile picture"
                      >
                        <Camera size={17} />
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoChange}
                      />
                    </div>

                    <div className="pb-1">
                      <h2 className="text-2xl font-bold text-[#123D32]">
                        {profile.firstName} {profile.lastName}
                      </h2>
                      <p className="mt-1 text-sm text-[#73786F]">
                        Resident · Green Valley Residency
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#E5EEE9] px-3 py-1 text-xs font-semibold text-[#245C48]">
                          Flat Owner
                        </span>
                        <span className="rounded-full bg-[#F5EEDC] px-3 py-1 text-xs font-semibold text-[#94753C]">
                          A-2-005
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setEditing(!editing);
                      setMessage("");
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                  >
                    <Pencil size={16} />
                    {editing ? "Cancel Editing" : "Edit Profile"}
                  </button>
                </div>

                <p className="mt-5 text-xs text-[#A39B8D]">
                  Upload a JPG, PNG or WEBP image. Maximum size: 5 MB.
                </p>
              </div>
            </section>

            {/* ACCOUNT OVERVIEW */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                  <Mail size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#A39B8D]">Email Address</p>
                  <p className="mt-1 truncate text-sm font-bold text-[#123D32]">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5">
                <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-xs text-[#A39B8D]">Mobile Number</p>
                  <p className="mt-1 text-sm font-bold text-[#123D32]">
                    +91 {profile.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:col-span-2 xl:col-span-1">
                <div className="rounded-xl bg-[#F5EEDC] p-3 text-[#94753C]">
                  <Home size={22} />
                </div>
                <div>
                  <p className="text-xs text-[#A39B8D]">Flat Number</p>
                  <p className="mt-1 text-sm font-bold text-[#123D32]">
                    A-2-005 · Block A
                  </p>
                </div>
              </div>
            </section>

            {/* PERSONAL DETAILS */}
            <SectionCard
              icon={User}
              title="Personal Details"
              description="Your basic personal information."
              action={
                editing && (
                  <span className="rounded-full bg-[#F5EEDC] px-3 py-1 text-xs font-semibold text-[#94753C]">
                    Editing
                  </span>
                )
              }
            >
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <InputField
                  label="First Name"
                  value={profile.firstName}
                  disabled={!editing}
                  onChange={(e) => updateProfile("firstName", e.target.value)}
                />
                <InputField
                  label="Last Name"
                  value={profile.lastName}
                  disabled={!editing}
                  onChange={(e) => updateProfile("lastName", e.target.value)}
                />
                <InputField
                  label="Email Address"
                  type="email"
                  value={profile.email}
                  disabled={!editing}
                  onChange={(e) => updateProfile("email", e.target.value)}
                />
                <InputField
                  label="Mobile Number"
                  value={profile.phone}
                  disabled={!editing}
                  onChange={(e) => updateProfile("phone", e.target.value)}
                />
                <InputField
                  label="Alternate Mobile"
                  value={profile.alternatePhone}
                  disabled={!editing}
                  onChange={(e) =>
                    updateProfile("alternatePhone", e.target.value)
                  }
                />
                <InputField
                  label="Date of Birth"
                  type="date"
                  value={profile.dateOfBirth}
                  disabled={!editing}
                  onChange={(e) => updateProfile("dateOfBirth", e.target.value)}
                />
                <SelectField
                  label="Gender"
                  value={profile.gender}
                  onChange={(e) => updateProfile("gender", e.target.value)}
                  options={["Male", "Female", "Other"]}
                />
                <InputField
                  label="Occupation"
                  value={profile.occupation}
                  disabled={!editing}
                  onChange={(e) => updateProfile("occupation", e.target.value)}
                />
              </div>
            </SectionCard>

            {/* ADDRESS */}
            <SectionCard
              icon={Home}
              title="Address Information"
              description="Your current residential address."
            >
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="sm:col-span-2 lg:col-span-3">
                  <InputField
                    label="Address"
                    value={profile.address}
                    disabled={!editing}
                    onChange={(e) => updateProfile("address", e.target.value)}
                  />
                </div>
                <InputField
                  label="City"
                  value={profile.city}
                  disabled={!editing}
                  onChange={(e) => updateProfile("city", e.target.value)}
                />
                <InputField
                  label="State"
                  value={profile.state}
                  disabled={!editing}
                  onChange={(e) => updateProfile("state", e.target.value)}
                />
                <InputField
                  label="PIN Code"
                  value={profile.pincode}
                  disabled={!editing}
                  onChange={(e) => updateProfile("pincode", e.target.value)}
                />
              </div>
            </SectionCard>

            {/* EMERGENCY CONTACT */}
            <SectionCard
              icon={Heart}
              title="Emergency Contact"
              description="Person to contact in case of an emergency."
            >
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <InputField
                  label="Contact Person Name"
                  value={profile.emergencyName}
                  disabled={!editing}
                  onChange={(e) =>
                    updateProfile("emergencyName", e.target.value)
                  }
                />
                <SelectField
                  label="Relationship"
                  value={profile.emergencyRelation}
                  onChange={(e) =>
                    updateProfile("emergencyRelation", e.target.value)
                  }
                  options={[
                    "Spouse",
                    "Parent",
                    "Sibling",
                    "Child",
                    "Friend",
                    "Other",
                  ]}
                />
                <InputField
                  label="Emergency Mobile Number"
                  value={profile.emergencyPhone}
                  disabled={!editing}
                  onChange={(e) =>
                    updateProfile("emergencyPhone", e.target.value)
                  }
                />
              </div>
            </SectionCard>

            {/* PASSWORD */}
            <SectionCard
              icon={ShieldCheck}
              title="Security & Password"
              description="Keep your resident account secure."
              action={
                <button
                  onClick={() => setShowPasswordForm(!showPasswordForm)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#245C48] px-4 py-2.5 text-sm font-semibold text-[#245C48] hover:bg-[#E5EEE9]"
                >
                  <KeyRound size={16} />
                  Change Password
                </button>
              }
            >
              {!showPasswordForm ? (
                <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#FBF8F1] p-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                      <Lock size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#123D32]">
                        Password Protection
                      </p>
                      <p className="mt-1 text-xs text-[#73786F]">
                        Your password is protected.
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#245C48]">
                    <ShieldCheck size={16} />
                    Account Secured
                  </span>
                </div>
              ) : (
                <div className="space-y-5">
                  {[
                    ["current", "Current Password"],
                    ["new", "New Password"],
                    ["confirm", "Confirm New Password"],
                  ].map(([field, label]) => (
                    <div key={field}>
                      <label className="mb-2 block text-sm font-semibold text-[#4E584F]">
                        {label}
                      </label>
                      <div className="relative">
                        <input
                          type={showPasswords ? "text" : "password"}
                          value={passwords[field]}
                          onChange={(e) =>
                            setPasswords((previous) => ({
                              ...previous,
                              [field]: e.target.value,
                            }))
                          }
                          placeholder={`Enter ${label.toLowerCase()}`}
                          className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 pr-12 text-sm outline-none focus:border-[#245C48]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasswords(!showPasswords)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#73786F]"
                          aria-label="Toggle password visibility"
                        >
                          {showPasswords ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={changePassword}
                      className="rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                    >
                      Update Password
                    </button>
                    <button
                      onClick={() => setShowPasswordForm(false)}
                      className="rounded-xl border border-[#E9E2D5] px-5 py-3 text-sm font-semibold text-[#73786F]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </SectionCard>

            {/* SAVE BUTTON */}
            {editing && (
              <div className="sticky bottom-4 z-10 flex flex-col justify-between gap-3 rounded-2xl border border-[#E9E2D5] bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center">
                <p className="text-sm text-[#73786F]">
                  Review your changes before saving.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setProfile(initialProfile);
                      setEditing(false);
                      setMessage("");
                    }}
                    className="flex-1 rounded-xl border border-[#E9E2D5] px-5 py-3 text-sm font-semibold text-[#73786F] sm:flex-none"
                  >
                    Discard
                  </button>
                  <button
                    onClick={saveProfile}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#245C48] sm:flex-none"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            <p className="pb-3 text-center text-xs text-[#A39B8D]">
              © 2026 ApartmentHub · Resident Portal
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
