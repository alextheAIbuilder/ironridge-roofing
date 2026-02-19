"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function InspectionForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    roofType: "",
    concern: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#C2410C] font-inter font-600 text-sm uppercase tracking-widest mb-3 block">
              Get Started
            </span>
            <h2 className="font-barlow font-800 text-4xl sm:text-5xl text-[#334155] mb-6">
              Schedule Your Free Roof Inspection
            </h2>
            <p className="font-inter text-gray-600 text-lg leading-relaxed mb-8">
              Our certified inspectors will assess your roof&apos;s condition, identify any issues, 
              and provide a detailed report — completely free, no obligation.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-10">
              {[
                { icon: "🔍", title: "Comprehensive Inspection", desc: "Full roof assessment with photo documentation" },
                { icon: "📊", title: "Detailed Report", desc: "Written report of all findings within 24 hours" },
                { icon: "💰", title: "Free, No Obligation", desc: "No pressure, no fees, just honest advice" },
                { icon: "⚡", title: "Quick Scheduling", desc: "Available within 24–48 hours of your request" },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-[#f8f7f5] rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-barlow font-700 text-[#334155]">{item.title}</div>
                    <div className="font-inter text-gray-500 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="bg-[#334155] rounded-xl p-6 text-white">
              <div className="font-barlow font-700 text-lg mb-4">Prefer to Call?</div>
              <div className="space-y-3">
                <a href="tel:+15550001234" className="flex items-center gap-3 hover:text-[#ea580c] transition-colors duration-200">
                  <span>📞</span>
                  <span className="font-inter">(555) 000-1234</span>
                </a>
                <div className="flex items-center gap-3 text-gray-300">
                  <span>🕐</span>
                  <span className="font-inter text-sm">Mon–Sat: 7am–7pm · 24/7 Emergency</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <span>📧</span>
                  <span className="font-inter text-sm">info@ironridgeroofing.com</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center p-12 bg-green-50 rounded-2xl border border-green-200">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="font-barlow font-800 text-2xl text-[#334155] mb-3">Request Received!</h3>
                  <p className="font-inter text-gray-600 leading-relaxed">
                    Thank you! We&apos;ll contact you within 2 hours to schedule your free inspection. 
                    Check your email for a confirmation.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#f8f7f5] rounded-2xl p-8 shadow-lg">
                <h3 className="font-barlow font-800 text-2xl text-[#334155] mb-6">
                  Free Inspection Request
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="font-inter text-sm font-600 text-gray-700 block mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="font-inter text-sm font-600 text-gray-700 block mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="font-inter text-sm font-600 text-gray-700 block mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-transparent"
                  />
                </div>
                <div className="mb-4">
                  <label className="font-inter text-sm font-600 text-gray-700 block mb-1.5">Property Address *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={form.address}
                    onChange={handleChange}
                    placeholder="123 Main St, City, State"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="font-inter text-sm font-600 text-gray-700 block mb-1.5">Current Roof Type</label>
                    <select
                      name="roofType"
                      value={form.roofType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-transparent"
                    >
                      <option value="">Select material</option>
                      <option>Asphalt Shingles</option>
                      <option>Metal</option>
                      <option>Tile</option>
                      <option>Flat/TPO</option>
                      <option>Unknown</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-inter text-sm font-600 text-gray-700 block mb-1.5">Primary Concern</label>
                    <select
                      name="concern"
                      value={form.concern}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-transparent"
                    >
                      <option value="">Select concern</option>
                      <option>Leak / Water Damage</option>
                      <option>Storm / Hail Damage</option>
                      <option>Age / General Inspection</option>
                      <option>Full Replacement Quote</option>
                      <option>Insurance Claim</option>
                    </select>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="font-inter text-sm font-600 text-gray-700 block mb-1.5">Additional Notes</label>
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any additional details about your roof or concerns..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-transparent resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#C2410C] hover:bg-[#9a3412] text-white py-4 rounded-xl font-barlow font-700 text-lg tracking-wide transition-all duration-200 hover:scale-[1.02] shadow-lg"
                >
                  🔍 Schedule My Free Inspection
                </button>
                <p className="font-inter text-gray-400 text-xs text-center mt-3">
                  We typically respond within 2 hours during business hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
