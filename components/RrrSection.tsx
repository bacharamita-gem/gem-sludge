export default function RrrSection() {
  return (
    <section className="rrr w-full flex flex-col md:flex-row border-y border-[#F0E5DE]">
      {/* Item 1 */}
      <div className="rrr-item group cursor-pointer relative flex-1 px-6 p-3 md:px-10 bg-white hover:bg-[#B03030] transition-colors duration-300 border-b md:border-b-0 md:border-r border-[#F0E5DE] overflow-hidden">
        <div className="relative flex items-center justify-between mb-4 md:mb-2 h-15 lg:h-12">
          <div className="rrr-word text-[2rem] lg:text-[2rem] font-serif font-black text-[#B03030] group-hover:text-white transition-colors duration-300 tracking-tight relative z-10">Reduce.</div>
          <div className="rrr-num absolute right-[-1rem] md:right-0 top-1/2 -translate-y-1/2 text-[5rem] lg:text-[8rem] font-serif font-bold text-[#EBE0D5] group-hover:text-white/20 transition-colors duration-300 leading-none pointer-events-none select-none">01</div>
        </div>
        <p className="rrr-body text-gray-600 group-hover:text-white/90 transition-colors duration-300 text-base lg:text-l leading-relaxed relative z-10 max-w-[95%]"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
          Drop moisture content from <strong className="text-[#B03030] group-hover:text-white transition-colors duration-300 font-bold">80% to 10–20%</strong>.<br className="hidden lg:block"/> Volume shrinks 5–10×. Hauling cost falls 60–<br className="hidden lg:block"/>75%.
        </p>
      </div>

      {/* Item 2 */}
      <div className="rrr-item group cursor-pointer relative flex-1 px-6 p-3 md:px-10 bg-white hover:bg-[#B03030] transition-colors duration-300 border-b md:border-b-0 md:border-r border-[#F0E5DE] overflow-hidden">
        <div className="relative flex items-center justify-between mb-4 md:mb-2 h-15 lg:h-12">
          <div className="rrr-word text-[2rem] lg:text-[2rem] font-serif font-black text-[#C19B14] group-hover:text-white transition-colors duration-300 tracking-tight relative z-10">Reuse.</div>
          <div className="rrr-num absolute right-[-1rem] md:right-0 top-1/2 -translate-y-1/2 text-[5rem] lg:text-[8rem] font-serif font-bold text-[#EBE0D5] group-hover:text-white/20 transition-colors duration-300 leading-none pointer-events-none select-none">02</div>
        </div>
        <p className="rrr-body text-gray-600 group-hover:text-white/90 transition-colors duration-300 text-base lg:text-l leading-relaxed relative z-10 max-w-[95%]"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
          Dried biosolids become <strong className="text-[#B03030] group-hover:text-white transition-colors duration-300 font-bold">soil amendment,</strong><br className="hidden lg:block"/> <strong className="text-[#B03030] group-hover:text-white transition-colors duration-300 font-bold">biomass fuel, or compost feedstock</strong>. Liability<br className="hidden lg:block"/> becomes a product.
        </p>
      </div>

      {/* Item 3 */}
      <div className="rrr-item group cursor-pointer relative flex-1 px-6 p-3 md:px-10 bg-white hover:bg-[#B03030] transition-colors duration-300 border-b md:border-b-0 md:border-r border-[#F0E5DE] overflow-hidden">
        <div className="relative flex items-center justify-between mb-4 md:mb-2 h-15 lg:h-12">
          <div className="rrr-word text-[2rem] lg:text-[2rem] font-serif font-black text-[#C19B14] group-hover:text-white transition-colors duration-300 tracking-tight relative z-10">Revalue.</div>
          <div className="rrr-num absolute right-[-1rem] md:right-0 top-1/2 -translate-y-1/2 text-[5rem] lg:text-[8rem] font-serif font-bold text-[#EBE0D5] group-hover:text-white/20 transition-colors duration-300 leading-none pointer-events-none select-none">03</div>
        </div>
        <p className="rrr-body text-gray-600 group-hover:text-white/90 transition-colors duration-300 text-base lg:text-l leading-relaxed relative z-10 max-w-[95%]"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
          What was a cost center becomes a <strong className="text-[#B03030] group-hover:text-white transition-colors duration-300 font-bold">revenue</strong><br className="hidden lg:block"/> <strong className="text-[#B03030] group-hover:text-white transition-colors duration-300 font-bold">line</strong>. ESG targets get a measurable story.
        </p>
      </div>
    </section>
  );
}
