'use client'

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export default function OnboardingSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#1a1f2e] py-16 sm:py-20 lg:py-24 relative overflow-hidden">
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
            fill="#e8d4ff"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Section header */}
        <div className="max-w-5xl mx-auto text-center mb-16 relative">
          {/* Decorative emoji - top left */}
          <div className="absolute -top-8 -left-16 text-6xl opacity-50 animate-bounce">
            💜
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            START WINNING
            <br />
            WITH THE SQUAD
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            From signing up to winning your first entry, it only takes a few
            steps
          </p>
          <button className="bg-[#D0F091] text-[#1a1f2e] px-8 py-4 rounded-[6px] font-bold text-base hover:bg-[#b3ee2d] transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
            Join the community
          </button>
        </div>

        {/* Steps layout - 2 rows with asymmetric columns */}
        <div className="max-w-7xl mx-auto space-y-6 relative">
          {/* Top Row - First card smaller (2 cols), second card larger (3 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Card 1 - Register (Top Left) - 2 columns */}
            <div className={`lg:col-span-2 bg-[#262e3d] rounded-3xl overflow-hidden transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex flex-col">
                {/* Top - Image with dark background */}
                <div className="pb-0 flex items-center justify-start py-16 px-8">
                  <div className={`relative transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-12'}`}>
                    {/* Dark circle background */}
                    <div className="w-40 h-40 rounded-full flex items-center justify-start hover:scale-110 transition-transform duration-300">
                      <Image
                        src="/images/checkMark.png"
                        alt="Register"
                        width={140}
                        height={140}
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
                {/* Bottom - Content */}
                <div className="px-8 py-10">
                  <div className="inline-block bg-[#3a4556] text-white text-xs font-semibold mb-6 px-4 py-2 rounded-md">
                    Register
                  </div>
                  <h3 className="text-white font-black text-3xl mb-4 leading-tight">
                    Join the Squads Community
                  </h3>
                  <p className="text-gray-400 text-base leading-relaxed">
                    Create your account in seconds with just your name and email
                    address
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 - Fund Wallet (Top Right) - 3 columns */}
            <div className={`lg:col-span-3 bg-[#2a3447] rounded-3xl overflow-hidden border border-[#3a4458] transition-all duration-700 delay-100 hover:scale-[1.02] hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Left - Phone mockup */}
                <div className=" flex items-center justify-start relative overflow-hidden">
                  <div className={`transition-all duration-1000 delay-200 hover:scale-110 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                    <Image
                      src="/images/phones.png"
                      alt="Fund Wallet"
                      width={280}
                      height={420}
                      className="object-contain mt-24"
                    />
                  </div>
                  {/* Decorative yellow element */}
                </div>
                {/* Right - Content */}
                <div className="p-6 flex flex-col justify-center">
                  <div className="inline-block bg-[#3a4556] text-white w-fit text-xs font-semibold mb-6 px-4 py-2 rounded-md">
                    Fund Wallet
                  </div>
                  <h3 className="text-white font-black text-xl mb-3 leading-tight">
                    Fund Your Account
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    Deposit funds instantly using your preferred payment method
                    to create an entry. All our payment methods are fast &
                    secure.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row - First card larger (3 cols), second card smaller (2 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Card 3 - Picks (Bottom Left) - 3 columns */}
            <div className={`lg:col-span-3 bg-[#2a3447] rounded-3xl overflow-hidden border border-[#3a4458] transition-all duration-700 delay-200 hover:scale-[1.02] hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex flex-col">
                {/* Top - Player card mockup */}
                <div className="flex items-center justify-start p-0 pt-8">
                  {/* Player card design */}
                  <div className={`flex items-center justify-start transition-all duration-1000 delay-300 hover:scale-105 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                    <Image
                      src="/images/thirdImage.png"
                      alt="Cash out"
                      width={605}
                      height={167}
                      className="object-contain"
                    />
                  </div>
                </div>
                {/* Bottom - Content */}
                <div className="p-8 pt-0">
                  <div className="inline-block bg-[#3a4556] text-white text-xs font-semibold mb-6 px-4 py-2 rounded-md">
                    Picks
                  </div>
                  <h3 className="text-white font-black text-2xl mb-3 leading-tight">
                    Create your entry
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Browse the players market, pick more or less on available
                    players and create your entry.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 4 - Cash out (Bottom Right) - 2 columns */}
            <div className={`lg:col-span-2 bg-[#262e3d] rounded-3xl overflow-hidden transition-all duration-700 delay-300 hover:scale-[1.02] hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex flex-col">
                {/* Top - Content */}
                <div className="px-8 pb-0 py-10">
                  <div className="inline-block bg-[#3a4556] text-white text-xs font-semibold mb-6 px-4 py-2 rounded-md">
                    Cash out
                  </div>
                  <h3 className="text-white font-black text-3xl mb-4 leading-tight">
                    Withdraw your winning
                  </h3>
                  <p className="text-gray-400 text-base leading-relaxed">
                    Your entry is looking green? Withdraw straight to your bank
                    account with ease
                  </p>
                </div>
                {/* Bottom - Images */}
                <div className="flex items-end justify-center p-8 pb-0">
                  <div className="flex items-end justify-center gap-0 relative">
                    {/* Left Image - peeking from bottom left */}
                    <div className={`relative z-10 transform -rotate-12 translate-y-8 -mr-12 transition-all duration-1000 delay-500 hover:scale-110 hover:-rotate-6 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
                      <Image
                        src="/images/Group424.png"
                        alt="Cash out left"
                        width={174}
                        height={259}
                        className="object-contain"
                      />
                    </div>
                    {/* Middle Image (Main) - on top */}
                    <div className={`relative z-30 transform translate-y-8 transition-all duration-1000 delay-400 hover:scale-110 hover:-translate-y-2 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                      <Image
                        src="/images/Frame.png"
                        alt="Cash out"
                        width={174}
                        height={256}
                        className="object-contain"
                      />
                    </div>
                    {/* Right Image - peeking from bottom right */}
                    <div className={`relative z-10 transform rotate-12 translate-y-8 -ml-12 transition-all duration-1000 delay-500 hover:scale-110 hover:rotate-6 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
                      <Image
                        src="/images/Group425.png"
                        alt="Cash out right"
                        width={174}
                        height={259}
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-32 left-8 text-5xl opacity-30 animate-bounce">
        ✨
      </div>
      <div className="absolute bottom-20 right-20 text-5xl opacity-30 animate-pulse">
        🎯
      </div>
    </section>
  )
}
