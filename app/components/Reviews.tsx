"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Michael T.",
    location: "Riverside Heights",
    stars: 5,
    date: "3 weeks ago",
    text: "IronRidge replaced our entire roof after a major hailstorm. They handled the entire insurance process and we paid almost nothing out of pocket. The crew was professional, quick, and cleaned up perfectly. Highly recommend!",
    service: "Storm Damage / Insurance Claim",
    platform: "Google",
  },
  {
    name: "Sarah & Jim W.",
    location: "Oak Meadows",
    stars: 5,
    date: "1 month ago",
    text: "We got 5 quotes for a full roof replacement. IronRidge was competitively priced and their rep actually took time to educate us on material choices. The crew showed up on time, finished in 2 days, and the result is gorgeous.",
    service: "Full Roof Replacement",
    platform: "Google",
  },
  {
    name: "David K.",
    location: "Sunridge Hills",
    stars: 5,
    date: "2 months ago",
    text: "Fast, professional, and honest. I had a persistent leak that two other contractors couldn't fix. IronRidge found the problem in 20 minutes and had it resolved the next morning. Fair pricing and excellent communication.",
    service: "Leak Repair",
    platform: "Yelp",
  },
  {
    name: "Patricia M.",
    location: "Prairie View",
    stars: 5,
    date: "2 months ago",
    text: "The 0% financing made this so easy. We needed a new roof but were worried about the cost. IronRidge set us up with 18 months no interest and we'll have it paid off before we even start accruing interest. Amazing!",
    service: "Roof Replacement + Financing",
    platform: "Google",
  },
  {
    name: "Robert C.",
    location: "Business District",
    stars: 5,
    date: "3 months ago",
    text: "Hired IronRidge for our warehouse roof — 40,000 sq ft of TPO. They came in under budget, completed ahead of schedule, and minimal disruption to our operations. We now have them on a maintenance contract.",
    service: "Commercial Roofing",
    platform: "Google",
  },
  {
    name: "Linda & Tom H.",
    location: "Elmwood Park",
    stars: 5,
    date: "3 months ago",
    text: "From the initial inspection to the final walkthrough, everything was seamless. They discovered additional damage during tear-off and updated our insurance claim on the spot. Genuinely a company you can trust.",
    service: "Roof Replacement + Insurance",
    platform: "BBB",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? "text-yellow-400" : "text-gray-300"}>★</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#f8f7f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C2410C] font-inter font-600 text-sm uppercase tracking-widest mb-3 block">
            What Homeowners Say
          </span>
          <h2 className="font-barlow font-800 text-4xl sm:text-5xl text-[#334155] mb-4">
            Trusted by Thousands
          </h2>
          {/* Aggregate rating */}
          <div className="flex items-center justify-center gap-3 mt-4 mb-4">
            <div className="flex gap-1 text-2xl text-yellow-400">★★★★★</div>
            <span className="font-barlow font-800 text-3xl text-[#334155]">4.9</span>
            <span className="font-inter text-gray-500">/ 5.0 · 847 Reviews</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {["Google: 4.9★", "Yelp: 4.8★", "BBB: A+", "Angi: 4.9★"].map((r) => (
              <span key={r} className="bg-white border border-gray-200 px-4 py-1.5 rounded-full font-inter text-sm text-gray-700 shadow-sm">
                {r}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <Stars count={review.stars} />
                <span className="text-gray-400 font-inter text-xs">{review.date}</span>
              </div>
              <p className="font-inter text-gray-700 text-sm leading-relaxed mb-4 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <div>
                  <div className="font-barlow font-700 text-[#334155] text-sm">{review.name}</div>
                  <div className="font-inter text-gray-400 text-xs">{review.location}</div>
                </div>
                <div className="text-right">
                  <div className="text-[#C2410C] font-inter text-xs font-600">{review.service}</div>
                  <div className="text-gray-400 font-inter text-xs">via {review.platform}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
