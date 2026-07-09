"use client";

import React, { useEffect, useRef, useState } from "react";

const steps = [
  {
    num: "01",
    phase: "Discovery",
    name: "Understand Your Sludge",
    desc: "30-minute call. Map your sludge stream, current disposal cost, and capacity."
  },
  {
    num: "02",
    phase: "Pilot Trial",
    name: "Send Us a Sample",
    desc: "Moisture trials at Kolkata pilot plant. Back within 5 working days."
  },
  {
    num: "03",
    phase: "Sizing & ROI",
    name: "Right Machine. Real Numbers.",
    desc: "Financial model with your actual cost inputs. Payback, IRR, avoided costs."
  },
  {
    num: "04",
    phase: "Build & Commission",
    name: "Manufacture, Install, Train.",
    desc: "12–16 weeks manufacture, installation, commissioning, 1-year warranty."
  }
];

export default function ProcessSection() {
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>(new Array(steps.length).fill(false));
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          steps.forEach((_, i) => {
            setTimeout(() => {
              setVisibleSteps(prev => {
                const newVisible = [...prev];
                newVisible[i] = true;
                return newVisible;
              });
            }, i * 200); // 200ms delay between each step
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="how w-full py-8 md:py-5 px-4 bg-white" id="process">
      <div className="max-w-7xl mx-auto">
        <div className="section-header text-center mb-4">
          <div className="section-eyebrow flex items-center justify-center gap-3 text-xs md:text-sm font-semibold text-red-600 italic uppercase tracking-widest mb-3">
            <div className="section-eyebrow-line w-8 h-0.5 bg-red-600"></div>
            <span>The Beltotherm Process</span>
            <div className="section-eyebrow-line w-8 h-0.5 bg-red-600"></div>
          </div>
          <h2 className="section-title text-2xl md:text-4xl font-bold leading-tight text-gray-900 mb-4">
            Four steps from <em className="text-red-600 italic font-medium ">sludge</em> to recovered resource.
          </h2>
          <p className="section-subtitle text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Most clients move from first conversation to a running dryer in 6–10 months.
          </p>
        </div>

        <div className="flow-track relative w-full md:h-[320px]" ref={sectionRef}>
          {/* Mobile Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 rounded-none md:hidden z-0"></div>
          
          {/* Desktop Zig-Zag Line (SVG using absolute percentages for pixel-perfect placement) */}
          <svg className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0">
            {/* 12.5% to 37.5% */}
            <line x1="12.5%" y1="25%" x2="37.5%" y2="75%" className="stroke-gray-300" strokeWidth="2" strokeDasharray="6 6" />
            {/* 37.5% to 62.5% */}
            <line x1="37.5%" y1="75%" x2="62.5%" y2="25%" className="stroke-gray-300" strokeWidth="2" strokeDasharray="6 6" />
            {/* 62.5% to 87.5% */}
            <line x1="62.5%" y1="25%" x2="87.5%" y2="75%" className="stroke-gray-300" strokeWidth="2" strokeDasharray="6 6" />
          </svg>

          <div className="flex flex-col md:flex-row md:absolute md:inset-0 w-full h-full">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              const isVisible = visibleSteps[index];

              return (
                <div 
                  key={index}
                  className={`flow-step relative flex-1 w-full md:w-auto md:h-full transition-all duration-700 ease-out flex flex-col md:static mb-6 md:mb-0
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                  `}
                >
                  {/* Circle Marker - perfectly centered at the exact SVG points (25% and 75% height) */}
                  <div className={`absolute left-8 md:left-1/2 top-4 -translate-x-1/2 ${isEven ? 'md:top-[25%]' : 'md:top-[75%]'} md:-translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-none bg-white border-[2px] border-red-600 flex items-center justify-center z-20 shadow-md text-sm md:text-base font-bold text-red-600 italic `}>
                    {step.num}
                  </div>

                  {/* Stem connecting circle to card */}
                  {/* Mobile stem (horizontal) */}
                  <div className="absolute left-8 top-[2.25rem] w-6 h-0.5 bg-red-200 -translate-y-1/2 md:hidden z-0"></div>
                  {/* Note: Desktop vertical stems removed so the clean diagonal zig-zag track takes full focus and directly connects the circles */}

                  {/* Content Card Wrapper */}
                  <div className={`w-full pl-16 md:pl-0 md:absolute md:left-2 md:right-2 lg:left-4 lg:right-4 md:w-auto ${isEven ? 'md:top-[38%] lg:top-[40%]' : 'md:bottom-[38%] lg:bottom-[40%]'}`}>
                    <div className=" p-4 lg:p-5   md:text-center group relative z-10">
                      <div className="flow-phase text-[10px] md:text-xs font-bold text-red-600 italic uppercase tracking-wider mb-1.5">
                        {step.phase}
                      </div>
                      <div className="flow-name text-base lg:text-lg font-bold text-gray-900 mb-2  leading-tight">
                        {step.name}
                      </div>
                      <div className="flow-desc text-xs lg:text-sm text-gray-600 leading-snug">
                        {step.desc}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
