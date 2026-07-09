"use client";

import { useEffect, useRef, useState } from "react";

const casesData = [
  {
    client: "GSPBL · India · Paper & Boards",
    result: <>Primary sludge: <em className="text-red-600 italic ">1,500 kg/hr</em></>,
    desc: "Belt dryer installed for belt press sludge, repeat order secured.",
    statNum: "2",
    statLabel: <>plants delivered ·<br/></>,
  },
  {
    client: "RGWL · India · Metals",
    result: <>Iron ETP sludge: <em className="text-red-600 italic "> 70% → 10%</em> moisture.</>,
    desc: "Running on Waste flue gas — zero incremental fuel cost.",
    statNum: "0",
    statLabel: <>incremental<br/>fuel cost</>,
  },
  {
    client: "JCPL · India · Sanitaryware",
    result: <>ETP Sludge <em className="text-red-600 italic ">Thermic Fluid</em> — Paddle Dryer.</>,
    desc: "Paddle dryer for ETP sludge, Tharmic Fluid Pack, Diesel Fired.",
    statNum: "75%",
    statLabel: "volume reduction",
  },
  {
    client: "BFFEL · INDIA · Biomass / Renewable Energy",
    result: <>Saw Dust:  <em className="text-red-600 italic "> 50% →12% </em>moisture</>,
    desc: "Firewood-fired furnace delivers consistent drying performance for biomass fuel production.",
    statNum: "3000",
    statLabel: <>kg / hour Input</>,
  },
  {
    client: "NGIL · INDIA · Gelatin Manufacturing",
    result: <>Filter Press Sludge: <em className="text-red-600 italic ">70% → 10%</em></>,
    desc: "Waste flue gas utilized for sludge drying with zero additional fuel cost, reducing disposal costs and improving plant sustainability.",
    statNum: "10%",
    statLabel: <>final<br/>moisture</>,
  },
  {
    client: "NLFP · USA · Ingredients / Food Processing",
    result: <>Cranberry Pomace: <em className="text-red-600 italic ">70% → 8% </em>moisture.</>,
    desc: "Single steam-based band dryer replacing multiple drying systems.",
    statNum: "7–8 ×",
    statLabel: <>Higher<br/>Drying Capacity</>,
  }
];

const testimonialsData = [
  {
    quote: "The commissioning engineer meticulously inspected and tested each component to ensure optimal functionality and performance. The equipment demonstrated reliable operation, efficient drying capabilities.",
    who: "Mr. Mahesh Dwivedi",
    title: "-Technical Director, Gayatrishakti Paper & Boards Limited"
  },
  {
    quote: "We confirm that the system is operating satisfactorily and meets the agreed technical specifications.We appreciate the professional approach, technical competence, and dedicated support extended during installation and commissioning.",
    who: "Mr. Siddharth Kedia",
    title: "-Partner, Bharat Fuel Fusion Energy LLP"
  },
  {
    quote: "We would also like to thank you for supplying us machines which produced product met the quality as per expectations. We also like to recommend GEM equipments for the paddle dryer plant.",
    who: "Mr. Vijay Mohan Singh",
    title: "-Factory Manager, Jaquar & Co. Pvt. Ltd."
  },
  {
    quote: "I would like to thank you for your teamwork, your sincerity, and for your unending professional support. We look forward to a long lasting and mutually rewarding relationship.",
    who: "Todd Heeg & Tim Heeg",
    title: "-Co-Presidents, Northern Lights Food Processing, LLC"
  },
  {
    quote: "The installation and commissioning of the dryer for ETP sludge was carried out seamlessly. Their skilled technicians ensured that the equipment was installed according to specifications and industry standards.",
    who: "Anil Kumar Mr. Sinha",
    title: "-Technical Director, Rajratan Global Wire Ltd."
  },
  {
    quote: "The machine showed reliable operation, compliance to necessary benchmarks for performance, and preparedness for continuous output.",
    who: "Mr. Randell Philip Oljhol",
    title: "-General Manager, Oriental Golden Coco INC"
  }
];

