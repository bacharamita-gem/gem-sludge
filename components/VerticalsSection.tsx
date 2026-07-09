const verticalsData = [
  {
    icon: "🏭",
    name: "Municipal WWTP & Biosolids",
    desc: "Volume reduction for landfill cost avoidance.",
    payback: "Payback: 2–4 Years",
    image: "/hero/gemdryer.jpeg",
  },
  {
    icon: "🌾",
    name: "Food & Beverage Processing",
    desc: "Spent grain, brewery sludge converted to animal feed.",
    payback: "Payback: 2–3 Years",
    image: "/hero/gemdryer.jpeg",
  },
  {
    icon: "⚗️",
    name: "Chemical & Specialty Chemicals",
    desc: "Filtercake moisture reduction for stable handling.",
    payback: "Payback: 2–3 Years",
    image: "/hero/gemdryer.jpeg",
  },
  {
    icon: "📄",
    name: "Pulp, Paper & Textile",
    desc: "ETP sludge drying. Live references in India.",
    payback: "Payback: 1– Years",
    image: "/hero/gemdryer.jpeg",
  },
  {
    icon: "💊",
    name: "Pharmaceuticals",
    desc: "Closed-system drum dryers for ETP sludge.",
    payback: "Payback: Custom",
    image: "/hero/gemdryer.jpeg",
  },
  {
    icon: "⛏️",
    name: "Metals, Mining & Biomass",
    desc: "Iron ETP sludge, tailings, agro-waste.",
    payback: "Payback: 2–3 Years",
    image: "/hero/gemdryer.jpeg",
  },
];

export default function VerticalsSection() {
  return (
    <section
      className="w-full py-5 md:py-8 px-4 bg-gray-50 border-t border-gray-100"
      id="verticals"
     >
      <div className="max-w-7xl mx-auto">
        <div className="section-header reveal visible mb-8 text-center md:text-left">
          <div className="section-eyebrow flex items-center justify-center md:justify-start gap-3 text-sm font-semibold text-red-600 italic uppercase tracking-widest mb-4">
            <div className="section-eyebrow-line hidden md:block w-12 h-0.5 bg-red-600"></div>
            <span>Industries We Serve</span>
          </div>
          <h2
            className="section-title text-3xl md:text-4xl font-bold leading-tight"
            style={{ color: "var(--ink, #111827)" }}
          >
            If it has water in it,
            <br />
            <em className="text-red-600 italic font-medium ">
              we've dried it.
            </em>
          </h2>
        </div>

        <div className=" grid grid-cols-2 md:grid-cols-3 gap-2 lg:gap-4">
          {verticalsData.map((item, index) => (
            <div
              key={index}
              className="relative bg-white hover:bg-[#B03030] p-4 md:p-6 rounded-none shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 group flex flex-col overflow-hidden min-h-[250px]"
             >
              {/* Animating Image: Starts as thumbnail, expands to full BG */}
              <div className="absolute left-4 top-4 md:left-6 md:top-6 w-16 h-16 z-0 border-2 border-gray-100 bg-gray-50 flex items-center justify-center text-3xl transition-colors duration-300 group-hover:bg-white/20 group-hover:border-white/30">
              {item.icon}
              </div>

              {/* Content layer */}
              <div className="relative z-10 flex flex-col h-full pointer-events-none">
                <div className="flex justify-between items-start mb-6 pointer-events-auto">
                  {/* Invisible placeholder to maintain layout space for the thumbnail */}
                  <div className="w-16 h-16 shrink-0"></div>

                  <div className="text-xs font-bold uppercase bg-gray-100 text-gray-800 group-hover:bg-white/20 group-hover:text-white transition-colors duration-300 inline-block px-3 py-1.5 rounded-none"
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                    {item.payback}
                  </div>
                </div>

                <div className="text-sm md:text-xl font-bold group-hover:text-white transition-colors duration-300 mb-2 italic pointer-events-auto">
                  {item.name}
                </div>

                <div className="text-sm md:text-base group-hover:text-white/90 transition-colors duration-300 text-gray-600 leading-relaxed pointer-events-auto"
                 style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
