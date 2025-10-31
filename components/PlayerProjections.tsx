import { PlayerProp } from "@/lib/types"
import Image from "next/image"
import Projections from "./assets/icons/projections"

interface PlayerProjectionsProps {
  props: PlayerProp[]
}

export default function PlayerProjections({ props }: PlayerProjectionsProps) {
  const PlayerCard = ({ prop }: { prop: PlayerProp }) => (
    <div className="bg-[#1F2937] rounded-2xl p-6 hover:bg-[#243040] transition-all duration-300 border border-gray-700/50 flex-shrink-0 w-[400px]">
      <div className="flex items-center gap-4">
        {/* Player image */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-600 flex-shrink-0 ring-2 ring-gray-600">
          {prop.player.imageUrl128 && (
            <Image
              src={prop.player.imageUrl128}
              alt={prop.player.name}
              fill
              className="object-cover"
            />
          )}
        </div>

        {/* Player info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-base mb-0.5 truncate">
            {prop.player.name}
          </h3>
          <p className="text-gray-400 text-sm mb-2">
            {prop.game.homeTeam.abbreviation} - {prop.player.position}
          </p>
          <p className="text-gray-500 text-xs">
            vs. {prop.game.homeTeam.id === prop.player.team.id
              ? prop.game.awayTeam.abbreviation
              : prop.game.homeTeam.abbreviation} on
          </p>
          <p className="text-gray-500 text-xs">
            {new Date(prop.game.startDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit'
            })}
          </p>
        </div>

        {/* Stats and buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="bg-[#20262E] p-4 border-2 rounded-2xl border-[#2F3843] flex justify-center items-center flex-col">
            <div className="text-white font-black text-[24px] leading-none">
              {prop.props[0]?.betPoints || '0'}
            </div>
            <div className="text-gray-400 text-xs text-center leading-tight mt-1">
              Shots on
              <br />
              Target
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {prop.props[0]?.lines.map((line) => (
              <button
                key={line.id}
                disabled={!line.isAvailable}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                  line.selectionLine === "over"
                    ? "bg-transparent text-white border border-white hover:bg-white hover:text-[#1F2937]"
                    : "bg-transparent text-white border border-white hover:bg-white hover:text-[#1F2937]"
                } ${!line.isAvailable && "opacity-50 cursor-not-allowed"}`}
              >
                {line.selectionLine === "over" ? "More ↑" : "Less ↓"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section className="bg-[#1a1f2e] py-16 sm:py-20 lg:py-24 relative pt-20 overflow-hidden">
      {/* Top right diagonal slant */}
      <div className="absolute top-0 right-0 w-[100%] h-0 border-t-[84.2px] border-t-[#f5f0e8] border-l-[100px] border-l-transparent"></div>

      {/* Top decorative banner */}
      <div className="absolute -top-2 left-0 right-0 h-24">
        <div className="bg-[#c4ff3e] py-9 rotate-3 absolute -left-16 -right-16 top-1/2">
          <div className="flex items-center gap-8 animate-scroll whitespace-nowrap">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-8 text-[#1a1f2e] font-black text-lg"
              >
                <span className="flex items-center gap-2">
                  ⚽ DRIBBLE <span className="text-2xl">⚽</span>
                </span>
                <span className="flex items-center gap-2">
                  🎯 SHOTS <span className="text-2xl">🎯</span>
                </span>
                <span className="flex items-center gap-2">
                  🧤 GOALIE-SAVES <span className="text-2xl">🧤</span>
                </span>
                <span className="flex items-center gap-2">
                  ⚡ TACKLES <span className="text-2xl">⚡</span>
                </span>
                <span className="flex items-center gap-2">
                  🚫 FOULS <span className="text-2xl">🚫</span>
                </span>
                <span className="flex items-center gap-2">
                  ⚽ GOALS <span className="text-2xl">⚽</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-12">
        <div className="w-full mt-[20%] text-start">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            NUMEROURS
            <br />
            <div className="flex gap-3">
              PLAYER <Projections />
            </div>
          </h2>
          <p className="text-gray-400 text-start sm:text-lg mb-[10%]">
            Available player stats categories for you to pick from.
            <br />
            Shots, goals, assists, saves, passes, and more.
          </p>

          {/* Decorative emoji */}
          <div className="absolute right-1/4 top-1/4 text-4xl animate-bounce">
            ⚡
          </div>
        </div>
      </div>

      {/* Player cards carousel - 3 rows with different speeds - Full width */}
      <div className="space-y-6 w-full">
        {/* Row 1 - Fast speed */}
        <div className="overflow-hidden">
          <div className="flex gap-4 animate-scroll-fast">
            {[...props.slice(0, 3), ...props.slice(0, 3), ...props.slice(0, 3)].map((prop, index) => (
              <PlayerCard key={`row1-${prop.groupId}-${index}`} prop={prop} />
            ))}
          </div>
        </div>

        {/* Row 2 - Medium speed */}
        <div className="overflow-hidden">
          <div className="flex gap-4 animate-scroll-medium">
            {[...props.slice(3, 6), ...props.slice(3, 6), ...props.slice(3, 6)].map((prop, index) => (
              <PlayerCard key={`row2-${prop.groupId}-${index}`} prop={prop} />
            ))}
          </div>
        </div>

        {/* Row 3 - Slow speed */}
        <div className="overflow-hidden">
          <div className="flex gap-4 animate-scroll-slow">
            {[...props.slice(6, 9), ...props.slice(6, 9), ...props.slice(6, 9)].map((prop, index) => (
              <PlayerCard key={`row3-${prop.groupId}-${index}`} prop={prop} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom decorative emoji */}
      <div className="absolute bottom-8 right-8 text-5xl opacity-50">🎯</div>
    </section>
  )
}
