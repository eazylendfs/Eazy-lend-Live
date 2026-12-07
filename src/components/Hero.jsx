
import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#fafbfb]">

      <div className="relative w-full">

        {/* Banner Image */}
        <img
          src="/assets/Eazy Lend Financial Guidance Banner Original.png"
          alt="Eazy Lend - Financial Guidance"
          className="w-full h-auto block select-none"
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
          className="absolute left-[6.5%] bottom-[8%]
          inline-flex items-center justify-center gap-[0.6vw]
          px-[1.8vw] py-[0.65vw]
          rounded-full
          bg-gradient-to-b from-[#07875b] to-[#004b34]
          text-white font-semibold
          text-[clamp(6.5px,1.25vw,18px)] leading-none
          shadow-md sm:shadow-lg shadow-green-900/20
          border border-green-700/30
          hover:from-[#069b68] hover:to-[#006343]
          hover:scale-105 active:scale-95
          transition-all duration-300
          whitespace-nowrap cursor-pointer z-10"
        >
          <Phone className="w-[clamp(7px,1.25vw,18px)] h-[clamp(7px,1.25vw,18px)] text-white fill-white flex-shrink-0" />

          <span>Get a Free Consultation</span>

          <ArrowRight className="w-[clamp(7px,1.25vw,18px)] h-[clamp(7px,1.25vw,18px)] flex-shrink-0" />
        </a>

      </div>

      {/* Full-width green bottom accent line */}
      <div className="w-full h-1 sm:h-1.5 bg-[#004737]" />
    </section>
  );
}
