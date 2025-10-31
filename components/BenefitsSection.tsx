import Image from "next/image"
import Eyeoptions from "./assets/icons/eyeoptions"
import F__K from "./assets/icons/F__K"
import Geers from "./assets/icons/geers"
import Phonesketch from "./assets/icons/phonesketch"

export default function BenefitsSection() {
  const benefits = [
    {
      title: "Numerous Options",
      description:
        "Bet Your Way with Endless Options! NO matter your game, we've got the odds, the excitement, and the options just for you!",
      gradient: "bg-gradient-to-br from-[#232D39] to-[#000000]",
      textColor: "text-[#c4ff3e]",
      descColor: "text-gray-300",
      svgPlaceholder: <Eyeoptions />,
    },
    {
      title: "Instant Cashout",
      description:
        "Say goodbye to waiting! With Squads, you can cash out your funds instantly—any time, any day. Whether it's a weekend or midnight, your money is just a tap away.",
      gradient: "bg-gradient-to-br from-[#104333] to-[#28A981]",
      textColor: "text-[#c4ff3e]",
      descColor: "text-gray-200",
      svgPlaceholder: (
        <Image
          src="/images/moneyspray.png"
          alt="Cash icon"
          width={128}
          height={128}
          className="object-contain"
        />
      ),
    },
    {
      title: "Fast Deposit",
      description:
        "Don't let slow transactions hold you back. With Squads, you can deposit funds instantly and stay in the game. Your winning streak starts here!",
      gradient: "bg-[#FFFFFF]",
      textColor: "text-[#1a1f2e]",
      descColor: "text-gray-600",
      svgPlaceholder: <Phonesketch />,
    },
    {
      title: "Bonuses & Rewards",
      description:
        "No dey hide updates!!!! Invite your friends and family to join squads and get paid N1000 when they use your referral link!",
      gradient: "bg-gradient-to-b from-[#FFC2F7] to-[#FFFBFD]",
      textColor: "text-[#1a1f2e]",
      descColor: "text-gray-700",
      svgPlaceholder: <Geers />,
    },
  ]

  return (
    <section className="bg-[#1a1f2e] py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center mb-16">
          <h2 className="flex gap-4 text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            WHY THE STREET <F__K />
          </h2>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            WITH SQUADS
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Enjoy the swift and sweet benefits squads have for you. We are here
            for you 100% any day anytime!
          </p>
        </div>

        {/* Benefits cards - All overlapping in center */}
        <div className="max-w-7xl mx-auto relative flex items-center justify-center min-h-[600px]">
          {/* Card 1 - Numerous Options (Back left) */}
          <div
            className={`${benefits[0].gradient} rounded-3xl p-8 w-[320px] h-[450px] absolute -translate-x-[400px] -rotate-[15deg] hover:scale-105 transition-transform duration-300 shadow-2xl z-10`}
          >
            <div className="w-full h-32 mb-6 flex items-center justify-center">
              <div className="w-32 h-32 flex items-center justify-center">
                {benefits[0]?.svgPlaceholder}
              </div>
            </div>
            <h3
              className={`${benefits[0].textColor} font-black text-2xl mb-4 leading-tight`}
            >
              {benefits[0].title}
            </h3>
            <p className={`${benefits[0].descColor} text-sm leading-relaxed`}>
              {benefits[0].description}
            </p>
          </div>

          {/* Card 2 - Instant Cashout (Front left) */}
          <div
            className={`${benefits[1].gradient} rounded-3xl p-8 w-[320px] h-[450px] absolute -translate-x-[200px] -rotate-[8deg] hover:scale-105 transition-transform duration-300 shadow-2xl z-30`}
          >
            <div className="w-full h-32 mb-6 flex items-center justify-center">
              <div className="w-32 h-32 flex items-center justify-center">
                {benefits[1]?.svgPlaceholder}
              </div>
            </div>
            <h3
              className={`${benefits[1].textColor} font-black text-2xl mb-4 leading-tight`}
            >
              {benefits[1].title}
            </h3>
            <p className={`${benefits[1].descColor} text-sm leading-relaxed`}>
              {benefits[1].description}
            </p>
          </div>

          {/* Card 3 - Fast Deposit (Front right) */}
          <div
            className={`${benefits[2].gradient} rounded-3xl p-8 w-[320px] h-[450px] absolute translate-x-[200px] rotate-[8deg] hover:scale-105 transition-transform duration-300 shadow-2xl z-30`}
          >
            <div className="w-full h-32 mb-6 flex items-center justify-center">
              <div className="w-32 h-32 flex items-center justify-center">
                {benefits[2]?.svgPlaceholder}
              </div>
            </div>
            <h3
              className={`${benefits[2].textColor} font-black text-2xl mb-4 leading-tight`}
            >
              {benefits[2].title}
            </h3>
            <p className={`${benefits[2].descColor} text-sm leading-relaxed`}>
              {benefits[2].description}
            </p>
          </div>

          {/* Card 4 - Bonuses & Rewards (Back right) */}
          <div
            className={`${benefits[3].gradient} rounded-3xl p-8 w-[320px] h-[450px] absolute translate-x-[400px] rotate-[15deg] hover:scale-105 transition-transform duration-300 shadow-2xl z-10`}
          >
            <div className="w-full h-32 mb-6 flex items-center justify-center">
              <div className="w-32 h-32 flex items-center justify-center">
                {benefits[3]?.svgPlaceholder}
              </div>
            </div>
            <h3
              className={`${benefits[3].textColor} font-black text-2xl mb-4 leading-tight`}
            >
              {benefits[3].title}
            </h3>
            <p className={`${benefits[3].descColor} text-sm leading-relaxed`}>
              {benefits[3].description}
            </p>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 text-4xl opacity-30 animate-pulse">
        💎
      </div>
      <div className="absolute bottom-20 left-20 text-4xl opacity-30 animate-bounce">
        🚀
      </div>
    </section>
  )
}
