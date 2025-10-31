import Link from "next/link"
import Abstract from "./assets/icons/abstract"
import Abstract2 from "./assets/icons/abstract-2"
import Bobaicon from "./assets/icons/boba-icon"
import Fireicon from "./assets/icons/fire-icon"
import Kikiicon from "./assets/icons/kiki-icon"
import Spiral1icon from "./assets/icons/spiral-1-icon"
import Spiral2icon from "./assets/icons/spiral-2-icon"

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#1a1f2e] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute bottom-182 left-50 w-20 h-20 text-orange-500 ">
        <Spiral2icon />
      </div>
      <div className="absolute top-40 right-66 w-16 h-16 text-purple-500 opacity-60">
        <Kikiicon />
      </div>

      <div className="absolute bottom-95 left-30 w-20 h-20 text-orange-500 ">
        <Fireicon />
      </div>
      <div className="absolute bottom-118 z-20 left-100 w-20 h-20 text-orange-500">
        <Bobaicon />
      </div>
      <div className="absolute bottom-92 right-70 w-20 h-20 text-orange-500 ">
        <Spiral1icon />
      </div>
      <div className="absolute top-20 right-120 w-20 h-20 text-orange-500 ">
        <Abstract />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main headline with styled backgrounds */}
          <div className="mb-6 space-y-4">
            <div className="inline-block">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="inline-block bg-[#12DD27] text-[#104333] px-6 py-3 rounded-[54px] transform rotate-3 border-[2.31px] border-[#D0F091]">
                  The New way to
                </span>
              </h1>
            </div>
            <div className="inline-block">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-[#540835]">
                <span className="inline-block bg-[#FD89ED] px-6 py-6 transform -rotate-4 border-[2.31px] border-[#FFC2F7] rounded-[54px]">
                  Win Money on Sports
                </span>
              </h1>
            </div>
          </div>
          <br />
          {/* Subheadline */}
          <p className="text-white text-lg sm:text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Just pick <span className="font-bold">More</span> or{" "}
            <span className="font-bold">Less</span> on player stats and
            <br />
            win up to{" "}
            <span className="font-bold text-[#D0F091]">
              100X your cash!
            </span>{" "}
          </p>

          {/* CTA Button */}
          <Link
            href="#"
            className="inline-block bg-[#D0F091] text-[#2A343F] px-8 py-4 rounded-[7px] font-bold text-lg hover:bg-[#b3ee2d] transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
          >
            Wanna play? Tap in →
          </Link>
        </div>
      </div>

      {/* Wavy bottom border */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 Q36,20 72,60 T144,60 Q180,20 216,60 T288,60 Q324,20 360,60 T432,60 Q468,20 504,60 T576,60 Q612,20 648,60 T720,60 Q756,20 792,60 T864,60 Q900,20 936,60 T1008,60 Q1044,20 1080,60 T1152,60 Q1188,20 1224,60 T1296,60 Q1332,20 1368,60 T1440,60 L1440,120 L0,120 Z"
            fill="#f5f0e8"
          />
        </svg>
        {/* Money emoji decoration */}
        <div className="absolute bottom-8 right-1/4 text-5xl animate-bounce">
          <Abstract2 />
        </div>
      </div>
    </section>
  )
}
