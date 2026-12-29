"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Headphones,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
  HelpCircle,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 89192 73834",
    description: "Speak with our support team",
    href: "tel:+918919273834",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "support@apartmenthub.com",
    description: "Send us your questions anytime",
    href: "mailto:support@apartmenthub.com",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "India",
    description: "Serving apartment communities across India",
    href: null,
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Monday – Saturday",
    description: "9:00 AM – 6:00 PM",
    href: null,
  },
];

const faqs = [
  {
    question: "How can I register my apartment?",
    answer:
      "Visit our apartment registration page, enter your apartment and contact details, and submit your registration. The platform administrator will review your request before approving access.",
  },
  {
    question: "How much does apartment registration cost?",
    answer:
      "Apartment listing registration costs ₹99 as a one-time fee. The apartment management subscription is ₹499 per month.",
  },
  {
    question: "How can I register as a service provider?",
    answer:
      "Visit the Service Provider Registration page and submit your business, contact and location details. Your registration will be reviewed by the platform administrator.",
  },
  {
    question: "How can residents contact local service providers?",
    answer:
      "Residents can explore the Services section, browse available providers and submit a service enquiry through the platform.",
  },
  {
    question: "I need help with my account. What should I do?",
    answer:
      "You can contact our support team by phone or email. Include your registered mobile number and apartment name so we can understand your request.",
  },
];

