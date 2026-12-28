"use client";

import { motion } from "framer-motion";
import { Building2, BellRing, Wrench, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Smart Community",
    description:
      "Manage apartments, blocks, floors, flats and residents from one place.",
  },
  {
    icon: BellRing,
    title: "Instant Notifications",
    description:
      "Stay updated with maintenance reminders, announcements and payments.",
  },
  {
    icon: Wrench,
    title: "Local Services",
    description:
      "Find trusted plumbers, electricians, laundry and other nearby services.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Management",
    description:
      "Organized apartment management with verified owners and committees.",
  },
];

export default function FeatureStrip() {
  return (
    <section className="relative bg-[#FBF8F1] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-[#E9E2D5] bg-white p-6 shadow-[0_5px_25px_rgba(37,44,40,0.04)] transition-all duration-300 hover:border-[#C5A46D]/60 hover:shadow-[0_15px_35px_rgba(37,44,40,0.08)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5EEE9] transition-all duration-300 group-hover:bg-[#123D32]">
                  <Icon
                    size={27}
                    className="text-[#123D32] transition-colors duration-300 group-hover:text-[#D8BD8B]"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="text-lg font-bold text-[#252C28]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#73786F]">
                  {feature.description}
                </p>

                <div className="mt-5 h-[2px] w-10 rounded-full bg-[#C5A46D] transition-all duration-300 group-hover:w-20" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
