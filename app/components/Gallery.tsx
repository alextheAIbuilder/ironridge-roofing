"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  { id: 1, title: "Colonial Estate Re-Roof", location: "Riverside Heights", material: "Asphalt", type: "Residential", color: "from-slate-700 to-slate-900", icon: "🏠" },
  { id: 2, title: "Commercial Warehouse", location: "Industrial District", material: "TPO Flat", type: "Commercial", color: "from-blue-800 to-blue-950", icon: "🏢" },
  { id: 3, title: "Tudor-Style Home", location: "Oak Meadows", material: "Metal", type: "Residential", color: "from-zinc-600 to-zinc-800", icon: "🏡" },
  { id: 4, title: "Storm Damage Repair", location: "Elmwood Park", material: "Asphalt", type: "Storm", color: "from-orange-700 to-orange-900", icon: "⛈️" },
  { id: 5, title: "Mediterranean Villa", location: "Sunridge Hills", material: "Clay Tile", type: "Residential", color: "from-amber-700 to-amber-900", icon: "🏛️" },
  { id: 6, title: "Office Complex", location: "Business Center", material: "EPDM", type: "Commercial", color: "from-gray-700 to-gray-900", icon: "🏗️" },
  { id: 7, title: "Modern Farmhouse", location: "Prairie View", material: "Metal", type: "Residential", color: "from-slate-600 to-slate-800", icon: "🏘️" },
  { id: 8, title: "Retail Center", location: "Westgate Mall", material: "Modified Bitumen", type: "Commercial", color: "from-stone-700 to-stone-900", icon: "🏪" },
  { id: 9, title: "Insurance Claim — Hail", location: "North Valley", material: "Asphalt", type: "Storm", color: "from-red-700 to-red-900", icon: "🌨️" },
];

const filters = ["All", "Residential", "Commercial", "Storm"];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter(
    (p) => activeFilter === "All" || p.type === activeFilter
  );

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#C2410C] font-inter font-600 text-sm uppercase tracking-widest mb-3 block">
            Our Work
          </span>
          <h2 className="font-barlow font-800 text-4xl sm:text-5xl text-[#334155] mb-4">
            Project Gallery
          </h2>
          <p className="font-inter text-gray-600 text-lg max-w-2xl mx-auto">
            Browse completed projects from residential re-roofs to commercial installations and storm damage restorations.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-6 py-2.5 rounded-full font-barlow font-600 text-sm transition-all duration-200 ${
                activeFilter === f
                  ? "bg-[#334155] text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Image placeholder with gradient */}
              <div className={`h-56 bg-gradient-to-br ${project.color} flex items-center justify-center relative`}>
                <span className="text-6xl">{project.icon}</span>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-barlow font-700 text-sm border border-white px-4 py-2 rounded">
                    View Project
                  </span>
                </div>
                {/* Material badge */}
                <div className="absolute top-3 right-3">
                  <span className="bg-[#C2410C] text-white text-xs font-inter font-600 px-2.5 py-1 rounded-full">
                    {project.material}
                  </span>
                </div>
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-barlow font-700 text-[#334155] mb-1">{project.title}</h3>
                <p className="font-inter text-gray-500 text-sm flex items-center gap-1">
                  <span>📍</span> {project.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="font-inter text-gray-500 mb-4">Want to see more? We have hundreds of completed projects.</p>
          <a
            href="#contact"
            className="inline-block bg-[#334155] hover:bg-[#1e2d3d] text-white px-8 py-3 rounded-lg font-barlow font-700 transition-colors duration-200"
          >
            Request Project References
          </a>
        </motion.div>
      </div>
    </section>
  );
}
