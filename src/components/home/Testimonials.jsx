"use client";

import { motion } from "framer-motion";
import {
  Star,
  Quote,
  ShieldCheck,
  Users,
  Building2,
  HeartHandshake,
  CheckCircle2,
} from "lucide-react";

const testimonials = [
  {
    name: "Ramesh Kumar",
    role: "Apartment Committee Member",
    apartment: "Green Valley Residency",
    location: "Nellore",
    initials: "RK",
    rating: 5,
    message:
      "Managing our apartment has become much easier. We can organize flat details, resident information and maintenance activities in one place.",
  },
  {
    name: "Priya Sharma",
    role: "Apartment Owner",
    apartment: "Royal Palm Apartments",
    location: "Chennai",
    initials: "PS",
    rating: 5,
    message:
      "I love having apartment updates and important announcements in one place. It makes communication between residents and the committee easier.",
  },
  {
    name: "Mohammed Imran",
    role: "Apartment Administrator",
    apartment: "Sunrise Residency",
    location: "Hyderabad",
    initials: "MI",
    rating: 5,
    message:
      "The platform gives us a structured way to manage blocks, flats, owners and tenants. It is a useful approach to community management.",
  },
];

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Verified Apartments",
    description:
      "Apartment listings go through an administrator approval process.",
  },
  {
    icon: Users,
    title: "Organized Residents",
    description: "Keep owner and tenant information organized.",
  },
  {
    icon: Building2,
    title: "Community Focused",
    description: "Designed around everyday apartment management needs.",
  },
  {
    icon: HeartHandshake,
    title: "Local Connections",
    description: "Help residents discover nearby service providers.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#F4F0E7] py-20 sm:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#C5A46D]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#245C48]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#245C48]">
            <HeartHandshake size={15} />
            Community Trust
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#252C28] sm:text-4xl lg:text-5xl">
            Better Communities
            <span className="block text-[#245C48]">
              Start with Better Connections.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#73786F]">
            A better way for apartment committees, owners and residents to stay
            organized and connected.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border border-[#E9E2D5] bg-white p-7 shadow-[0_10px_35px_rgba(37,44,40,0.05)] transition-shadow hover:shadow-[0_18px_45px_rgba(37,44,40,0.09)]"
            >
              <Quote
                size={35}
                className="absolute right-7 top-7 text-[#C5A46D]/40"
              />

              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-[#C5A46D] text-[#C5A46D]"
                  />
                ))}
              </div>

              <p className="mt-7 min-h-[120px] text-sm leading-7 text-[#73786F]">
                “{testimonial.message}”
              </p>

              <div className="mt-7 border-t border-[#E9E2D5] pt-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#123D32] text-sm font-bold text-[#D8BD8B]">
                    {testimonial.initials}
                  </div>

                  <div>
                    <h3 className="font-bold text-[#252C28]">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#73786F]">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#73786F]">
                  <span>{testimonial.apartment}</span>
                  <span>{testimonial.location}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Trust features */}
        <div className="mt-16 rounded-[28px] bg-[#123D32] p-8 sm:p-10 lg:p-12">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8BD8B]">
              Built Around Your Community
            </span>

            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              A Platform You Can Rely On
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/65">
              Practical tools that bring apartment operations and community
              services together.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                    <Icon size={27} className="text-[#D8BD8B]" />
                  </div>

                  <h4 className="mt-5 font-bold text-white">{feature.title}</h4>

                  <p className="mt-2 text-sm leading-6 text-white/60">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[#73786F]">
          <CheckCircle2 size={15} className="text-[#245C48]" />
          <span>
            Designed to support transparent and organized apartment communities.
          </span>
        </div>
      </div>
    </section>
  );
}