export default function ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "General Enquiry",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Apartments", href: "/apartments" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const updateField = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your mobile number.";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Frontend demo only. Connect this form to your Laravel API later.
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      category: "General Enquiry",
      message: "",
    });
    setErrors({});
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#FBF8F1] text-[#252C28]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#E9E2D5] bg-[#FBF8F1]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32] text-[#C5A46D]">
              <Building2 size={23} />
            </div>
            <div>
              <h1 className="text-[22px] font-bold tracking-tight text-[#123D32]">
                ApartmentHub
              </h1>
              <p className="text-[9px] font-semibold uppercase tracking-[2.5px] text-[#73786F]">
                Better Community Living
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition ${
                  link.label === "Contact"
                    ? "font-bold text-[#245C48]"
                    : "text-[#73786F] hover:text-[#245C48]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="rounded-full px-5 py-3 text-sm font-semibold text-[#123D32] transition hover:bg-[#E5EEE9]"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-full bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245C48]"
            >
              List Your Apartment
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9E2D5] text-[#123D32] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E9E2D5] bg-[#FBF8F1] px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    link.label === "Contact"
                      ? "bg-[#E5EEE9] text-[#123D32]"
                      : "text-[#73786F]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/login"
                className="mt-2 rounded-xl border border-[#E9E2D5] px-4 py-3 text-center text-sm font-semibold text-[#123D32]"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#123D32]">
        <div className="absolute -right-20 -top-40 h-[450px] w-[450px] rounded-full border border-white/10" />
        <div className="absolute -right-5 -top-24 h-[300px] w-[300px] rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-[350px] w-[350px] rounded-full bg-[#245C48]/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#D9C49D]">
              <MessageCircle size={14} />
              Get In Touch
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              Let&apos;s start a
              <span className="block text-[#C5A46D]">conversation.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              Have a question about apartment management, registration or our
              services? We are here to help you find the right solution.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C5A46D] text-[#123D32]">
                <Headphones size={23} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Need immediate assistance?
                </p>
                <a
                  href="tel:+918919273834"
                  className="mt-1 block text-lg font-bold text-[#C5A46D] hover:underline"
                >
                  +91 89192 73834
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
              alt="Customer support team"
              className="h-[320px] w-full rounded-[30px] object-cover shadow-2xl sm:h-[420px]"
            />

            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-[#E9E2D5] bg-[#FBF8F1] p-5 shadow-xl sm:left-10 sm:right-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                  <CheckCircle2 size={25} />
                </div>
                <div>
                  <h3 className="font-bold text-[#123D32]">
                    We&apos;re happy to help
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#73786F]">
                    Reach out with your questions and enquiries.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-24 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
            Contact Information
          </p>
          <h2 className="text-3xl font-semibold text-[#123D32] sm:text-4xl">
            We&apos;re just a message away.
          </h2>
          <p className="mt-4 leading-7 text-[#73786F]">
            Choose the most convenient way to get in touch with our team.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-[24px] border border-[#E9E2D5] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
                  <Icon size={25} />
                </div>
                <h3 className="font-bold text-[#123D32]">{item.title}</h3>

                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-3 block break-words text-sm font-semibold text-[#245C48] hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-3 text-sm font-semibold text-[#245C48]">
                    {item.value}
                  </p>
                )}

                <p className="mt-2 text-xs leading-6 text-[#73786F]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-[#E5EEE9] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
          <div className="lg:sticky lg:top-32">
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
              Send Us a Message
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-[#123D32] sm:text-5xl">
              Tell us how we can help.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#73786F]">
              Whether you want to register an apartment, learn about our
              subscription plans or need technical assistance, send us your
              enquiry.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#245C48]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-bold text-[#123D32]">Call Support</p>
                  <p className="mt-1 text-sm text-[#73786F]">+91 89192 73834</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#245C48]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="font-bold text-[#123D32]">Email Support</p>
                  <p className="mt-1 text-sm text-[#73786F]">
                    support@apartmenthub.com
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl bg-[#123D32] p-6 text-white">
              <div className="flex items-center gap-3">
                <MessageCircle className="text-[#C5A46D]" size={23} />
                <h3 className="font-bold">Have a quick question?</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-white/60">
                You can also reach us directly by phone or email.
              </p>
              <a
                href="tel:+918919273834"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#C5A46D]"
              >
                Contact Support
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#D8E3DC] bg-white p-6 shadow-sm sm:p-9 lg:p-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[480px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E5EEE9] text-[#245C48]">
                  <CheckCircle2 size={42} />
                </div>
                <h3 className="mt-7 text-2xl font-bold text-[#123D32]">
                  Thank you for contacting us!
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-[#73786F]">
                  Your message passed the form validation. This is currently a
                  frontend demo; your enquiry has not been sent or saved.
                  Connect the form to your Laravel API to receive enquiries.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 rounded-full bg-[#123D32] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#245C48]"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#123D32]">
                    Send an Enquiry
                  </h3>
                  <p className="mt-2 text-sm text-[#73786F]">
                    Fill in the details below and tell us what you need.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Enter your full name"
                        className={`w-full rounded-xl border bg-[#FBF8F1] px-4 py-3.5 text-sm text-[#252C28] outline-none transition placeholder:text-[#A2A59D] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10 ${
                          errors.name ? "border-red-400" : "border-[#E9E2D5]"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border bg-[#FBF8F1] px-4 py-3.5 text-sm text-[#252C28] outline-none transition placeholder:text-[#A2A59D] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10 ${
                          errors.email ? "border-red-400" : "border-[#E9E2D5]"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        value={formData.phone}
                        onChange={(e) =>
                          updateField(
                            "phone",
                            e.target.value.replace(/\D/g, ""),
                          )
                        }
                        placeholder="10-digit mobile number"
                        className={`w-full rounded-xl border bg-[#FBF8F1] px-4 py-3.5 text-sm text-[#252C28] outline-none transition placeholder:text-[#A2A59D] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10 ${
                          errors.phone ? "border-red-400" : "border-[#E9E2D5]"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                        Enquiry Type
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          updateField("category", e.target.value)
                        }
                        className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] px-4 py-3.5 text-sm text-[#252C28] outline-none focus:border-[#245C48]"
                      >
                        <option>General Enquiry</option>
                        <option>Apartment Registration</option>
                        <option>Apartment Management</option>
                        <option>Service Provider Registration</option>
                        <option>Subscription & Payments</option>
                        <option>Technical Support</option>
                        <option>Partnership</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => updateField("subject", e.target.value)}
                      placeholder="What is your enquiry about?"
                      className={`w-full rounded-xl border bg-[#FBF8F1] px-4 py-3.5 text-sm text-[#252C28] outline-none transition placeholder:text-[#A2A59D] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10 ${
                        errors.subject ? "border-red-400" : "border-[#E9E2D5]"
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#252C28]">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={6}
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Please describe your question or requirement..."
                      className={`w-full resize-none rounded-xl border bg-[#FBF8F1] px-4 py-3.5 text-sm text-[#252C28] outline-none transition placeholder:text-[#A2A59D] focus:border-[#245C48] focus:ring-2 focus:ring-[#245C48]/10 ${
                        errors.message ? "border-red-400" : "border-[#E9E2D5]"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#123D32] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#245C48] sm:w-auto"
                  >
                    Send Message
                    <Send size={17} />
                  </button>

                  <p className="text-xs leading-6 text-[#92958D]">
                    Your information will be used to respond to your enquiry.
                    Form submission is currently a frontend demonstration.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] text-[#245C48]">
            <HelpCircle size={27} />
          </div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#A78955]">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl font-semibold text-[#123D32] sm:text-4xl">
            Common questions, answered.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#73786F]">
            Find answers to some of the questions we frequently receive.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? "border-[#C5A46D]/60 bg-white shadow-sm"
                    : "border-[#E9E2D5] bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="text-sm font-bold text-[#123D32] sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#245C48] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6">
                    <p className="border-t border-[#E9E2D5] pt-5 text-sm leading-7 text-[#73786F]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#123D32] px-5 py-16 text-center sm:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#C5A46D]">
            ApartmentHub
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Let&apos;s build better communities together.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60">
            Start your apartment management journey with ApartmentHub.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-3 rounded-full bg-[#C5A46D] px-7 py-4 text-sm font-bold text-[#123D32] transition hover:bg-[#d6b982]"
            >
              Register Your Apartment
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0D2F27] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
                  <Building2 size={23} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">ApartmentHub</h3>
                  <p className="text-[9px] uppercase tracking-[2px] text-white/50">
                    Better Community Living
                  </p>
                </div>
              </Link>
              <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
                A smarter way to manage apartment communities, connect residents
                and discover nearby services.
              </p>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-[#C5A46D]">Quick Links</h4>
              <div className="flex flex-col gap-4 text-sm text-white/55">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <Link href="/apartments" className="hover:text-white">
                  Apartments
                </Link>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
                <Link href="/pricing" className="hover:text-white">
                  Pricing
                </Link>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-[#C5A46D]">Useful Pages</h4>
              <div className="flex flex-col gap-4 text-sm text-white/55">
                <Link href="/register" className="hover:text-white">
                  Apartment Registration
                </Link>
                <Link
                  href="/service-provider/register"
                  className="hover:text-white"
                >
                  Provider Registration
                </Link>
                <Link href="/login" className="hover:text-white">
                  Login
                </Link>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-[#C5A46D]">Contact Details</h4>
              <div className="flex flex-col gap-5 text-sm text-white/55">
                <div className="flex items-start gap-3">
                  <Phone size={17} className="mt-0.5 text-[#C5A46D]" />
                  <span>+91 89192 73834</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={17} className="mt-0.5 text-[#C5A46D]" />
                  <span>support@apartmenthub.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 text-[#C5A46D]" />
                  <span>India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row">
            <p>
              © {new Date().getFullYear()} ApartmentHub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
