import Image from "next/image"
import BallIcon from "./assets/icons/ballIcon"
import Booticon from "./assets/icons/booticon"
import Gloveicon from "./assets/icons/gloveicon"
import Targeticon from "./assets/icons/targeticon"

export default function WinSection() {
  return (
    <section className="bg-[#f5f0e8] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Icons row */}
        <div className="flex justify-center gap-4 mb-8">
          <BallIcon />
          <Gloveicon />
          <Booticon />
          <Targeticon />
        </div>

        {/* Main headline */}
        <h2 className="text-[#141B23] text-center text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
          WIN UPTO <span className="relative inline-block">100X</span>
          <br />
          <span className="block mt-2">YOUR CASH. JUST PICK</span>
          <span className="block mt-2">MORE OR LESS</span>
        </h2>
        <br />
        <br />
        <div className="flex justify-center">
          <Image
            src="/images/entryImage.png"
            width={800}
            height={619}
            alt="items"
          />
        </div>
      </div>
    </section>
  )
}
