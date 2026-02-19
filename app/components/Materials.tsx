"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const materials = [
  {
    id: "asphalt",
    name: "Asphalt Shingles",
    emoji: "🏘️",
    price: "$",
    lifespan: "20–30 years",
    warranty: "Up to 25 years",
    maintenance: "Low",
    bestFor: "Residential",
    pros: ["Most affordable", "Easy installation", "Wide color selection", "Good wind resistance", "Easy to repair"],
    cons: ["Shorter lifespan vs others", "Less eco-friendly", "Can crack in extreme cold"],
    description: "The most popular roofing material in North America. Asphalt shingles offer excellent value, durability, and a wide variety of styles and colors to complement any home.",
    color: "bg-blue-50 border-blue-200",
    active: "bg-[#334155] text-white",
  },
  {
    id: "metal",
    name: "Metal Roofing",
    emoji: "⚡",
    price: "$$$",
    lifespan: "40–70 years",
    warranty: "Up to 50 years",
    maintenance: "Very Low",
    bestFor: "All climates",
    pros: ["Extremely durable", "Energy efficient", "Fire resistant", "Eco-friendly", "Low maintenance"],
    cons: ["Higher upfront cost", "Can be noisy in rain", "Expansion & contraction"],
    description: "Premium long-term investment. Metal roofs can last 2–3x longer than asphalt, withstand extreme weather, and reflect solar heat to reduce cooling costs by up to 25%.",
    color: "bg-gray-50 border-gray-200",
    active: "bg-[#334155] text-white",
  },
  {
    id: "tile",
    name: "Tile Roofing",
    emoji: "🏛️",
    price: "$$$$",
    lifespan: "50–100 years",
    warranty: "Up to Lifetime",
    maintenance: "Low",
    bestFor: "Warm climates",
    pros: ["Century-long lifespan", "Beautiful aesthetic", "Fire resistant", "Wind resistant", "Low maintenance"],
    cons: ["Heavy — needs strong structure", "Highest cost", "Specialized repair"],
    description: "The ultimate in roofing longevity and beauty. Clay and concrete tiles are common on Mediterranean, Spanish, and mission-style homes, offering unmatched durability.",
    color: "bg-orange-50 border-orange-200",
    active: "bg-[#334155] text-white",
  },
  {
    id: "flat",
    name: "Flat / Low-Slope",
    emoji: "🏢",
    price: "$$",
    lifespan: "20–50 years",
    warranty: "Up to 30 years",
    maintenance: "Moderate",
    bestFor: "Commercial",
    pros: ["Cost effective for large areas", "Easy HVAC access", "Space utilization", "Modern aesthetic", "Easy inspection"],
    cons: ["Requires regular maintenance", "Drainage important", "Limited to low-slope use"],
    description: "Ideal for commercial and modern residential builds. Options include TPO, EPDM, modified bitumen, and built-up roofing systems, each with specific performance benefits.",
    color: "bg-green-50 border-green-200",
    active: "bg-[#334155] text-white",
  },
];

export default function Materials() {
  const [active, setActive] = useState(0);
  const mat = materials[active];

  return (
    <section id="materials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C2410C] font-inter font-600 text-sm uppercase tracking-widest mb-3 block">
            Choose Your Material
          </span>
          <h2 className="font-barlow font-800 text-4xl sm:text-5xl text-[#334155] mb-4">
            Roofing Material Options
          </h2>
          <p className="font-inter text-gray-600 text-lg max-w-2xl mx-auto">
            Compare our available materials to find the perfect fit for your home, climate, and budget.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {materials.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-barlow font-600 text-sm transition-all duration-200 border-2 ${
                active === i
                  ? "bg-[#334155] text-white border-[#334155] shadow-lg"
                  : "bg-white text-[#334155] border-gray-200 hover:border-[#334155]"
              }`}
            >
              <span>{m.emoji}</span>
              {m.name}
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-[#f8f7f5] rounded-2xl p-8 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl">{mat.emoji}</span>
                  <div>
                    <h3 className="font-barlow font-800 text-2xl text-[#334155]">{mat.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[#C2410C] font-inter font-700 text-lg">{mat.price}</span>
                      <span className="text-gray-400 font-inter text-sm">cost range</span>
                    </div>
                  </div>
                </div>
                <p className="font-inter text-gray-600 leading-relaxed mb-8">{mat.description}</p>
                
                {/* Quick stats */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Lifespan", value: mat.lifespan },
                    { label: "Warranty", value: mat.warranty },
                    { label: "Maintenance", value: mat.maintenance },
                    { label: "Best For", value: mat.bestFor },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="font-inter text-xs text-gray-400 uppercase tracking-widest mb-1">{stat.label}</div>
                      <div className="font-barlow font-700 text-[#334155]">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-barlow font-700 text-[#334155] mb-4 flex items-center gap-2">
                    <span className="text-green-500">✓</span> Advantages
                  </h4>
                  <ul className="space-y-2">
                    {mat.pros.map((p) => (
                      <li key={p} className="flex items-center gap-3 font-inter text-gray-600 text-sm">
                        <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-barlow font-700 text-[#334155] mb-4 flex items-center gap-2">
                    <span className="text-red-400">⚠</span> Considerations
                  </h4>
                  <ul className="space-y-2">
                    {mat.cons.map((c) => (
                      <li key={c} className="flex items-center gap-3 font-inter text-gray-600 text-sm">
                        <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs flex-shrink-0">!</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#contact"
                  className="inline-block bg-[#C2410C] hover:bg-[#9a3412] text-white px-8 py-3 rounded-lg font-barlow font-700 text-sm transition-colors duration-200 mt-4"
                >
                  Get a Quote for {mat.name}
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
