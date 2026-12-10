import React from 'react';
import { Phone, ArrowRight, Users, ShieldCheck, Headset, Zap, Landmark, BadgePercent } from 'lucide-react';

export default function Hero() {
  const scrollToConsultation = (e) => {
    e.preventDefault();
    const el = document.getElementById('free-consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* ================= MAIN HERO SPLIT BANNER ================= */}
      <div className="relative w-full flex flex-col lg:flex-row items-stretch lg:h-[420px] xl:h-[530px]">

        {/* ================= LEFT PANEL: Text, Highlights & CTA ================= */}
        <div className="relative z-20 w-full lg:w-[48%] xl:w-[48%] bg-white px-5 xs:px-6 sm:px-10 lg:px-10 xl:px-14 py-6 sm:py-8 lg:py-8 flex flex-col justify-center">

          {/* Subtle Soft Green Bottom-Left Wave Decoration */}
          <svg
            className="absolute bottom-0 left-0 w-full h-20 sm:h-24 pointer-events-none select-none opacity-80 [mask-image:linear-gradient(to_right,black_55%,transparent_98%)]"
            viewBox="0 0 500 120"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <linearGradient id="heroWaveLight" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e9f7df" stopOpacity="1" />
                <stop offset="70%" stopColor="#e9f7df" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#e9f7df" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroWaveDark" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d9f2c7" stopOpacity="0.7" />
                <stop offset="65%" stopColor="#d9f2c7" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#d9f2c7" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,120 L0,45 C110,10 230,85 370,68 C430,60 475,38 500,25 L500,120 Z"
              fill="url(#heroWaveLight)"
            />
            <path
              d="M0,120 L0,78 C125,45 250,98 395,84 C445,78 480,62 500,52 L500,120 Z"
              fill="url(#heroWaveDark)"
            />
          </svg>

          <div className="relative z-10 max-w-2xl">
            {/* Eyebrow */}
            <p className="text-[11px] xs:text-xs sm:text-[13px] lg:text-[14px] xl:text-[16px] font-bold tracking-[0.16em] uppercase text-[#004737]">
              YOUR TRUSTED FINANCIAL PARTNER
            </p>
            <div className="w-16 sm:w-20 lg:w-24 xl:w-28 h-[3px] xl:h-[3.5px] bg-[#62c227] rounded-full mt-2 mb-4 xl:mb-5" />

            {/* Headline */}
            <h1 className="text-[26px] xs:text-3xl sm:text-4xl lg:text-[42px] xl:text-[52px] 2xl:text-[56px] font-extrabold tracking-tight leading-[1.16] text-[#004737]">
              <span className="block lg:whitespace-nowrap">Loans Made Simpler.</span>
              <span className="block lg:whitespace-nowrap mt-3 sm:mt-5">
                <span>Protection </span>
                <span className="text-[#f58220]">Made Stronger.</span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-[13px] xs:text-sm sm:text-[15px] lg:text-[17px] xl:text-[19px] text-gray-800 font-semibold leading-snug mt-5 sm:mt-6 xl:mt-7 max-w-[580px]">
              Your trusted loan consultant &amp; insurance advisor in Pondicherry (Puducherry) — transparent guidance tailored to your financial goals.
            </p>



            {/* 3 Inline Feature Badges */}
            <div className="mt-5 sm:mt-6 xl:mt-7 flex flex-wrap items-center gap-y-2.5 gap-x-3.5 sm:gap-x-5 lg:gap-x-6 xl:gap-x-7 text-[#004737]">
              <div className="flex items-center gap-2 xl:gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-[#e9f7ed] border border-[#cbe8d4] flex items-center justify-center text-[#0c7a2d] shadow-2xs flex-shrink-0">
                  <Zap className="w-4 h-4 sm:w-[18px] sm:h-[18px] lg:w-5 lg:h-5 fill-[#0c7a2d]/20" strokeWidth={2.2} />
                </div>
                <span className="text-[11.5px] sm:text-xs lg:text-[13.5px] xl:text-[15px] font-bold leading-tight text-gray-900">
                  Quick &amp; Easy<br className="hidden xs:inline" /> Approval
                </span>
              </div>

              <div className="hidden xs:block w-[1px] h-7 sm:h-8 xl:h-9 bg-gray-300/80" />

              <div className="flex items-center gap-2 xl:gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-[#e9f7ed] border border-[#cbe8d4] flex items-center justify-center text-[#0c7a2d] shadow-2xs flex-shrink-0">
                  <Landmark className="w-4 h-4 sm:w-[18px] sm:h-[18px] lg:w-5 lg:h-5" strokeWidth={2.2} />
                </div>
                <span className="text-[11.5px] sm:text-xs lg:text-[13.5px] xl:text-[15px] font-bold leading-tight text-gray-900">
                  Top Banks &amp;<br className="hidden xs:inline" /> NBFCs
                </span>
              </div>

              <div className="hidden xs:block w-[1px] h-7 sm:h-8 xl:h-9 bg-gray-300/80" />

              <div className="flex items-center gap-2 xl:gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-[#e9f7ed] border border-[#cbe8d4] flex items-center justify-center text-[#0c7a2d] shadow-2xs flex-shrink-0">
                  <BadgePercent className="w-4 h-4 sm:w-[18px] sm:h-[18px] lg:w-5 lg:h-5" strokeWidth={2.2} />
                </div>
                <span className="text-[11.5px] sm:text-xs lg:text-[13.5px] xl:text-[15px] font-bold leading-tight text-gray-900">
                  Best Interest<br className="hidden xs:inline" /> Rates
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-5 sm:mt-6 xl:mt-7">
              <a
                href="#free-consultation"
                onClick={scrollToConsultation}
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5
                px-5 py-2.5 sm:px-6 sm:py-3 lg:px-8 lg:py-3.5 xl:px-9 xl:py-4
                rounded-full
                bg-gradient-to-b from-[#07875b] to-[#004b34]
                text-white font-semibold
                text-xs sm:text-sm lg:text-base xl:text-[17px]
                shadow-lg shadow-green-900/20
                border border-green-700/30
                hover:from-[#069b68] hover:to-[#006343]
                hover:scale-[1.03] active:scale-95
                transition-all duration-300
                whitespace-nowrap cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px] xl:w-5 xl:h-5 text-white fill-white flex-shrink-0" />
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px] xl:w-5 xl:h-5 flex-shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* ================= RIGHT PANEL: Exact Office Photo ================= */}
        <div className="relative w-full lg:w-[52%] xl:w-[52%] h-60 xs:h-72 sm:h-80 md:h-96 lg:h-full overflow-hidden bg-white">
          <img
            src="/assets/hero-office-exact.jpg"
            alt="Eazy Lend financial consultancy office in Delarshpet, Puducherry displaying loan and insurance services"
            width="1024"
            height="768"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center block select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_18%)]"
            loading="eager"
          />
          {/* Soft feathered brush-like white blend along the seam */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-24 xl:w-1 bg-gradient-to-r from-white via-white/15 to-transparent pointer-events-none select-none z-10" />
          <div className="lg:hidden absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white via-white/45 to-transparent pointer-events-none select-none z-10" />
        </div>

      </div>

      {/* Bottom Trust Strip */}
      <div className="w-full bg-gradient-to-r from-[#f4f8f5] via-[#eef5f0] to-[#f4f8f5] border-t border-[#e2ece6]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-2.5 sm:py-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 items-center">

            {/* Item 1: Personal Guidance */}
            <div className="flex items-center justify-start sm:justify-center gap-3 sm:px-4 sm:border-l border-gray-300/80">
              <Users className="w-6 h-6 sm:w-7 sm:h-7 text-[#064438] flex-shrink-0" strokeWidth={2} />
              <div className="flex flex-col text-left">
                <span className="text-xs sm:text-[13.5px] font-bold text-[#064438] leading-tight">
                  Personal Guidance
                </span>
                <span className="text-[11px] sm:text-xs text-gray-600 leading-tight mt-0.5">
                  Solutions tailored to your needs
                </span>
              </div>
            </div>

            {/* Item 2: Transparent Process */}
            <div className="flex items-center justify-start sm:justify-center gap-3 sm:px-4 sm:border-l border-gray-300/80">
              <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-[#064438] flex-shrink-0" strokeWidth={2} />
              <div className="flex flex-col text-left">
                <span className="text-xs sm:text-[13.5px] font-bold text-[#064438] leading-tight">
                  Transparent Process
                </span>
                <span className="text-[11px] sm:text-xs text-gray-600 leading-tight mt-0.5">
                  Clear information, no hidden charges
                </span>
              </div>
            </div>

            {/* Item 3: Support at Every Step */}
            <div className="flex items-center justify-start sm:justify-center gap-3 sm:px-4 sm:border-l border-gray-300/80">
              <Headset className="w-6 h-6 sm:w-7 sm:h-7 text-[#064438] flex-shrink-0" strokeWidth={2} />
              <div className="flex flex-col text-left">
                <span className="text-xs sm:text-[13.5px] font-bold text-[#064438] leading-tight">
                  Support at Every Step
                </span>
                <span className="text-[11px] sm:text-xs text-gray-600 leading-tight mt-0.5">
                  From enquiry to approval and beyond
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Full-width green bottom accent line */}
      <div className="w-full h-1 sm:h-1.5 bg-[#004737]" />
    </section>
  );
}
