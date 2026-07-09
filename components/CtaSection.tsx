import Link from "next/link";

export default function CtaSection() {
  return (
    <section
      className="cta-section relative w-full py-4 md:py-6 px-4 bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: "url('/hero/web-banner-GEM.png')" }}
    >
      {/* Overlay to ensure text readability against the image */}
      {/* <div className="absolute inset-0 bg-[#A63A3A]/70"></div> */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/99 to-black/00"></div>
      <div className="relative z-10 max-w-7xl mx-auto text-left reveal visible">
        <div className="cta-inner">
          <h2 className="cta-title text-3xl md:text-4xl lg:text-5xl font-bold  leading-tight mb-4">
            Your sludge
            <br />
            is {" "}
<em className="font-bold italic  decoration-2 underline-offset-4">
  <span className="text-white">NOT a </span>
  <span className="text-[#A63A3A]">problem.</span>
</em>
<br />
<span>
  It's an <span className="text-[#A63A3A]">asset.</span>
</span>
          </h2>
          <p className="cta-sub text-base md:text-lg text-white/90 mb-6 max-w-2xl leading-relaxed">
             
          </p>
          <div className="cta-actions flex flex-col items-start gap-4">
            {/* <a
              href="#contact"
              className="btn-white inline-block bg-white text-[#A63A3A] font-bold px-6 py-3 rounded-none hover:bg-gray-100 transition-colors shadow-lg uppercase tracking-wider text-sm"
            >
              Book a Discovery Call
            </a> */}
            <span className="cta-contact text-xs md:text-sm text-white/80 mt-2">
              {" "}
              <a
                href="mailto:sg@gemdryers.com"
                className="text-white hover:underline underline-offset-2 font-semibold"
              >
                
              </a>{" "}
              &nbsp;&nbsp;{" "}
              <a
                href="tel:+919831173874"
                className="text-white hover:underline underline-offset-2 font-semibold"
              >
                
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
