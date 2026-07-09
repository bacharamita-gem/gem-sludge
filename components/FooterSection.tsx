"use client";

import React from "react";

export default function FooterSection() {
  return (
    <footer
      className="bg-[#262420] text-gray-400 py-4 md:py-4 border-t border-[#33312C]"
      id="footer"
      style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-8">
          {/* Brand Col */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-block cursor-pointer"
            >
              <img
                src="/logo/gem_logo.png"
                alt="GEM Drytech Systems"
                className="h-10 md:h-16 w-auto mb-3"
              />
            </a>
            <div
              className="text-3xl md:text-4xl font-bold text-[#B92E28] mb-2"
              style={{ fontFamily: "var(--font-playfair-display), sans-serif" }}>
            
              </div>

              <div className="text-[10px] md:text-[11px] font-bold text-[#A57C26] uppercase tracking-[0.2em] mb-6">
               
              </div>
            <p className="text-sm md:text-[15px] leading-relaxed text-[#BCB0A4] mb-8 max-w-md">
              Turning sludge from a disposal cost into a recovered resource —
              with belt, band, paddle and rotary dryers engineered for 24/7
              industrial operation.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/gemdrytech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#38352F] flex items-center justify-center text-[#C8941A] hover:text-white hover:bg-[#C8941A] transition-all"
              >
                <svg
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22,12c0-5.52-4.48-10-10-10S2,6.48,2,12c0,4.84,3.44,8.87,8,9.8V15H7v-3h3V9.5C10,6.57,11.74,5,14.38,5 c1.28,0,2.62,0.23,2.62,0.23v2.88h-1.48c-1.45,0-1.9,0.9-1.9,1.82V12h3.22l-0.51,3h-2.71v6.8C18.56,20.87,22,16.84,22,12z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/gemdrytech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-[#38352F] flex items-center justify-center text-[#C8941A] hover:text-white hover:bg-[#C8941A] transition-all"
              >
                <svg
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12,2.16c3.2,0,3.58,0.01,4.85,0.07c1.17,0.05,1.8,0.25,2.22,0.41c0.56,0.22,0.96,0.48,1.38,0.9 c0.42,0.42,0.68,0.82,0.9,1.38c0.16,0.42,0.36,1.05,0.41,2.22c0.06,1.27,0.07,1.65,0.07,4.85s-0.01,3.58-0.07,4.85 c-0.05,1.17-0.25,1.8-0.41,2.22c-0.22,0.56-0.48,0.96-0.9,1.38c-0.42,0.42-0.82,0.68-1.38,0.9c-0.42,0.16-1.05,0.36-2.22,0.41 c-1.27,0.06-1.65,0.07-4.85,0.07s-3.58-0.01-4.85-0.07c-1.17-0.05-1.8-0.25-2.22-0.41c-0.56-0.22-0.96-0.48-1.38-0.9 c-0.42-0.42-0.68-0.82-0.9-1.38c-0.16-0.42-0.36-1.05-0.41-2.22c-0.06-1.27-0.07-1.65-0.07-4.85s0.01-3.58,0.07-4.85 c0.05-1.17,0.25-1.8,0.41-2.22c0.22-0.56,0.48-0.96,0.9-1.38c0.42-0.42,0.82-0.68,1.38-0.9c0.42-0.16,1.05-0.36,2.22-0.41 C8.42,2.17,8.8,2.16,12,2.16 M12,0C8.74,0,8.33,0.01,7.05,0.07C5.77,0.13,4.9,0.33,4.14,0.63C3.36,0.93,2.69,1.33,2.02,2.02 C1.33,2.69,0.93,3.36,0.63,4.14C0.33,4.9,0.13,5.77,0.07,7.05C0.01,8.33,0,8.74,0,12s0.01,3.67,0.07,4.95 c0.06,1.28,0.26,2.15,0.56,2.91c0.3,0.78,0.7,1.45,1.39,2.14c0.69,0.69,1.36,1.09,2.14,1.39c0.76,0.3,1.63,0.5,2.91,0.56 C8.33,23.99,8.74,24,12,24s3.67-0.01,4.95-0.07c1.28-0.06,2.15-0.26,2.91-0.56c0.78-0.3,1.45-0.7,2.14-1.39 c0.69-0.69,1.09-1.36,1.39-2.14c0.3-0.76,0.5-1.63,0.56-2.91C23.99,15.67,24,15.26,24,12s-0.01-3.67-0.07-4.95 c-0.06-1.28-0.26-2.15-0.56-2.91c-0.3-0.78-0.7-1.45-1.39-2.14c-0.69-0.69-1.36-1.09-2.14-1.39c-0.76-0.3-1.63-0.5-2.91-0.56 C15.67,0.01,15.26,0,12,0 L12,0z M12,5.84C8.6,5.84,5.84,8.6,5.84,12s2.76,6.16,6.16,6.16s6.16-2.76,6.16-6.16S15.4,5.84,12,5.84z M12,16 c-2.21,0-4-1.79-4-4s1.79-4,4-4s4,1.79,4,4S14.21,16,12,16z M18.41,4.15c-0.79,0-1.44,0.64-1.44,1.44s0.64,1.44,1.44,1.44 s1.44-0.64,1.44-1.44S19.2,4.15,18.41,4.15z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/gem-drytech-systems-llp/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-[#38352F] flex items-center justify-center text-[#C8941A] hover:text-white hover:bg-[#C8941A] transition-all"
              >
                <svg
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4.98,5.92C3.41,5.92,2.2,4.69,2.2,3.13C2.2,1.56,3.41,0.34,4.98,0.34c1.58,0,2.78,1.23,2.78,2.79 C7.76,4.69,6.56,5.92,4.98,5.92z M7.76,23.67H2.2V8.04h5.56V23.67z M22,23.67h-5.56v-7.59c0-1.81-0.03-4.14-2.52-4.14 c-2.53,0-2.91,1.97-2.91,4.01v7.71H5.45V8.04h5.33v2.13h0.08c0.74-1.41,2.56-2.89,5.27-2.89c5.63,0,6.68,3.7,6.68,8.53v7.85H22z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@gemdrytechsystemsindia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-[#38352F] flex items-center justify-center text-[#C8941A] hover:text-white hover:bg-[#C8941A] transition-all"
              >
                <svg
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21.58,7.19C21.35,6.31 20.69,5.65 19.81,5.42C18.25,5 12,5 12,5C12,5 5.75,5 4.19,5.42C3.31,5.65 2.65,6.31 2.42,7.19C2,8.75 2,12 2,12C2,12 2,15.25 2.42,16.81C2.65,17.69 3.31,18.35 4.19,18.58C5.75,19 12,19 12,19C12,19 18.25,19 19.81,18.58C20.69,18.35 21.35,17.69 21.58,16.81C22,15.25 22,12 22,12C22,12 22,8.75 21.58,7.19M10,15V9L15.2,12L10,15Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Col 1: Solutions */}
          <div className="lg:col-span-4 pt-4 md:pt-10 text-center">
            <h4 className="text-[#A57C26] font-bold mb-6 text-[11px] md:text-xs tracking-[0.15em] uppercase">
              Solutions
            </h4>
            <ul className="space-y-4 text-sm text-[#B0B0B0]">
              <li>
                <a
                  href="#machines"
                  className="hover:text-white transition-colors"
                >
                  Belt Dryers (10–100 TPD)
                </a>
              </li>
              <li>
                <a
                  href="#machines"
                  className="hover:text-white transition-colors"
                >
                  Band Dryers (5–30 TPD)
                </a>
              </li>

              <li>
                <a
                  href="#machines"
                  className="hover:text-white transition-colors"
                >
                  Rotary Dryers (50+ TPD)
                </a>
              </li>
              <li>
                <a
                  href="#machines"
                  className="hover:text-white transition-colors"
                >
                  Paddle Dryers
                </a>
              </li>
              <li>
                <a
                  href="#models"
                  className="hover:text-white transition-colors"
                >
                  BOOT / OPEX Model
                </a>
              </li>
            </ul>
          </div>

          {/* Links Col 2: Contact */}
          <div className="lg:col-span-4 pt-4 md:pt-10 text-left">
            <h4 className="text-[#A57C26] font-bold mb-6 text-[11px] md:text-xs tracking-[0.15em] uppercase">
              Contact
            </h4>
            <ul className="space-y-2 text-[15px] text-[#B0B0B0]">
              <li className="mb-4 leading-relaxed">
                Gem Drytech Systems LLP
                <br />
                10/C Middleton Row, 3rd Floor
                <br />
                Kolkata 700071, India
              </li>
              <li>
                <a
                  href="mailto:sg@gemdryers.com"
                  className="text-[#C8941A] hover:text-white transition-colors"
                >
                  sg@gemdryers.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919831173874"
                  className="text-[#C8941A] hover:text-white transition-colors"
                >
                  +91 98311 73874
                </a>
              </li>
              <li className="pt-4">
                <a
                  href="https://www.gemdrytech.com"
                  target="_blank"
                  className="text-[#C8941A] hover:text-white transition-colors"
                >
                  www.gemdrytech.com
                </a>
              </li>
            </ul>
          </div>

          {/* Map Col
          <div className="lg:col-span-3 pt-4 md:pt-10 flex flex-col h-full">
            <h4 className="text-[#A57C26] font-bold mb-6 text-[11px] md:text-xs tracking-[0.15em] uppercase">
              Location
            </h4>
            <div className="border border-[#3A3833] p-1 bg-[#201E1A] flex-grow min-h-[160px] h-full w-full">
              <iframe
                title="Location Map"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "160px" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Gem%20Drytech%20Systems%20LLP%2010%2FC%20Middleton%20Row%2C%203rd%20Floor%20Kolkata%20700071%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="opacity-100 hover:opacity-100  duration-500  hover: w-full h-full"
              ></iframe>
            </div>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
