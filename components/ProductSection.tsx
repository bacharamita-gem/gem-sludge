export default function ProductSection() {
  return (
    <section
      id="technology"
      className="product relative w-full py-4 md:py-8 px-4 border-t border-gray-100 overflow-hidden"
    >
      {/* Section Background */}

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="section-header reveal visible mb-8 md:mb-8 text-center md:text-center">
          <div className="section-eyebrow flex items-center justify-center md:justify-center gap-3 text-xs md:text-sm font-semibold text-red-600 italic uppercase tracking-widest mb-3">
            <div className="section-eyebrow-line hidden md:block w-10 h-0.5 bg-red-600"></div>
            <span>The Beltotherm Technology</span>
            <div className="section-eyebrow-line hidden md:block w-10 h-0.5 bg-red-600"></div>
          </div>
          <h2
            className="section-title text-2xl md:text-3xl lg:text-4xl font-bold leading-tight"
            style={{ color: "var(--ink, #111827)" }}
          >
            Belt dryers built for{" "}
            <em className="text-red-600 italic font-medium ">24/7</em>
            <br />
            industrial sludge operation.
          </h2>
        </div>

        <div className="product-grid grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          {/* left section: Image */}
          <div
            className="reveal visible w-full min-h-[300px] md:min-h-[400px] lg:h-full rounded-none bg-cover bg-center shadow-lg relative overflow-hidden border border-gray-100"
            style={{ backgroundImage: "url('/hero/GSPL--Bio.png')" }}
          ></div>

          {/* right section: Table */}
          <div className="reveal visible relative rounded-none overflow-hidden shadow-2xl flex items-center justify-center bg-white/40 backdrop-blur-md border border-white/50 lg:h-full">
            {/* Table Container */}
            <div className="spec-table relative z-10 w-full lg:h-full rounded-none border border-white/20 overflow-hidden shadow-2xl bg-white/60">
              <div className="spec-table-header bg-gray-900/95 text-white font-bold px-4 py-3 text-sm md:text-base border-b border-gray-800">
                Technical Specifications — Belt Dryer
              </div>
              <div className="flex flex-col divide-y divide-gray-200/60 lg:h-[calc(100%-48px)] justify-between">
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Capacity Range
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    10–100 TPD
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Input Moisture
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    40–85% (wet basis)
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Output Moisture
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    &lt;3–25%
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Heat Source
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    Electric / Oil / Steam / Gas / Flue Gas / Thermic Fluid
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Belt Material
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    SS 304 / Woven Wire
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Operating Mode
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    Continuous 24/7
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Control System
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    PLC + HMI / Manual
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Typical Payback
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    1–3 Years
                  </span>
                </div>
                <div className="spec-row flex justify-between items-center px-4 py-2 md:py-3 hover:bg-white/80 transition-colors border-b-0">
                  <span className="spec-key text-xs md:text-sm text-gray-700 font-medium">
                    Installations
                  </span>
                  <span className="spec-val text-xs md:text-sm font-semibold text-gray-900 text-right">
                    112+ Global Delivered
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Text Features */}
        <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="product-feature reveal visible flex gap-4 items-start bg-white/60 backdrop-blur-md p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="product-feature-icon text-2xl md:text-3xl shrink-0 mt-1">
              ⚙️
            </div>
            <div>
              <div className="product-feature-title text-base md:text-lg font-bold text-gray-900 mb-1">
                Continuous Operation
              </div>
              <div className="product-feature-body text-xs md:text-sm text-gray-600 leading-relaxed">
                Not batch. Engineered for continuous 24/7 operation.
              </div>
            </div>
          </div>
          <div className="product-feature reveal visible flex gap-4 items-start bg-white/60 backdrop-blur-md p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="product-feature-icon text-2xl md:text-3xl shrink-0 mt-1">
              🌡️
            </div>
            <div>
              <div className="product-feature-title text-base md:text-lg font-bold text-gray-900 mb-1">
                Multi-Zone Temperature Control
              </div>
              <div className="product-feature-body text-xs md:text-sm text-gray-600 leading-relaxed">
                Independent heating zones with PID control.
              </div>
            </div>
          </div>
          <div className="product-feature reveal visible flex gap-4 items-start bg-white/60 backdrop-blur-md p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="product-feature-icon text-2xl md:text-3xl shrink-0 mt-1">
              ⚡
            </div>
            <div>
              <div className="product-feature-title text-base md:text-lg font-bold text-gray-900 mb-1">
                Any Heat Source
              </div>
              <div className="product-feature-body text-xs md:text-sm text-gray-600 leading-relaxed">
                Steam, gas, thermic fluid, electricity, or waste flue gas.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
