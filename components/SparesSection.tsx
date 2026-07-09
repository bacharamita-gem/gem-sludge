export default function SparesSection() {
  return (
    <section className="w-full py-12 md:py-20 px-4 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Image */}
          <div className="lg:w-1/2 w-full relative">
            <div className="absolute inset-0 bg-red-600 translate-x-3 translate-y-3 md:translate-x-4 md:translate-y-4"></div>
            <img
              src="/hero/Spare_parts.jpg"
              alt="GEM Spare Parts"
              className="w-full h-auto shadow-xl relative z-10 border border-gray-200"
            />
          </div>

          {/* Content */}
          <div className="lg:w-1/2 w-full flex flex-col gap-6">
            <div className="section-eyebrow flex items-center justify-start gap-3 text-sm font-semibold text-red-600 italic uppercase tracking-widest">
              <div className="w-10 h-0.5 bg-red-600"></div>
              <span>Spares & Support</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Our band dryer consists of various products and{" "}
              <span className="text-red-600 italic">spare parts</span>{" "}
              including:
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-800 font-medium my-2">
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Stainless steel apron
                dryer
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Chain links
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Silicone rubber gaskets
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Travelling guards
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Perforated apron trays
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Nylon brushes
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Steam coil/heat
                exchangers
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600">✓</span> Apron conveyor plates
              </li>
            </ul>

            <p className="text-gray-700 leading-relaxed text-sm md:text-base">
              All important spares are available in stock or can be made on
              urgent basis. Service and Support is available from us and from
              our partners in represented countries.
              <br />
              <br />
              We are a reputed apron dryer manufacturer/continuous tray dryer
              (continuous belt dryer) manufacturer in India with satisfied
              clients across several industry verticals and several countries.
              Our company is hailed as the best mesh belt dryer manufacturer and
              our Economical and Efficient dryers are suitable for food, pet
              food, chemical, fibre and pigments. We will provide you with your
              specific Industrial Drying Solution for your application as per
              the customised length and width of the dryer suited to your
              requirement.
            </p>

            <div className="bg-white p-5 border border-gray-200 shadow-sm mt-2">
              <p className="font-bold text-gray-900 border-l-4 border-red-600 pl-4 py-1">
                Lab Model is available for trials. To Schedule or Demo or to
                Visit our Factory, you may kindly{" "}
                <a
                  href="#contact"
                  className="text-red-600 hover:text-red-700 hover:underline transition-colors"
                >
                  contact us
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
