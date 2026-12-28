"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  User,
  MapPin,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  IndianRupee,
  FileText,
  ImagePlus,
  X,
} from "lucide-react";

const steps = ["Apartment Details", "Contact Details", "Review & Registration"];

const initialForm = {
  apartmentName: "",
  apartmentType: "Residential",
  address: "",
  landmark: "",
  city: "",
  state: "Andhra Pradesh",
  pincode: "",
  description: "",
  contactName: "",
  designation: "Apartment Committee Member",
  phone: "",
  email: "",
};

export default function ApartmentRegisterPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [errors, setErrors] = useState({});
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const inputClass =
    "w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3.5 text-sm text-[#252C28] outline-none transition placeholder:text-[#A2A49D] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10";

  const labelClass = "mb-2 block text-sm font-semibold text-[#3E4841]";

  const renderInput = (label, field, placeholder, options = {}) => (
    <div>
      <label className={labelClass}>
        {label}
        {options.required !== false && (
          <span className="ml-1 text-[#A17D45]">*</span>
        )}
      </label>

      <input
        type={options.type || "text"}
        value={form[field]}
        maxLength={options.maxLength}
        onChange={(e) => updateForm(field, e.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />

      {errors[field] && (
        <p className="mt-1.5 text-xs text-red-600">{errors[field]}</p>
      )}
    </div>
  );

  const renderSelect = (label, field, options) => (
    <div>
      <label className={labelClass}>{label}</label>
      <select
        value={form[field]}
        onChange={(e) => updateForm(field, e.target.value)}
        className={inputClass}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  const handleFiles = (event, type) => {
    const selected = Array.from(event.target.files || []);

    if (type === "images") {
      setImages((current) => [...current, ...selected]);
    } else {
      setDocuments((current) => [...current, ...selected]);
    }

    event.target.value = "";
  };

  const removeFile = (type, index) => {
    if (type === "images") {
      setImages((current) => current.filter((_, i) => i !== index));
    } else {
      setDocuments((current) => current.filter((_, i) => i !== index));
    }
  };

  const validateStep = () => {
    const nextErrors = {};

    if (step === 0) {
      if (!form.apartmentName.trim()) {
        nextErrors.apartmentName = "Apartment name is required.";
      }

      if (!form.address.trim()) {
        nextErrors.address = "Address is required.";
      }

      if (!form.city.trim()) {
        nextErrors.city = "City is required.";
      }

      if (!/^\d{6}$/.test(form.pincode)) {
        nextErrors.pincode = "Enter a valid 6-digit pincode.";
      }
    }

    if (step === 1) {
      if (!form.contactName.trim()) {
        nextErrors.contactName = "Contact name is required.";
      }

      if (!/^\d{10}$/.test(form.phone)) {
        nextErrors.phone = "Enter a valid 10-digit mobile number.";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        nextErrors.email = "Enter a valid email address.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((current) => Math.min(current + 1, 2));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previousStep = () => {
    setStep((current) => Math.max(current - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    if (!acceptedTerms) return;

    // Frontend demo only. Connect this to your Laravel API later.
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FBF8F1] px-5 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl rounded-3xl border border-[#E9E2D5] bg-white p-8 text-center shadow-xl sm:p-12"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E5EEE9]">
            <CheckCircle2 size={42} className="text-[#245C48]" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#A17D45]">
            Registration submitted
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#123D32]">Thank you!</h1>

          <p className="mt-4 text-sm leading-7 text-[#73786F]">
            Your registration for{" "}
            <strong className="text-[#252C28]">{form.apartmentName}</strong> has
            been submitted for verification.
          </p>

          <div className="mt-8 rounded-2xl bg-[#FBF8F1] p-5 text-left">
            <div className="flex justify-between">
              <span className="text-sm text-[#73786F]">Status</span>
              <span className="rounded-full bg-[#F0E8D9] px-3 py-1 text-xs font-semibold text-[#876A3D]">
                Pending Approval
              </span>
            </div>

            <div className="mt-5 flex justify-between border-t border-[#E9E2D5] pt-4">
              <span className="text-sm text-[#73786F]">Registration fee</span>
              <strong className="text-lg text-[#123D32]">₹99</strong>
            </div>
          </div>

          <p className="mt-5 text-xs leading-6 text-[#73786F]">
            This is a frontend demonstration. No registration has been saved, no
            payment collected and no approval request sent.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-[#123D32] px-6 py-4 text-sm font-semibold text-white hover:bg-[#245C48]"
          >
            Back to Home
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      <header className="border-b border-[#E9E2D5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold text-[#123D32]"
          >
            <Building2 size={25} />
            ApartmentHub
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-[#73786F] hover:text-[#245C48]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E5EEE9] px-4 py-2 text-xs font-semibold text-[#245C48]">
            <ShieldCheck size={15} />
            Apartment onboarding
          </span>

          <h1 className="mt-5 text-3xl font-bold text-[#123D32] sm:text-4xl">
            Register your apartment
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#73786F]">
            Register your apartment in a few simple steps. Configure your blocks
            and flats after approval.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8 rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-7">
          <div className="flex items-center justify-between">
            {steps.map((item, index) => (
              <div key={item} className="flex flex-1 flex-col items-center">
                <div className="flex w-full items-center">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      index <= step
                        ? "bg-[#123D32] text-white"
                        : "bg-[#F0ECE4] text-[#969990]"
                    }`}
                  >
                    {index < step ? <CheckCircle2 size={19} /> : index + 1}
                  </div>

                  {index !== steps.length - 1 && (
                    <div
                      className={`h-1 w-full ${
                        index < step ? "bg-[#245C48]" : "bg-[#E9E2D5]"
                      }`}
                    />
                  )}
                </div>

                <span
                  className={`mt-3 hidden text-center text-xs font-medium sm:block ${
                    index <= step ? "text-[#245C48]" : "text-[#999B93]"
                  }`}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs font-semibold text-[#245C48] sm:hidden">
            Step {step + 1} of 3 — {steps[step]}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm">
          <div className="border-b border-[#F0ECE4] px-6 py-6 sm:px-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17D45]">
              Step {step + 1} / 3
            </p>
            <h2 className="mt-2 text-xl font-bold text-[#252C28] sm:text-2xl">
              {steps[step]}
            </h2>
          </div>

          <div className="p-6 sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
              >
                {/* STEP 1 */}
                {step === 0 && (
                  <div className="space-y-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                      {renderInput(
                        "Apartment Name",
                        "apartmentName",
                        "e.g. Green Valley Residency",
                      )}

                      {renderSelect("Apartment Type", "apartmentType", [
                        "Residential",
                        "Commercial",
                        "Mixed Use",
                      ])}
                    </div>

                    {renderInput(
                      "Complete Address",
                      "address",
                      "Enter apartment street address",
                    )}

                    {renderInput(
                      "Nearby Landmark",
                      "landmark",
                      "Nearby school, hospital or landmark",
                      { required: false },
                    )}

                    <div className="grid gap-5 sm:grid-cols-3">
                      {renderInput("City", "city", "Enter city")}

                      {renderSelect("State", "state", [
                        "Andhra Pradesh",
                        "Telangana",
                        "Tamil Nadu",
                        "Karnataka",
                        "Kerala",
                        "Maharashtra",
                        "Other",
                      ])}

                      {renderInput("Pincode", "pincode", "6-digit pincode", {
                        maxLength: 6,
                      })}
                    </div>

                    <div>
                      <label className={labelClass}>
                        Apartment Description
                      </label>
                      <textarea
                        rows={4}
                        value={form.description}
                        onChange={(e) =>
                          updateForm("description", e.target.value)
                        }
                        placeholder="Tell us about your apartment..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Apartment Images</label>
                      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D9D2C5] bg-[#FBF8F1] px-5 py-8 text-center hover:border-[#245C48]">
                        <ImagePlus size={30} className="text-[#245C48]" />
                        <p className="mt-3 text-sm font-semibold text-[#252C28]">
                          Upload apartment images
                        </p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          JPG, PNG or WebP
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleFiles(e, "images")}
                          className="hidden"
                        />
                      </label>

                      {images.map((file, index) => (
                        <div
                          key={`${file.name}-${index}`}
                          className="mt-2 flex items-center justify-between rounded-lg bg-[#E5EEE9] px-3 py-2"
                        >
                          <span className="truncate text-xs text-[#245C48]">
                            {file.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile("images", index)}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="rounded-xl bg-[#E5EEE9] p-4">
                      <div className="flex gap-3">
                        <User size={21} className="shrink-0 text-[#245C48]" />
                        <p className="text-xs leading-6 text-[#4B554E]">
                          Enter the details of the person authorized to
                          represent this apartment.
                        </p>
                      </div>
                    </div>

                    {renderInput(
                      "Contact Person Name",
                      "contactName",
                      "Enter full name",
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      {renderSelect("Designation", "designation", [
                        "Apartment Committee Member",
                        "President",
                        "Secretary",
                        "Treasurer",
                        "Apartment Manager",
                        "Authorized Representative",
                      ])}

                      {renderInput(
                        "Mobile Number",
                        "phone",
                        "10-digit mobile number",
                        {
                          maxLength: 10,
                        },
                      )}
                    </div>

                    {renderInput("Email Address", "email", "name@example.com", {
                      type: "email",
                    })}

                    <div>
                      <label className={labelClass}>Supporting Documents</label>
                      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D9D2C5] bg-[#FBF8F1] px-5 py-8 text-center hover:border-[#245C48]">
                        <FileText size={30} className="text-[#245C48]" />
                        <p className="mt-3 text-sm font-semibold text-[#252C28]">
                          Upload supporting documents
                        </p>
                        <p className="mt-1 text-xs text-[#73786F]">
                          PDF, JPG or PNG
                        </p>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          multiple
                          onChange={(e) => handleFiles(e, "documents")}
                          className="hidden"
                        />
                      </label>

                      {documents.map((file, index) => (
                        <div
                          key={`${file.name}-${index}`}
                          className="mt-2 flex items-center justify-between rounded-lg bg-[#E5EEE9] px-3 py-2"
                        >
                          <span className="truncate text-xs text-[#245C48]">
                            {file.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile("documents", index)}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="rounded-2xl bg-[#123D32] p-6 text-white sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C29B]">
                        One-time listing registration
                      </p>

                      <div className="mt-4 flex items-center gap-2">
                        <IndianRupee size={28} className="text-[#C5A46D]" />
                        <span className="text-5xl font-bold">99</span>
                      </div>

                      <p className="mt-3 text-sm text-white/70">
                        One-time apartment registration fee.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E9E2D5] p-5">
                      <h3 className="font-semibold text-[#252C28]">
                        Apartment information
                      </h3>

                      <div className="mt-4 space-y-4">
                        {[
                          ["Apartment", form.apartmentName],
                          ["Type", form.apartmentType],
                          [
                            "Address",
                            `${form.address}, ${form.city}, ${form.state}`,
                          ],
                          ["Landmark", form.landmark],
                          ["Pincode", form.pincode],
                          ["Contact Person", form.contactName],
                          ["Designation", form.designation],
                          ["Phone", form.phone],
                          ["Email", form.email],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex justify-between gap-4 border-b border-[#F0ECE4] pb-3 text-sm last:border-0"
                          >
                            <span className="text-[#73786F]">{label}</span>
                            <span className="max-w-[60%] break-words text-right font-medium text-[#252C28]">
                              {value || "-"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#E5EEE9] p-5">
                      <h3 className="font-semibold text-[#123D32]">
                        What happens after registration?
                      </h3>

                      <div className="mt-4 space-y-3">
                        {[
                          "Super Admin verifies your apartment details.",
                          "Your apartment registration is approved.",
                          "Apartment Admin dashboard access is activated.",
                          "You can add blocks, floors, flats, owners and tenants.",
                        ].map((item, index) => (
                          <div
                            key={item}
                            className="flex items-start gap-3 text-xs leading-6 text-[#4B554E]"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-[#245C48]"
                            />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-[#73786F]">
                      <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-1 accent-[#245C48]"
                      />
                      I confirm that the information provided is accurate and
                      that I am authorized to submit this apartment
                      registration.
                    </label>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#F0ECE4] bg-[#FBF8F1]/70 px-6 py-5 sm:flex-row sm:px-9">
            <button
              type="button"
              onClick={previousStep}
              disabled={step === 0}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-6 py-3.5 text-sm font-semibold text-[#4B554E] hover:bg-[#E5EEE9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            {step < 2 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#245C48]"
              >
                Continue
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                type="button"
                disabled={!acceptedTerms}
                onClick={handleSubmit}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#245C48] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCircle2 size={17} />
                Submit Registration
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-[#73786F]">
          <ShieldCheck size={16} className="text-[#245C48]" />
          Your registration details should be handled securely.
        </div>
      </div>
    </main>
  );
}