export default function CasesSection() {
  // Cases Carousel State
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);
  
  // Testimonials Carousel State
  const testimonyScrollRef = useRef<HTMLDivElement>(null);
  const [isTestimonyHovering, setIsTestimonyHovering] = useState(false);
  const [isTestimonyDragging, setIsTestimonyDragging] = useState(false);
  const [testimonyStartX, setTestimonyStartX] = useState(0);
  const [testimonyScrollLeftPos, setTestimonyScrollLeftPos] = useState(0);
  
  // Duplicate arrays for infinite scroll effect
  const displayCases = [...casesData, ...casesData, ...casesData];
  const displayTestimonials = [...testimonialsData, ...testimonialsData, ...testimonialsData];

  // Set initial scroll positions
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth / 3;
    }
    if (testimonyScrollRef.current) {
      testimonyScrollRef.current.scrollLeft = testimonyScrollRef.current.scrollWidth / 3;
    }
  }, []);

  useEffect(() => {
    let animationId: number;
    let lastTime = performance.now();
    const speed = 0.05; // pixels per millisecond

    const animate = (currentTime: number) => {
      const delta = currentTime - lastTime;
      lastTime = currentTime;

      // Cases Carousel: Scrolls Right to Left
      if (scrollRef.current && !isHovering && !isDragging) {
        scrollRef.current.scrollLeft += speed * delta;
        
        const singleSetWidth = scrollRef.current.scrollWidth / 3;
        if (scrollRef.current.scrollLeft >= singleSetWidth * 2) {
          scrollRef.current.scrollLeft = singleSetWidth;
        } else if (scrollRef.current.scrollLeft <= 0) {
          scrollRef.current.scrollLeft = singleSetWidth;
        }
      }

      // Testimonials Carousel: Scrolls Left to Right
      if (testimonyScrollRef.current && !isTestimonyHovering && !isTestimonyDragging) {
        testimonyScrollRef.current.scrollLeft -= speed * delta;
        
        const singleSetWidth = testimonyScrollRef.current.scrollWidth / 3;
        if (testimonyScrollRef.current.scrollLeft <= 0) {
          testimonyScrollRef.current.scrollLeft = singleSetWidth;
        } else if (testimonyScrollRef.current.scrollLeft >= singleSetWidth * 2) {
          testimonyScrollRef.current.scrollLeft = singleSetWidth;
        }
      }
      
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isHovering, isDragging, isTestimonyHovering, isTestimonyDragging]);

  // Handlers for Cases Carousel
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    if (scrollRef.current) {
      setStartX(e.pageX - scrollRef.current.offsetLeft);
      setScrollLeftPos(scrollRef.current.scrollLeft);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    if (scrollRef.current) {
      const x = e.pageX - scrollRef.current.offsetLeft;
      const walk = (x - startX) * 1.5;
      scrollRef.current.scrollLeft = scrollLeftPos - walk;
    }
  };

  // Handlers for Testimonials Carousel
  const handleTestimonyMouseDown = (e: React.MouseEvent) => {
    setIsTestimonyDragging(true);
    if (testimonyScrollRef.current) {
      setTestimonyStartX(e.pageX - testimonyScrollRef.current.offsetLeft);
      setTestimonyScrollLeftPos(testimonyScrollRef.current.scrollLeft);
    }
  };

  const handleTestimonyMouseMove = (e: React.MouseEvent) => {
    if (!isTestimonyDragging) return;
    e.preventDefault();
    if (testimonyScrollRef.current) {
      const x = e.pageX - testimonyScrollRef.current.offsetLeft;
      const walk = (x - testimonyStartX) * 1.5;
      testimonyScrollRef.current.scrollLeft = testimonyScrollLeftPos - walk;
    }
  };

  return (
    <section className="cases w-full py-4 md:py-8 bg-gray-50 border-t border-gray-100 overflow-hidden" id="cases">
      <div className="max-w-7xl mx-auto px-4 mb-10">
        <div className="section-header reveal visible text-center md:text-left">
          <div className="section-eyebrow flex items-center justify-center md:justify-start gap-3 text-sm font-semibold text-red-600 italic uppercase tracking-widest mb-4">
            <div className="section-eyebrow-line hidden md:block w-12 h-0.5 bg-red-600"></div>
            <span>Proven Results</span>
          </div>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
            Real plants. Real numbers.<br/>
            <em className="text-red-600 italic font-medium ">Not projections.</em>
          </h2>
        </div>
      </div>

      {/* Cases Infinite Carousel (Right to Left) */}
      <div 
        className={`w-full relative ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} mb-6 md:mb-8`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => { setIsHovering(false); setIsDragging(false); }}
        onMouseDown={handleMouseDown}
        onMouseUp={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        <div className="absolute top-0 left-0 w-8 md:w-24 h-full bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-8 md:w-24 h-full bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-8 md:px-24 py-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {displayCases.map((caseItem, idx) => (
            <div 
              key={idx} 
              className="case-card flex-shrink-0 w-[320px] md:w-[400px] bg-white p-6 md:p-8 rounded-none shadow-sm border border-gray-200 flex flex-col hover:shadow-md transition-shadow select-none"
            >
              <div className="pointer-events-none flex flex-col h-full">
                <div className="case-client text-xs md:text-sm font-medium text-yellow-500 uppercase tracking-wider mb-4 h-10 md:h-auto overflow-hidden"
                style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>{caseItem.client}</div>
                <div className="case-result text-lg md:text-xl font-bold text-gray-900 mb-4 leading-tight">
                  {caseItem.result}
                </div>
                <div className="case-desc text-sm md:text-base text-gray-600 mb-8 flex-grow"
                style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                  {caseItem.desc}
                </div>
                <div className="case-stat flex items-end gap-3 pt-6 border-t border-gray-100">
                  <div className="case-stat-num text-3xl md:text-4xl font-bold text-red-600 tracking-tighter">{caseItem.statNum}</div>
                  <div className="case-stat-label text-xs md:text-sm font-medium text-gray-500 leading-tight pb-1"
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>{caseItem.statLabel}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Infinite Carousel (Left to Right) */}
      <div 
        className={`w-full relative ${isTestimonyDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseEnter={() => setIsTestimonyHovering(true)}
        onMouseLeave={() => { setIsTestimonyHovering(false); setIsTestimonyDragging(false); }}
        onMouseDown={handleTestimonyMouseDown}
        onMouseUp={() => setIsTestimonyDragging(false)}
        onMouseMove={handleTestimonyMouseMove}
        onTouchStart={() => setIsTestimonyDragging(true)}
        onTouchEnd={() => setIsTestimonyDragging(false)}
      >
        <div className="absolute top-0 left-0 w-3 md:w-8 h-full bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-3 md:w-8 h-full bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

        <div 
          ref={testimonyScrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-8 md:px-24 py-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {displayTestimonials.map((item, idx) => (
            <div 
              key={idx}
              className="testimony-block flex-shrink-0 w-[340px] md:w-[600px] bg-gray-900 text-white p-6 md:p-6 rounded-none text-center shadow-lg relative overflow-hidden select-none"
            >
              <div className="pointer-events-none flex flex-col h-full items-center justify-center">
                <div className="absolute top-0 left-0 text-gray-800 text-9xl opacity-20 font-serif translate-x-4 -translate-y-4">"</div>
                <div className="testimony-quote text-base md:text-md font-medium leading-relaxed mb-2 relative z-10 italic">
                  "{item.quote}"
                </div>
                <div className="testimony-who text-xs md:text-sm text-gray-300 uppercase tracking-widest relative z-10 mt-auto">
                  <strong className="text-white font-bold">{item.who}</strong>{item.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
