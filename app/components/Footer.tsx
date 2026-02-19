import React from "react";

const services = [
  "Roof Replacement",
  "Roof Repair",
  "Storm Damage",
  "Commercial Roofing",
  "Gutter Systems",
  "Insurance Claims",
];

const materials = [
  "Asphalt Shingles",
  "Metal Roofing",
  "Tile Roofing",
  "Flat / TPO",
  "EPDM",
  "Modified Bitumen",
];

export default function Footer() {
  return (
    <footer className="bg-[#1e2d3d] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#C2410C] rounded flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div>
                <div className="font-barlow font-800 text-xl">IRONRIDGE</div>
                <div className="text-[#C2410C] text-xs tracking-widest uppercase font-inter">Roofing</div>
              </div>
            </div>
            <p className="font-inter text-gray-400 text-sm leading-relaxed mb-6">
              Professional roofing contractor serving the greater metro area for over 25 years. 
              Licensed, insured, and backed by a satisfaction guarantee.
            </p>
            <div className="space-y-2">
              <a href="tel:+15550001234" className="flex items-center gap-2 text-gray-300 hover:text-white font-inter text-sm transition-colors duration-200">
                <span>📞</span> (555) 000-1234
              </a>
              <div className="flex items-center gap-2 text-gray-400 font-inter text-sm">
                <span>📧</span> info@ironridgeroofing.com
              </div>
              <div className="flex items-center gap-2 text-gray-400 font-inter text-sm">
                <span>📍</span> Serving Greater Metro Area
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-barlow font-700 text-white text-lg mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="font-inter text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-[#C2410C] text-xs">→</span>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials */}
          <div>
            <h4 className="font-barlow font-700 text-white text-lg mb-5">Materials</h4>
            <ul className="space-y-3">
              {materials.map((m) => (
                <li key={m}>
                  <a href="#materials" className="font-inter text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-[#C2410C] text-xs">→</span>
                    {m}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust / Certifications */}
          <div>
            <h4 className="font-barlow font-700 text-white text-lg mb-5">Why Choose Us</h4>
            <div className="space-y-3">
              {[
                "✓ Licensed & Fully Insured",
                "✓ 25-Year Workmanship Warranty",
                "✓ GAF Certified Contractor",
                "✓ BBB Accredited — A+ Rating",
                "✓ 5,000+ Completed Projects",
                "✓ 24/7 Emergency Service",
              ].map((item) => (
                <div key={item} className="font-inter text-gray-400 text-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-inter text-gray-500 text-sm">
            © {new Date().getFullYear()} IronRidge Roofing. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((link) => (
              <a key={link} href="#" className="font-inter text-gray-500 hover:text-white text-sm transition-colors duration-200">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
