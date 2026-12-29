"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  Users,
  Store,
  CreditCard,
  Receipt,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  UserRound,
  Globe,
  IndianRupee,
  Mail,
  ShieldCheck,
  LockKeyhole,
  Palette,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
  Building,
  Phone,
  MapPin,
  KeyRound,
  Smartphone,
  Monitor,
  AlertCircle,
  Upload,
  RefreshCw,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/super-admin/dashboard", icon: LayoutDashboard },
  {
    label: "Apartment Registrations",
    href: "/super-admin/apartments",
    icon: Building2,
  },
  { label: "Apartments", href: "/super-admin/communities", icon: Building },
  { label: "Residents", href: "/super-admin/residents", icon: Users },
  { label: "Service Providers", href: "/super-admin/providers", icon: Store },
  {
    label: "Subscriptions",
    href: "/super-admin/subscriptions",
    icon: CreditCard,
  },
  { label: "Payments", href: "/super-admin/payments", icon: Receipt },
  { label: "Reports", href: "/super-admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/super-admin/settings", icon: Settings },
];

const sections = [
  { id: "profile", label: "Admin Profile", icon: UserRound },
  { id: "general", label: "General Settings", icon: Globe },
  { id: "pricing", label: "Subscription Pricing", icon: IndianRupee },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "branding", label: "Branding & Support", icon: Palette },
];

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#4D554E]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#A4A69F] focus:border-[#245C48] disabled:bg-[#F7F5EF] disabled:text-[#92978E]"
      />
    </div>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#F0EDE6] py-4 last:border-0">
      <div>
        <p className="text-sm font-semibold text-[#252C28]">{label}</p>
        <p className="mt-1 text-xs leading-5 text-[#73786F]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[#245C48]" : "bg-[#D7D5CD]"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function SectionCard({ title, description, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
      <div className="border-b border-[#EEEAE2] px-5 py-5 sm:px-6">
        <h3 className="font-bold text-[#252C28]">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-[#73786F]">{description}</p>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    name: "Platform Administrator",
    email: "admin@apartmenthub.com",
    phone: "8919273834",
    designation: "Super Administrator",
  });

  const [general, setGeneral] = useState({
    platformName: "ApartmentHub",
    website: "https://apartmenthub.com",
    supportEmail: "support@apartmenthub.com",
    supportPhone: "+91 89192 73834",
    timezone: "Asia/Kolkata",
    currency: "INR",
    dateFormat: "DD-MM-YYYY",
  });

  const [pricing, setPricing] = useState({
    registration: "99",
    apartment: "499",
    provider: "99",
    gracePeriod: "7",
  });

  const [notifications, setNotifications] = useState({
    newRegistration: true,
    paymentSuccess: true,
    paymentFailed: true,
    subscriptionExpiry: true,
    newProvider: true,
    complaints: false,
    weeklyReport: true,
    emailNotifications: true,
    dashboardNotifications: true,
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: "30",
  });

  const [branding, setBranding] = useState({
    primaryColor: "#123D32",
    accentColor: "#C5A46D",
    footerText: "© 2026 ApartmentHub. All rights reserved.",
    address: "Nellore, Andhra Pradesh, India",
  });

  const updateObject = (setter, key, value) => {
    setter((current) => ({ ...current, [key]: value }));
  };

  const saveSettings = () => {
    if (activeSection === "security") {
      if (!security.currentPassword || !security.newPassword) {
        setSavedMessage("Please enter your current and new password.");
        return;
      }

      if (security.newPassword !== security.confirmPassword) {
        setSavedMessage("New password and confirmation do not match.");
        return;
      }

      if (security.newPassword.length < 8) {
        setSavedMessage("Password must contain at least 8 characters.");
        return;
      }

      setSecurity((current) => ({
        ...current,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
    }

    setSavedMessage(
      "Settings updated in this frontend demo. Changes are not saved to a server.",
    );

    setTimeout(() => setSavedMessage(""), 4000);
  };

  const renderProfile = () => (
    <div className="space-y-5">
      <SectionCard
        title="Administrator Information"
        description="Manage your Super Admin account details."
      >
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#123D32] text-2xl font-bold text-[#C5A46D]">
            SA
          </div>
          <div>
            <h4 className="font-bold">{profile.name}</h4>
            <p className="mt-1 text-sm text-[#73786F]">{profile.designation}</p>
            <p className="mt-2 text-xs text-[#A17D3F]">
              Profile photo upload can be connected later.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Full Name"
            value={profile.name}
            onChange={(e) => updateObject(setProfile, "name", e.target.value)}
          />
          <Field
            label="Email Address"
            type="email"
            value={profile.email}
            onChange={(e) => updateObject(setProfile, "email", e.target.value)}
          />
          <Field
            label="Phone Number"
            value={profile.phone}
            onChange={(e) => updateObject(setProfile, "phone", e.target.value)}
          />
          <Field
            label="Designation"
            value={profile.designation}
            onChange={(e) =>
              updateObject(setProfile, "designation", e.target.value)
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Account Information"
        description="Your account access and administrator role."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#F7F5EF] p-4">
            <p className="text-xs text-[#73786F]">Account Role</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-bold">
              <ShieldCheck size={17} className="text-[#245C48]" />
              Super Administrator
            </p>
          </div>
          <div className="rounded-xl bg-[#F7F5EF] p-4">
            <p className="text-xs text-[#73786F]">Account Status</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-bold text-emerald-700">
              <CheckCircle2 size={17} />
              Active
            </p>
          </div>
        </div>
      </SectionCard>
    </div>
  );

  const renderGeneral = () => (
    <div className="space-y-5">
      <SectionCard
        title="Platform Information"
        description="Configure the main details displayed across the platform."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Platform Name"
            value={general.platformName}
            onChange={(e) =>
              updateObject(setGeneral, "platformName", e.target.value)
            }
          />
          <Field
            label="Website URL"
            value={general.website}
            onChange={(e) =>
              updateObject(setGeneral, "website", e.target.value)
            }
          />
          <Field
            label="Support Email"
            type="email"
            value={general.supportEmail}
            onChange={(e) =>
              updateObject(setGeneral, "supportEmail", e.target.value)
            }
          />
          <Field
            label="Support Phone"
            value={general.supportPhone}
            onChange={(e) =>
              updateObject(setGeneral, "supportPhone", e.target.value)
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Regional Preferences"
        description="Set default regional formats for platform records."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-semibold">Timezone</label>
            <select
              value={general.timezone}
              onChange={(e) =>
                updateObject(setGeneral, "timezone", e.target.value)
              }
              className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
            >
              <option value="Asia/Kolkata">India Standard Time</option>
              <option value="Asia/Dubai">Dubai</option>
              <option value="UTC">UTC</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">Currency</label>
            <select
              value={general.currency}
              onChange={(e) =>
                updateObject(setGeneral, "currency", e.target.value)
              }
              className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
            >
              <option value="INR">INR - Indian Rupee</option>
              <option value="USD">USD - US Dollar</option>
              <option value="AED">AED - UAE Dirham</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Date Format
            </label>
            <select
              value={general.dateFormat}
              onChange={(e) =>
                updateObject(setGeneral, "dateFormat", e.target.value)
              }
              className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
            >
              <option value="DD-MM-YYYY">DD-MM-YYYY</option>
              <option value="MM-DD-YYYY">MM-DD-YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </SectionCard>
    </div>
  );

  const renderPricing = () => (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Apartment Registration",
            price: "₹99",
            period: "One-time fee",
            color: "bg-[#E5EEE9]",
            icon: Building2,
          },
          {
            title: "Apartment Management",
            price: "₹499",
            period: "Per month",
            color: "bg-[#F3EBDD]",
            icon: Building,
          },
          {
            title: "Service Provider",
            price: "₹99",
            period: "Per month",
            color: "bg-[#E5EEE9]",
            icon: Store,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color} text-[#245C48]`}
              >
                <Icon size={21} />
              </div>
              <h4 className="mt-4 text-sm font-semibold">{item.title}</h4>
              <p className="mt-2 text-2xl font-bold text-[#245C48]">
                {item.price}
              </p>
              <p className="mt-1 text-xs text-[#73786F]">{item.period}</p>
            </div>
          );
        })}
      </div>

      <SectionCard
        title="Pricing Configuration"
        description="Edit the demo subscription prices. Production pricing changes should be validated and stored through the backend."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Apartment Registration Fee (₹)"
            type="number"
            value={pricing.registration}
            onChange={(e) =>
              updateObject(setPricing, "registration", e.target.value)
            }
          />
          <Field
            label="Apartment Subscription (₹ / month)"
            type="number"
            value={pricing.apartment}
            onChange={(e) =>
              updateObject(setPricing, "apartment", e.target.value)
            }
          />
          <Field
            label="Service Provider Subscription (₹ / month)"
            type="number"
            value={pricing.provider}
            onChange={(e) =>
              updateObject(setPricing, "provider", e.target.value)
            }
          />
          <Field
            label="Subscription Grace Period (days)"
            type="number"
            value={pricing.gracePeriod}
            onChange={(e) =>
              updateObject(setPricing, "gracePeriod", e.target.value)
            }
          />
        </div>
        <div className="mt-5 flex gap-3 rounded-xl border border-[#E5D7B9] bg-[#F7F0E3] p-4">
          <AlertCircle size={18} className="shrink-0 text-[#A17D3F]" />
          <p className="text-xs leading-5 text-[#806E50]">
            Changing displayed prices here does not update existing
            subscriptions or payment gateway settings. Backend pricing rules
            will be implemented separately.
          </p>
        </div>
      </SectionCard>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-5">
      <SectionCard
        title="Email Notifications"
        description="Choose which platform events should generate email notifications."
      >
        <Toggle
          label="New Apartment Registration"
          description="Notify when an apartment submits a registration."
          checked={notifications.newRegistration}
          onChange={(v) => updateObject(setNotifications, "newRegistration", v)}
        />
        <Toggle
          label="Successful Payments"
          description="Receive alerts when payments are marked successful."
          checked={notifications.paymentSuccess}
          onChange={(v) => updateObject(setNotifications, "paymentSuccess", v)}
        />
        <Toggle
          label="Failed Payments"
          description="Get notified about unsuccessful payment transactions."
          checked={notifications.paymentFailed}
          onChange={(v) => updateObject(setNotifications, "paymentFailed", v)}
        />
        <Toggle
          label="Subscription Expiry"
          description="Receive reminders about subscriptions approaching expiry."
          checked={notifications.subscriptionExpiry}
          onChange={(v) =>
            updateObject(setNotifications, "subscriptionExpiry", v)
          }
        />
        <Toggle
          label="New Service Provider"
          description="Notify when a new provider registers."
          checked={notifications.newProvider}
          onChange={(v) => updateObject(setNotifications, "newProvider", v)}
        />
        <Toggle
          label="Resident Complaints"
          description="Receive alerts about new complaints."
          checked={notifications.complaints}
          onChange={(v) => updateObject(setNotifications, "complaints", v)}
        />
        <Toggle
          label="Weekly Platform Report"
          description="Receive a weekly platform activity summary."
          checked={notifications.weeklyReport}
          onChange={(v) => updateObject(setNotifications, "weeklyReport", v)}
        />
      </SectionCard>

      <SectionCard
        title="Notification Channels"
        description="Control notification channels for the administrator dashboard."
      >
        <Toggle
          label="Email Notifications"
          description="Enable email notification preferences."
          checked={notifications.emailNotifications}
          onChange={(v) =>
            updateObject(setNotifications, "emailNotifications", v)
          }
        />
        <Toggle
          label="Dashboard Notifications"
          description="Show alerts inside the admin dashboard."
          checked={notifications.dashboardNotifications}
          onChange={(v) =>
            updateObject(setNotifications, "dashboardNotifications", v)
          }
        />
      </SectionCard>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-5">
      <SectionCard
        title="Change Password"
        description="Use a strong password to protect your administrator account."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Current Password"
            type={showPassword ? "text" : "password"}
            value={security.currentPassword}
            onChange={(e) =>
              updateObject(setSecurity, "currentPassword", e.target.value)
            }
            placeholder="Enter current password"
          />
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4D554E]">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={security.newPassword}
                onChange={(e) =>
                  updateObject(setSecurity, "newPassword", e.target.value)
                }
                placeholder="Enter new password"
                className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 pr-11 text-sm outline-none focus:border-[#245C48]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#73786F]"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>
          <Field
            label="Confirm New Password"
            type={showPassword ? "text" : "password"}
            value={security.confirmPassword}
            onChange={(e) =>
              updateObject(setSecurity, "confirmPassword", e.target.value)
            }
            placeholder="Confirm new password"
          />
        </div>
        <p className="mt-3 text-xs text-[#73786F]">
          Minimum 8 characters. Use a combination of letters, numbers and
          symbols.
        </p>
      </SectionCard>

      <SectionCard
        title="Login & Session Security"
        description="Configure additional account security preferences."
      >
        <Toggle
          label="Two-Factor Authentication"
          description="Require an additional verification step during login. Actual OTP integration is not connected yet."
          checked={security.twoFactor}
          onChange={(v) => updateObject(setSecurity, "twoFactor", v)}
        />
        <Toggle
          label="Login Alerts"
          description="Receive an alert when a new login is detected."
          checked={security.loginAlerts}
          onChange={(v) => updateObject(setSecurity, "loginAlerts", v)}
        />

        <div className="mt-4 max-w-sm">
          <label className="mb-2 block text-sm font-semibold">
            Session Timeout
          </label>
          <select
            value={security.sessionTimeout}
            onChange={(e) =>
              updateObject(setSecurity, "sessionTimeout", e.target.value)
            }
            className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#245C48]"
          >
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">1 hour</option>
            <option value="120">2 hours</option>
          </select>
        </div>
      </SectionCard>

      <SectionCard
        title="Account Security"
        description="Security information for this administrator account."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl bg-[#F7F5EF] p-4">
            <Monitor size={20} className="text-[#245C48]" />
            <div>
              <p className="text-sm font-semibold">Current Session</p>
              <p className="mt-1 text-xs text-[#73786F]">Browser session</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-[#F7F5EF] p-4">
            <ShieldCheck size={20} className="text-[#245C48]" />
            <div>
              <p className="text-sm font-semibold">Account Protection</p>
              <p className="mt-1 text-xs text-[#73786F]">
                Backend security pending
              </p>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );

  const renderBranding = () => (
    <div className="space-y-5">
      <SectionCard
        title="Platform Branding"
        description="Configure the basic visual identity of ApartmentHub."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Primary Brand Color
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-[#E9E2D5] p-3">
              <input
                type="color"
                value={branding.primaryColor}
                onChange={(e) =>
                  updateObject(setBranding, "primaryColor", e.target.value)
                }
                className="h-9 w-12 cursor-pointer rounded border-0 bg-transparent"
              />
              <span className="text-sm font-medium">
                {branding.primaryColor}
              </span>
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Accent Color
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-[#E9E2D5] p-3">
              <input
                type="color"
                value={branding.accentColor}
                onChange={(e) =>
                  updateObject(setBranding, "accentColor", e.target.value)
                }
                className="h-9 w-12 cursor-pointer rounded border-0 bg-transparent"
              />
              <span className="text-sm font-medium">
                {branding.accentColor}
              </span>
            </div>
          </div>
          <Field
            label="Footer Copyright Text"
            value={branding.footerText}
            onChange={(e) =>
              updateObject(setBranding, "footerText", e.target.value)
            }
          />
          <Field
            label="Business Address"
            value={branding.address}
            onChange={(e) =>
              updateObject(setBranding, "address", e.target.value)
            }
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Support Contact Information"
        description="Contact details displayed to residents and apartment administrators."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-[#F7F5EF] p-4">
            <Mail size={20} className="text-[#245C48]" />
            <p className="mt-3 text-xs text-[#73786F]">Support Email</p>
            <p className="mt-1 break-all text-sm font-semibold">
              {general.supportEmail}
            </p>
          </div>
          <div className="rounded-xl bg-[#F7F5EF] p-4">
            <Phone size={20} className="text-[#245C48]" />
            <p className="mt-3 text-xs text-[#73786F]">Support Phone</p>
            <p className="mt-1 text-sm font-semibold">{general.supportPhone}</p>
          </div>
          <div className="rounded-xl bg-[#F7F5EF] p-4">
            <MapPin size={20} className="text-[#245C48]" />
            <p className="mt-3 text-xs text-[#73786F]">Location</p>
            <p className="mt-1 text-sm font-semibold">{branding.address}</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "profile":
        return renderProfile();
      case "general":
        return renderGeneral();
      case "pricing":
        return renderPricing();
      case "notifications":
        return renderNotifications();
      case "security":
        return renderSecurity();
      case "branding":
        return renderBranding();
      default:
        return renderProfile();
    }
  };

  const currentSection = sections.find((item) => item.id === activeSection);

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {sidebarOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Super Admin Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[285px] flex-col bg-[#123D32] text-white transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-[115px] items-center justify-between border-b border-white/10 px-7">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={23} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">ApartmentHub</h1>
              <p className="mt-0.5 text-[10px] uppercase tracking-[2px] text-[#C5A46D]">
                Super Admin Portal
              </p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mx-5 mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A46D] font-bold text-[#123D32]">
            SA
          </div>
          <div>
            <p className="text-sm font-semibold">Platform Admin</p>
            <p className="mt-0.5 text-xs text-white/50">Administrator</p>
          </div>
          <ShieldCheck size={17} className="ml-auto text-[#C5A46D]" />
        </div>

        <p className="mb-3 mt-8 px-7 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
          Main Menu
        </p>
        <nav className="flex-1 space-y-1 overflow-y-auto px-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.label === "Settings";

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${active ? "bg-[#C5A46D] text-[#123D32] shadow-sm" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon size={18} />
                {item.label}
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#123D32]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
            <LogOut size={18} />
            Sign Out
          </button>
          <p className="mt-3 text-center text-[10px] text-white/30">
            ApartmentHub Admin · Version 1.0
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-[285px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#E9E2D5] bg-white p-2.5 text-[#245C48] lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div>
              <h2 className="text-lg font-bold sm:text-xl">
                Platform Settings
              </h2>
              <p className="mt-0.5 hidden text-xs text-[#73786F] sm:block">
                Configure your ApartmentHub platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-2.5 text-[#73786F]">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
            </button>
            <div className="hidden items-center gap-2.5 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#245C48] text-xs font-bold text-white">
                SA
              </div>
              <div>
                <p className="text-sm font-semibold">Super Admin</p>
                <p className="text-[11px] text-[#73786F]">Platform Owner</p>
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-7 p-4 sm:p-7 lg:p-9">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-[#73786F]">
              <span>Dashboard</span>
              <span>/</span>
              <span className="font-semibold text-[#245C48]">Settings</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Settings
            </h1>
            <p className="mt-1 text-sm text-[#73786F]">
              Manage your administrator account and platform configuration.
            </p>
          </div>

          <div className="flex flex-col gap-5 xl:flex-row">
            {/* Settings navigation */}
            <aside className="h-fit w-full shrink-0 rounded-2xl border border-[#E9E2D5] bg-white p-3 shadow-sm xl:w-[260px]">
              <p className="px-3 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#92978E]">
                Settings Menu
              </p>
              <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-1">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const active = activeSection === section.id;

                  return (
                    <button
                      key={section.id}
                      onClick={() => {
                        setActiveSection(section.id);
                        setSavedMessage("");
                      }}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-3 text-left text-xs font-semibold transition sm:text-sm ${active ? "bg-[#E5EEE9] text-[#245C48]" : "text-[#73786F] hover:bg-[#F7F5EF] hover:text-[#245C48]"}`}
                    >
                      <Icon size={17} />
                      {section.label}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Settings content */}
            <div className="min-w-0 flex-1 space-y-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
                    {currentSection && <currentSection.icon size={21} />}
                  </div>
                  <div>
                    <h2 className="font-bold">{currentSection?.label}</h2>
                    <p className="mt-0.5 text-xs text-[#73786F]">
                      Manage your preferences below.
                    </p>
                  </div>
                </div>
                <button
                  onClick={saveSettings}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245C48]"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>

              {savedMessage && (
                <div className="flex items-start gap-3 rounded-xl border border-[#D5E6DA] bg-[#EAF3EC] p-4 text-sm text-[#245C48]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  <p>{savedMessage}</p>
                </div>
              )}

              {renderSection()}

              <div className="flex justify-end border-t border-[#E9E2D5] pt-5">
                <button
                  onClick={saveSettings}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48]"
                >
                  <Save size={16} />
                  Save Settings
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#E5D7B9] bg-[#F7F0E3] p-4">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-[#A17D3F]" />
            <div>
              <p className="text-sm font-semibold text-[#765B2D]">
                Frontend demonstration only
              </p>
              <p className="mt-1 text-xs leading-5 text-[#806E50]">
                Settings currently update local React state only. They are not
                persisted after refresh. Authentication, password updates, OTP
                verification, email delivery, file uploads and database
                configuration must be implemented securely through Laravel APIs.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
