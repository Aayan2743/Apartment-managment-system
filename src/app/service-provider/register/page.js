"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  User,
  Phone,
  Mail,
  MapPin,
  BriefcaseBusiness,
  Camera,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const categories = [
  "Plumbing",
  "Electrical",
  "Laundry",
  "Housekeeping",
  "Painting",
  "Pest Control",
  "Carpentry",
  "AC Repair",
  "Appliance Repair",
  "Security Services",
  "Gardening",
  "Other",
];

const steps = ["Business Details", "Contact Details", "Location", "Review"];

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/* INPUT FIELD - OUTSIDE MAIN COMPONENT */
function InputField({
  label,
  name,
  placeholder,
  icon: Icon,
  type = "text",
  required = false,
  value,
  onChange,
  error,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#252C28] mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92968D]"
          />
        )}

        <input
          type={type}
          name={name}
          value={value ?? ""}
          onChange={(e) => onChange(name, e.target.value)}
          placeholder={placeholder}
          className={`w-full min-h-[50px] ${
            Icon ? "pl-11" : "px-4"
          } pr-4 rounded-xl border bg-white text-sm text-[#252C28] outline-none transition focus:border-[#245C48] focus:ring-4 focus:ring-[#245C48]/10 ${
            error ? "border-red-400" : "border-[#E9E2D5]"
          }`}
        />
      </div>

      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

