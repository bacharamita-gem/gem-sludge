export default function ModelsSection() {
  return (
    <section className="models w-full py-4 md:py-8 px-4 bg-[#FAF9F6]" id="models">
      <div className="max-w-5xl mx-auto">
        <div className="section-header reveal visible mb-10 text-center md:text-left">
          <div className="section-eyebrow flex items-center justify-center md:justify-start gap-3 text-sm font-semibold text-red-600 italic uppercase tracking-widest mb-3">
            <div className="section-eyebrow-line hidden md:block w-12 h-0.5 bg-red-600"></div>
            <span>Commercial Models</span>
          </div>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-bold leading-tight" style={{color: 'var(--ink, #111827)'}}>
            Own it. Or let us <em className="text-red-600 italic font-medium ">operate it.</em>
          </h2>
        </div>

        <div className="models-grid grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1: Capital Purchase */}
          <div className="model-card reveal visible bg-white rounded-none overflow-hidden shadow-xl shadow-black/5 border border-gray-100 flex flex-col">
            <div className="model-header bg-[#A63A3A] p-6 md:p-8 text-white">
              <div className="model-badge inline-block px-3 py-1 border border-white/50 rounded-none text-[10px] font-bold uppercase tracking-[0.15em] mb-4">
                Capital Purchase
              </div>
              <div className="model-name text-2xl md:text-3xl font-serif font-bold mb-2 leading-tight tracking-tight">
                Own the Asset.<br/>Own the Upside.
              </div>
              <div className="model-tag text-white/80 font-sans text-xs md:text-sm">
                Full capex · Maximum long-term ROI
              </div>
            </div>
            <div className="model-body p-6 md:p-8 flex-grow bg-white">
              <ul className="model-points flex flex-col">
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">Direct equipment purchase — FOB Kolkata</span>
                </li>
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">Payback typically 2–4 years from avoided hauling</span>
                </li>
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">1-year warranty + commissioning + training included</span>
                </li>
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">All co-product revenue belongs to your plant</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2: BOOT / OPEX Model */}
          <div className="model-card reveal visible bg-white rounded-none overflow-hidden shadow-xl shadow-black/5 border border-gray-100 flex flex-col">
            <div className="model-header bg-[#A63A3A] p-6 md:p-8 text-white">
              <div className="model-badge inline-block px-3 py-1 bg-[#D4A33B] text-gray-900 rounded-none text-[10px] font-bold uppercase tracking-[0.15em] mb-4">
                BOOT / OPEX Model
              </div>
              <div className="model-name text-2xl md:text-3xl font-serif font-bold mb-2 leading-tight tracking-tight">
                Zero Capex.<br/>Guaranteed Output.
              </div>
              <div className="model-tag text-white/80 font-sans text-xs md:text-sm">
                Build-Operate-Own-Transfer · via Revalox
              </div>
            </div>
            <div className="model-body p-6 md:p-8 flex-grow bg-white">
              <ul className="model-points flex flex-col">
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">Finance finance, installs, and operates the dryer</span>
                </li>
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">You pay per tonne of sludge dried — no capital outlay</span>
                </li>
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">A complete Drying-as-a-Service (DaaS) solution</span>
                </li>
                <li className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
                  <span className="text-[#A63A3A] mt-0.5 font-light">→</span>
                  <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">Asset transfers to client at end of contract</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
