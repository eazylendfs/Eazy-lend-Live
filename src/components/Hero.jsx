
import React from 'react';
import { Phone, ArrowRight, Users, ShieldCheck, Headset } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white">

      <div className="relative w-full">

        {/* Banner Image */}
        <img
          src="/assets/Eazy Lend Financial Guidance Banner Original.png"
          alt="Eazy Lend - Financial Guidance"
          className="w-full h-auto lg:h-[460px] xl:h-[630px] lg:object-fill block select-none"
          loading="eager"
        />

        {/* Talk to an Advisor Button */}
        <a
          href="#free-consultation"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById('free-consultation');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="absolute left-[6.5%] bottom-[8%] xs:bottom-[8.5%] sm:bottom-[10%] md:bottom-[10.5%] lg:bottom-[11%]
          inline-flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-2 lg:gap-2.5
          px-2.5 py-1 xs:px-3 xs:py-1 sm:px-4 sm:py-1.5 md:px-5 md:py-2 lg:px-6 lg:py-2.5 xl:px-7 xl:py-3
          rounded-full
          bg-gradient-to-b from-[#07875b] to-[#004b34]
          text-white font-semibold leading-none
          text-[8px] xs:text-[9.5px] sm:text-xs md:text-sm lg:text-[15px] xl:text-base
          shadow-md sm:shadow-lg shadow-green-900/20
          border border-green-700/30
          hover:from-[#069b68] hover:to-[#006343]
          hover:scale-105 active:scale-95
          transition-all duration-300
          whitespace-nowrap cursor-pointer z-10"
        >
          <Phone className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-[17px] lg:h-[17px] text-white fill-white flex-shrink-0" />

          <span>Get a Free Consultation</span>

          <ArrowRight className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-[17px] lg:h-[17px] flex-shrink-0" />
        </a>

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
