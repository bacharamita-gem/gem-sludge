export default function Marquee() {
  return (
    <div className="ticker w-full overflow-hidden bg-gray-900 text-white py-2 relative flex" aria-hidden="true"
    style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div className="ticker-inner marquee-track flex w-max animate-[custom-marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
        <style>{`
          @keyframes custom-marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Reduce<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Reuse<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Revalue<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Biomass<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Municipal Sludge<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">CBG Wet Cake<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">WWTP Biosolids<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Paper Sludge<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Pharma ETP<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Chemical Filtercake<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Brewery Waste<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Metal ETP Sludge<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Reduce<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Reuse<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Revalue<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
        <span className="ticker-item flex items-center gap-8 px-8 text-md font-semibold tracking-widest uppercase whitespace-nowrap">Biomass<div className="ticker-dot w-2 h-2 rounded-none bg-red-600 flex-shrink-0"></div></span>
      </div>
    </div>
  );
}
