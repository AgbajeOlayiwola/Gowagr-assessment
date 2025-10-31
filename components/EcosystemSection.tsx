import Image from "next/image"

export default function EcosystemSection() {
  return (
    <section className="bg-[#e8d4ff] py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      {/* Wavy top border */}
      <div className="absolute top-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 Q36,20 72,60 T144,60 Q180,20 216,60 T288,60 Q324,20 360,60 T432,60 Q468,20 504,60 T576,60 Q612,20 648,60 T720,60 Q756,20 792,60 T864,60 Q900,20 936,60 T1008,60 Q1044,20 1080,60 T1152,60 Q1188,20 1224,60 T1296,60 Q1332,20 1368,60 T1440,60 L1440,0 L0,0 Z"
            fill="#1a1f2e"
          />
        </svg>
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-5xl animate-bounce">
          🍀
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Section header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1a1f2e] mb-6">
            JOIN AN ECOSYSTEM
            <br />
            THAT KEEPS GIVING
          </h2>
          <p className="text-[#1a1f2e] text-base sm:text-lg max-w-3xl mx-auto mb-8 opacity-80">
            Our values are more than just words—they are the guiding principles
            that shape our company culture, help us navigate challenges, and
            ensure we stay true to our purpose.
          </p>
          <button className="bg-[#c4ff3e] text-[#1a1f2e] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#b3ee2d] transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform">
            Sign Up on Squads →
          </button>
        </div>

        {/* Feature cards */}
        <div className="flex justify-center">
          <Image
            src="/images/cards.png"
            width={1236}
            height={560}
            alt="cards"
          />
        </div>
      </div>

      {/* Bottom decorative elements */}
      <div className="absolute bottom-20 right-20 text-5xl opacity-30 animate-pulse">
        🎯
      </div>
      <div className="absolute bottom-32 left-20 text-4xl opacity-30 animate-bounce">
        💎
      </div>
    </section>
  )
}
