"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: "🏠",
    title: "Roof Replacement",
    desc: "Complete tear-off and installation of new roofing systems. We work with all materials and styles to suit your home and budget.",
    features: ["Full tear-off included", "Code compliant", "Lifetime workmanship warranty"],
    highlight: true,
  },
  {
    icon: "🔧",
    title: "Roof Repair",
    desc: "Fast, reliable repairs for leaks, damaged shingles, flashing issues, and more. We diagnose and fix the root cause.",
    features: ["Same-day service available", "Leak detection", "Photo documentation"],
    highlight: false,
  },
  {
    icon: "⛈️",
    title: "Storm Damage",
    desc: "Specialized storm damage assessment and repair. We work directly with insurance companies to streamline your claim.",
    features: ["Free insurance inspection", "Insurance claim help", "Priority scheduling"],
    highlight: false,
  },
  {
    icon: "🏢",
    title: "Commercial Roofing",
    desc: "Low-slope and flat roofing systems for commercial and industrial properties. Minimal business disruption.",
    features: ["TPO, EPDM, Modified", "Maintenance contracts", "Emergency response"],
    highlight: false,
  },
  {
    icon: "🌧️",
    title: "Gutter Systems",
    desc: "Seamless gutter installation and repair to protect your home's foundation. Guards available to keep them clog-free.",
    features: ["Seamless gutters", "Gutter guards", "Downspout extensions"],
    highlight: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#f8f7f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C2410C] font-inter font-600 text-sm uppercase tracking-widest mb-3 block">
            What We Do
          </span>
          <h2 className="font-barlow font-800 text-4xl sm:text-5xl text-[#334155] mb-4">
            Complete Roofing Services
          </h2>
          <p className="font-inter text-gray-600 text-lg max-w-2xl mx-auto">
            From minor repairs to complete replacements, IronRidge handles every roofing challenge 
            with expertise and precision.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group ${
                service.highlight
                  ? "bg-[#334155] text-white"
                  : "bg-white"
              }`}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className={`font-barlow font-700 text-xl mb-3 ${service.highlight ? "text-white" : "text-[#334155]"}`}>
                {service.title}
              </h3>
              <p className={`font-inter text-sm leading-relaxed mb-5 ${service.highlight ? "text-gray-300" : "text-gray-600"}`}>
                {service.desc}
              </p>
              <ul className="space-y-2">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <span className="text-[#C2410C] font-bold text-lg leading-none">✓</span>
                    <span className={`font-inter text-sm ${service.highlight ? "text-gray-300" : "text-gray-600"}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
              {service.highlight && (
                <a
                  href="#contact"
                  className="inline-block mt-6 bg-[#C2410C] hover:bg-[#9a3412] text-white px-5 py-2.5 rounded font-barlow font-600 text-sm transition-colors duration-200"
                >
                  Get Free Quote
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