/* SELECT FIELD - OUTSIDE MAIN COMPONENT */
function SelectField({
  label,
  name,
  options,
  required = false,
  value,
  onChange,
  error,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#252C28] mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <select
        name={name}
        value={value ?? ""}
        onChange={(e) => onChange(name, e.target.value)}
        className={`w-full min-h-[50px] px-4 rounded-xl border bg-white text-sm text-[#252C28] outline-none transition focus:border-[#245C48] ${
          error ? "border-red-400" : "border-[#E9E2D5]"
        }`}
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

/* MAIN COMPONENT */
export default function ServiceProviderRegisterPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [logoPreview, setLogoPreview] = useState("");

  const [form, setForm] = useState({
    businessName: "",
    category: "",
    description: "",
    experience: "",
    ownerName: "",
    phone: "",
    alternatePhone: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "Andhra Pradesh",
    pincode: "",
    serviceRadius: "5",
    workingHours: "09:00 AM - 06:00 PM",
    workingDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    logo: null,
    terms: false,
  });

  const update = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateStep = () => {
    const nextErrors = {};

    if (step === 0) {
      if (!form.businessName.trim()) {
        nextErrors.businessName = "Business name is required.";
      }

      if (!form.category) {
        nextErrors.category = "Please select a service category.";
      }

      if (!form.description.trim()) {
        nextErrors.description = "Please describe your services.";
      }
    }

    if (step === 1) {
      if (!form.ownerName.trim()) {
        nextErrors.ownerName = "Owner name is required.";
      }

      if (!/^[6-9]\d{9}$/.test(form.phone)) {
        nextErrors.phone = "Enter a valid 10-digit mobile number.";
      }

      if (form.alternatePhone && !/^[6-9]\d{9}$/.test(form.alternatePhone)) {
        nextErrors.alternatePhone = "Enter a valid mobile number.";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        nextErrors.email = "Enter a valid email address.";
      }

      if (form.password.length < 8) {
        nextErrors.password = "Password must have at least 8 characters.";
      }

      if (form.password !== form.confirmPassword) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }
    }

    if (step === 2) {
      if (!form.address.trim()) {
        nextErrors.address = "Business address is required.";
      }

      if (!form.city.trim()) {
        nextErrors.city = "City is required.";
      }

      if (!form.state.trim()) {
        nextErrors.state = "State is required.";
      }

      if (!/^\d{6}$/.test(form.pincode)) {
        nextErrors.pincode = "Enter a valid 6-digit PIN code.";
      }

      if (!form.workingDays.length) {
        nextErrors.workingDays = "Select at least one working day.";
      }
    }

    if (step === 3 && !form.terms) {
      nextErrors.terms = "Please accept the terms to continue.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, 3));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const previousStep = () => {
    setStep((prev) => Math.max(prev - 1, 0));
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleDay = (day) => {
    setForm((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter((item) => item !== day)
        : [...prev.workingDays, day],
    }));

    setErrors((prev) => ({
      ...prev,
      workingDays: "",
    }));
  };

  const handleLogo = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        logo: "Please select an image file.",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        logo: "Image must be smaller than 5 MB.",
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      logo: file,
    }));

    setLogoPreview(URL.createObjectURL(file));

    setErrors((prev) => ({
      ...prev,
      logo: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateStep()) return;

    setLoading(true);

    // Frontend demonstration only.
    // Laravel registration, email verification and payment API
    // integration will be added later.

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      {/* HEADER */}
      <header className="bg-white border-b border-[#E9E2D5] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[78px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#123D32] flex items-center justify-center">
              <Building2 size={24} className="text-[#C5A46D]" />
            </div>

            <div>
              <h1 className="text-[#123D32] font-bold text-xl">ApartmentHub</h1>
              <p className="text-[10px] uppercase tracking-[2px] text-[#73786F]">
                Community Living
              </p>
            </div>
          </Link>

          <Link
            href="/login"
            className="text-xs sm:text-sm font-semibold text-[#245C48] hover:text-[#A7834E]"
          >
            Already registered? Login
          </Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-5 py-10 sm:py-14">
        {/* INTRO */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5EEE9] text-[#245C48] text-xs font-bold uppercase tracking-wider">
            <BriefcaseBusiness size={15} />
            Service Partner Registration
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#252C28] mt-5">
            Grow Your Business With
            <span className="block text-[#245C48] mt-1">ApartmentHub</span>
          </h2>

          <p className="text-sm sm:text-base text-[#73786F] leading-7 mt-4">
            Connect with apartment communities and make your services available
            to residents in your area.
          </p>
        </div>

        {submitted ? (
          /* SUCCESS SCREEN */
          <div className="bg-white border border-[#E9E2D5] rounded-3xl p-8 sm:p-12 text-center shadow-sm">
            <div className="w-20 h-20 rounded-full bg-[#E5EEE9] flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={42} className="text-[#245C48]" />
            </div>

            <span className="text-xs uppercase tracking-[2px] font-bold text-[#A7834E]">
              Registration Submitted
            </span>

            <h3 className="text-3xl font-bold text-[#252C28] mt-3">
              Thank You, {form.ownerName}!
            </h3>

            <p className="text-sm text-[#73786F] leading-7 max-w-xl mx-auto mt-4">
              Your business registration has been submitted in this frontend
              demonstration. Your application will require backend processing,
              payment and Super Admin approval before your listing becomes
              available to residents.
            </p>

            <div className="max-w-md mx-auto bg-[#F5F2EA] rounded-2xl p-5 mt-8 text-left space-y-4">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-[#73786F]">Business</span>
                <strong className="text-[#252C28] text-right">
                  {form.businessName}
                </strong>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-[#73786F]">Category</span>
                <strong className="text-[#252C28]">{form.category}</strong>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-[#73786F]">Registration status</span>
                <span className="font-semibold text-[#A7834E]">
                  Pending Review
                </span>
              </div>
            </div>

            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 mt-8 px-7 py-4 rounded-xl bg-[#123D32] text-white font-semibold text-sm hover:bg-[#245C48]"
            >
              Go to Login
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          /* REGISTRATION FORM */
          <div className="bg-white border border-[#E9E2D5] rounded-3xl shadow-sm overflow-hidden">
            {/* STEPPER */}
            <div className="px-5 sm:px-10 py-7 bg-[#F8F6EF] border-b border-[#E9E2D5]">
              <div className="flex items-center justify-between max-w-3xl mx-auto">
                {steps.map((label, index) => (
                  <div
                    key={label}
                    className="flex-1 flex flex-col items-center relative"
                  >
                    {index > 0 && (
                      <div
                        className={`absolute h-[2px] right-1/2 w-full top-5 ${
                          step >= index ? "bg-[#245C48]" : "bg-[#E1DCCE]"
                        }`}
                      />
                    )}

                    <div
                      className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                        step >= index
                          ? "bg-[#123D32] text-white"
                          : "bg-[#E9E2D5] text-[#73786F]"
                      }`}
                    >
                      {step > index ? <CheckCircle2 size={19} /> : index + 1}
                    </div>

                    <span
                      className={`text-[10px] sm:text-xs font-semibold mt-2 text-center ${
                        step >= index ? "text-[#123D32]" : "text-[#92968D]"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-5 sm:p-10">
              {/* STEP 1: BUSINESS DETAILS */}
              {step === 0 && (
                <div className="space-y-6">
                  <div className="mb-7">
                    <h3 className="text-xl font-bold text-[#252C28]">
                      Business Information
                    </h3>
                    <p className="text-sm text-[#73786F] mt-1">
                      Tell us about your business and services.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <InputField
                        label="Business Name"
                        name="businessName"
                        placeholder="e.g. Ravi Plumbing Services"
                        icon={Building2}
                        required
                        value={form.businessName}
                        onChange={update}
                        error={errors.businessName}
                      />
                    </div>

                    <SelectField
                      label="Service Category"
                      name="category"
                      options={categories}
                      required
                      value={form.category}
                      onChange={update}
                      error={errors.category}
                    />

                    <InputField
                      label="Years of Experience"
                      name="experience"
                      placeholder="e.g. 5 years"
                      icon={BriefcaseBusiness}
                      value={form.experience}
                      onChange={update}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#252C28] mb-2">
                      Business Description{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      rows={4}
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      placeholder="Describe your services, experience and specialities..."
                      className={`w-full p-4 rounded-xl border bg-white text-sm text-[#252C28] outline-none focus:border-[#245C48] resize-none ${
                        errors.description
                          ? "border-red-400"
                          : "border-[#E9E2D5]"
                      }`}
                    />

                    {errors.description && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  {/* BUSINESS IMAGE */}
                  <div>
                    <label className="block text-sm font-semibold text-[#252C28] mb-2">
                      Business Logo / Image
                    </label>

                    <label className="border-2 border-dashed border-[#DCD5C7] bg-[#FBF8F1] rounded-2xl p-6 flex flex-col items-center cursor-pointer hover:border-[#245C48] transition">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="Business logo preview"
                          className="w-24 h-24 rounded-xl object-cover"
                        />
                      ) : (
                        <Camera size={28} className="text-[#A7834E]" />
                      )}

                      <span className="text-sm font-semibold text-[#252C28] mt-3">
                        Upload business image
                      </span>

                      <span className="text-xs text-[#92968D] mt-1">
                        JPG, PNG or WebP · Maximum 5 MB
                      </span>

                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => handleLogo(e.target.files?.[0])}
                      />
                    </label>

                    {errors.logo && (
                      <p className="text-xs text-red-600 mt-1">{errors.logo}</p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 2: CONTACT DETAILS */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="mb-7">
                    <h3 className="text-xl font-bold text-[#252C28]">
                      Contact Information
                    </h3>
                    <p className="text-sm text-[#73786F] mt-1">
                      Add the person responsible for this business.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label="Owner / Contact Person"
                      name="ownerName"
                      placeholder="Enter full name"
                      icon={User}
                      required
                      value={form.ownerName}
                      onChange={update}
                      error={errors.ownerName}
                    />

                    <InputField
                      label="Mobile Number"
                      name="phone"
                      placeholder="10-digit mobile number"
                      icon={Phone}
                      required
                      value={form.phone}
                      onChange={update}
                      error={errors.phone}
                    />

                    <InputField
                      label="Alternate Mobile"
                      name="alternatePhone"
                      placeholder="Optional alternate number"
                      icon={Phone}
                      value={form.alternatePhone}
                      onChange={update}
                      error={errors.alternatePhone}
                    />

                    <InputField
                      label="Email Address"
                      name="email"
                      placeholder="business@example.com"
                      icon={Mail}
                      type="email"
                      required
                      value={form.email}
                      onChange={update}
                      error={errors.email}
                    />

                    <InputField
                      label="Create Password"
                      name="password"
                      placeholder="Minimum 8 characters"
                      icon={ShieldCheck}
                      type="password"
                      required
                      value={form.password}
                      onChange={update}
                      error={errors.password}
                    />

                    <InputField
                      label="Confirm Password"
                      name="confirmPassword"
                      placeholder="Re-enter password"
                      icon={ShieldCheck}
                      type="password"
                      required
                      value={form.confirmPassword}
                      onChange={update}
                      error={errors.confirmPassword}
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: LOCATION */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="mb-7">
                    <h3 className="text-xl font-bold text-[#252C28]">
                      Service Location
                    </h3>
                    <p className="text-sm text-[#73786F] mt-1">
                      Tell residents where you provide your services.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#252C28] mb-2">
                      Complete Business Address{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      rows={3}
                      value={form.address}
                      onChange={(e) => update("address", e.target.value)}
                      placeholder="House / Shop number, street, area..."
                      className={`w-full p-4 rounded-xl border bg-white text-sm outline-none focus:border-[#245C48] resize-none ${
                        errors.address ? "border-red-400" : "border-[#E9E2D5]"
                      }`}
                    />

                    {errors.address && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label="City"
                      name="city"
                      placeholder="Enter city"
                      icon={MapPin}
                      required
                      value={form.city}
                      onChange={update}
                      error={errors.city}
                    />

                    <InputField
                      label="State"
                      name="state"
                      placeholder="Enter state"
                      required
                      value={form.state}
                      onChange={update}
                      error={errors.state}
                    />

                    <InputField
                      label="PIN Code"
                      name="pincode"
                      placeholder="6-digit PIN code"
                      required
                      value={form.pincode}
                      onChange={update}
                      error={errors.pincode}
                    />

                    <SelectField
                      label="Service Radius"
                      name="serviceRadius"
                      options={["2", "5", "10", "15", "20", "25"]}
                      value={form.serviceRadius}
                      onChange={update}
                    />
                  </div>

                  {/* WORKING DAYS */}
                  <div>
                    <label className="block text-sm font-semibold text-[#252C28] mb-3">
                      Working Days <span className="text-red-500">*</span>
                    </label>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {weekDays.map((day) => (
                        <button
                          type="button"
                          key={day}
                          onClick={() => toggleDay(day)}
                          className={`p-3 rounded-xl border text-xs font-semibold transition ${
                            form.workingDays.includes(day)
                              ? "bg-[#E5EEE9] border-[#245C48] text-[#123D32]"
                              : "bg-white border-[#E9E2D5] text-[#73786F]"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>

                    {errors.workingDays && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.workingDays}
                      </p>
                    )}
                  </div>

                  {/* WORKING HOURS */}
                  <div>
                    <label className="block text-sm font-semibold text-[#252C28] mb-2">
                      Working Hours
                    </label>

                    <select
                      value={form.workingHours}
                      onChange={(e) => update("workingHours", e.target.value)}
                      className="w-full min-h-[50px] px-4 rounded-xl border border-[#E9E2D5] bg-white text-sm outline-none focus:border-[#245C48]"
                    >
                      <option>08:00 AM - 05:00 PM</option>
                      <option>09:00 AM - 06:00 PM</option>
                      <option>10:00 AM - 07:00 PM</option>
                      <option>24 Hours</option>
                      <option>By Appointment</option>
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 4: REVIEW */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="mb-7">
                    <h3 className="text-xl font-bold text-[#252C28]">
                      Review Your Registration
                    </h3>
                    <p className="text-sm text-[#73786F] mt-1">
                      Verify your information before submitting.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E9E2D5] divide-y divide-[#E9E2D5]">
                    {[
                      ["Business", form.businessName],
                      ["Category", form.category],
                      ["Experience", form.experience || "Not specified"],
                      ["Contact Person", form.ownerName],
                      ["Mobile", form.phone],
                      ["Email", form.email],
                      [
                        "Address",
                        `${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
                      ],
                      ["Service Radius", `${form.serviceRadius} KM`],
                      ["Working Days", form.workingDays.join(", ")],
                      ["Working Hours", form.workingHours],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="p-4 grid grid-cols-3 gap-3 text-sm"
                      >
                        <span className="text-[#73786F]">{label}</span>
                        <span className="col-span-2 text-[#252C28] font-semibold break-words">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* SUBSCRIPTION */}
                  <div className="rounded-2xl bg-[#E5EEE9] border border-[#C9DBD0] p-5">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-bold text-[#123D32]">
                          Service Provider Plan
                        </p>
                        <p className="text-xs text-[#537063] mt-1">
                          Monthly subscription
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-[#123D32]">
                          ₹99
                          <span className="text-xs font-normal">/month</span>
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-[#C9DBD0] mt-4 pt-4 space-y-2">
                      {[
                        "Business listing on ApartmentHub",
                        "Reach nearby apartment residents",
                        "Receive service enquiries",
                      ].map((item) => (
                        <p
                          key={item}
                          className="text-xs text-[#245C48] flex items-center gap-2"
                        >
                          <CheckCircle2 size={15} />
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* TERMS */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.terms}
                        onChange={(e) => update("terms", e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#245C48]"
                      />

                      <span className="text-xs leading-6 text-[#73786F]">
                        I confirm that the information provided is accurate. I
                        agree to the ApartmentHub terms and service provider
                        subscription conditions.
                      </span>
                    </label>

                    {errors.terms && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.terms}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* NAVIGATION */}
              <div className="flex items-center justify-between gap-4 border-t border-[#E9E2D5] mt-9 pt-6">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={previousStep}
                    className="min-h-[48px] px-5 rounded-xl border border-[#E9E2D5] text-[#252C28] text-sm font-semibold flex items-center gap-2 hover:bg-[#F8F6EF]"
                  >
                    <ArrowLeft size={17} />
                    Back
                  </button>
                ) : (
                  <Link
                    href="/"
                    className="min-h-[48px] px-2 text-[#73786F] text-sm font-semibold flex items-center gap-2"
                  >
                    <ArrowLeft size={17} />
                    Home
                  </Link>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="min-h-[48px] px-7 rounded-xl bg-[#123D32] text-white text-sm font-semibold flex items-center gap-2 hover:bg-[#245C48]"
                  >
                    Continue
                    <ArrowRight size={17} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="min-h-[48px] px-7 rounded-xl bg-[#123D32] text-white text-sm font-semibold flex items-center gap-2 hover:bg-[#245C48] disabled:opacity-60"
                  >
                    {loading ? "Submitting..." : "Submit Registration"}
                    {!loading && <ArrowRight size={17} />}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* FOOTER */}
        <p className="text-center text-xs text-[#92968D] mt-7">
          Need assistance? Call +91 89192 73834
        </p>
      </div>
    </main>
  );
}
