"use client";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Free Damage Inspection",
    desc: "Our certified inspector evaluates your roof and documents all storm or hail damage with photos and a detailed report.",
    icon: "🔍",
  },
  {
    num: "02",
    title: "We Meet Your Adjuster",
    desc: "We meet with your insurance adjuster on-site to ensure all damage is properly documented and accounted for in your claim.",
    icon: "🤝",
  },
  {
    num: "03",
    title: "Claim Filing Assistance",
    desc: "Our team helps you navigate the paperwork and ensures your claim is submitted correctly for maximum coverage.",
    icon: "📋",
  },
  {
    num: "04",
    title: "Expert Repair & Rebuild",
    desc: "Once approved, we begin work immediately, completing your roof to manufacturer specs and code requirements.",
    icon: "🔨",
  },
];

const insurers = ["State Farm", "Allstate", "GEICO", "Progressive", "Farmers", "Liberty Mutual", "USAA", "Nationwide"];

export default function Insurance() {
  return (
    <section id="insurance" className="py-24 bg-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#C2410C] font-inter font-600 text-sm uppercase tracking-widest mb-3 block">
              Insurance Claims
            </span>
            <h2 className="font-barlow font-800 text-4xl sm:text-5xl text-white mb-6">
              We Handle Your Insurance Claim
              <span className="text-[#ea580c]"> From Start to Finish</span>
            </h2>
            <p className="font-inter text-gray-300 text-lg leading-relaxed mb-8">
              Navigating insurance claims can be overwhelming. Our dedicated claims team has helped 
              thousands of homeowners get the maximum coverage they deserve. We know exactly what 
              adjusters look for — and how to make sure nothing is missed.
            </p>
            <div className="bg-white/10 border border-white/20 rounded-xl p-6 mb-8">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-3xl">💰</span>
                <div>
                  <div className="font-barlow font-700 text-white text-xl">Average Claim Value</div>
                  <div className="font-barlow font-900 text-[#ea580c] text-3xl">$12,400</div>
                </div>
              </div>
              <p className="font-inter text-gray-400 text-sm">
                Homeowners we help receive an average of 40% more than their initial insurance offer.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-block bg-[#C2410C] hover:bg-[#9a3412] text-white px-8 py-4 rounded-xl font-barlow font-700 text-lg transition-colors duration-200"
            >
              Get a Free Insurance Inspection
            </a>
          </motion.div>

          {/* Right */}
          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-[#C2410C] rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-xl">{step.icon}</span>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[#C2410C] font-inter font-700 text-xs">{step.num}</span>
                    <h3 className="font-barlow font-700 text-white text-lg">{step.title}</h3>
                  </div>
                  <p className="font-inter text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Insurers */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-white/20"
        >
          <p className="font-inter text-gray-400 text-center text-sm uppercase tracking-widest mb-6">
            We work with all major insurance providers
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {insurers.map((ins) => (
              <div
                key={ins}
                className="bg-white/10 border border-white/20 text-white font-inter font-500 text-sm px-5 py-2.5 rounded-full hover:bg-white/20 transition-colors duration-200"
              >
                {ins}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
