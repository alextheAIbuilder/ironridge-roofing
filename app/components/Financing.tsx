"use client";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Same-As-Cash",
    rate: "0%",
    term: "18 months",
    badge: "Most Popular",
    badgeColor: "bg-[#C2410C]",
    highlight: true,
    features: [
      "No interest if paid in full",
      "18 months deferred interest",
      "Low monthly payments",
      "Quick 5-minute approval",
      "No prepayment penalty",
    ],
  },
  {
    name: "Extended Term",
    rate: "6.9%",
    term: "60 months",
    badge: "Flexible",
    badgeColor: "bg-slate-500",
    highlight: false,
    features: [
      "60-month fixed rate",
      "Low monthly payments",
      "Predictable budgeting",
      "No prepayment penalty",
      "Online account management",
    ],
  },
  {
    name: "Premium Finance",
    rate: "4.9%",
    term: "120 months",
    badge: "Best Rate",
    badgeColor: "bg-green-600",
    highlight: false,
    features: [
      "Lowest available rate",
      "Up to 10-year term",
      "For projects $15,000+",
      "Home equity rates",
      "Tax-deductible interest",
    ],
  },
];

export default function Financing() {
  return (
    <section id="financing" className="py-24 bg-[#f8f7f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C2410C] font-inter font-600 text-sm uppercase tracking-widest mb-3 block">
            Flexible Financing
          </span>
          <h2 className="font-barlow font-800 text-4xl sm:text-5xl text-[#334155] mb-4">
            A New Roof Without the Sticker Shock
          </h2>
          <p className="font-inter text-gray-600 text-lg max-w-2xl mx-auto">
            Protect your home now and pay over time. We offer financing options for every budget 
            with quick approvals and competitive rates.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`rounded-2xl p-8 shadow-lg relative ${
                plan.highlight
                  ? "bg-[#334155] ring-2 ring-[#C2410C] ring-offset-2"
                  : "bg-white"
              }`}
            >
              {/* Badge */}
              <span className={`absolute -top-3 left-6 ${plan.badgeColor} text-white text-xs font-barlow font-700 px-4 py-1 rounded-full uppercase tracking-wide`}>
                {plan.badge}
              </span>

              <div className="mb-6">
                <div className={`font-barlow font-900 text-5xl mb-1 ${plan.highlight ? "text-white" : "text-[#334155]"}`}>
                  {plan.rate}
                </div>
                <div className={`font-inter text-sm ${plan.highlight ? "text-gray-300" : "text-gray-500"}`}>
                  APR for {plan.term}
                </div>
                <div className={`font-barlow font-700 text-xl mt-2 ${plan.highlight ? "text-white" : "text-[#334155]"}`}>
                  {plan.name}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <span className="text-[#C2410C] font-700 mt-0.5">✓</span>
                    <span className={`font-inter text-sm ${plan.highlight ? "text-gray-300" : "text-gray-600"}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3 px-6 rounded-lg font-barlow font-700 text-sm transition-colors duration-200 ${
                  plan.highlight
                    ? "bg-[#C2410C] hover:bg-[#9a3412] text-white"
                    : "bg-[#334155] hover:bg-[#1e2d3d] text-white"
                }`}
              >
                Apply Now — 5 Min
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-center md:text-left">
            <h3 className="font-barlow font-800 text-2xl text-[#334155] mb-2">Not sure which option is right for you?</h3>
            <p className="font-inter text-gray-600">Our financing specialists will help you find the best plan for your project and budget.</p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 bg-[#C2410C] hover:bg-[#9a3412] text-white px-8 py-4 rounded-xl font-barlow font-700 text-base transition-colors duration-200"
          >
            Speak With a Specialist
          </a>
        </motion.div>
      </div>
    </section>
  );
}
