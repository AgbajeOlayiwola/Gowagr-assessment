'use client'

import Image from "next/image"
import Logosvg from "./assets/icons/logosvg"
import { useEffect, useRef } from "react"

interface Testimonial {
  username: string
  text: string
  avatar: string
  bgColor: string
  hasImage: boolean
  image?: string
  textColor?: string
}

export default function TestimonialsSection() {
  const scrollRef1 = useRef<HTMLDivElement>(null)
  const scrollRef2 = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scroll1 = scrollRef1.current
    const scroll2 = scrollRef2.current

    if (!scroll1 || !scroll2) return

    const scrollSpeed = 1
    let animationFrame1: number
    let animationFrame2: number

    const autoScroll1 = () => {
      if (scroll1) {
        scroll1.scrollLeft += scrollSpeed
        if (scroll1.scrollLeft >= scroll1.scrollWidth / 2) {
          scroll1.scrollLeft = 0
        }
      }
      animationFrame1 = requestAnimationFrame(autoScroll1)
    }

    const autoScroll2 = () => {
      if (scroll2) {
        scroll2.scrollLeft += scrollSpeed
        if (scroll2.scrollLeft >= scroll2.scrollWidth / 2) {
          scroll2.scrollLeft = 0
        }
      }
      animationFrame2 = requestAnimationFrame(autoScroll2)
    }

    animationFrame1 = requestAnimationFrame(autoScroll1)
    animationFrame2 = requestAnimationFrame(autoScroll2)

    return () => {
      cancelAnimationFrame(animationFrame1)
      cancelAnimationFrame(animationFrame2)
    }
  }, [])

  const testimonials = [
    {
      username: '@ivnojulce',
      text: 'First time playing on squad. First of many🔥 #Squadsgame',
      avatar: '/images/profile-1.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
    {
      username: '@moi_Official',
      text: 'Broooo I just noticed squads used the picture of GOAT for Lionel Messi in their platform and it\'s bursting my brain🤯 #Squadsgame',
      avatar: '/images/profile-2.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
    {
      username: '@Olfbev',
      text: 'Stay humble haaland after 0-4 defeat against spurs 😂#THUTOT',
      avatar: '/images/profile-3.png',
      bgColor: 'bg-[#1f2937]',
      image: '/images/haaland.png',
      hasImage: true,
    },
    {
      username: '@tesdco__',
      text: 'Them say nah squad money dey now o. I don leave ********* for you nah🔥 #Squadsgame',
      avatar: '/images/profile-5.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
    {
      username: '@sabipknoxchii-ina-7zi@c8wM',
      text: '3 Ws in a row for my picks jhor💪 Weekend go soft again🔥 #Squadsgame',
      avatar: '/images/profile-6.png',
      bgColor: 'bg-[#111827]',
      image: '/images/crying.png',
      hasImage: true,
    },
    {
      username: '@Kwame2h0914',
      text: '@SquadsDFS is real gee is here 🤩😆🔥🔥🔥🔥🔥🔥🔥 #Squadsgame',
      avatar: '/images/profile-1.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
  ]

  const testimonials2 = [
    {
      username: '@premierleague',
      text: 'Remaining fixtures for the Premier League\'s top two... #TheRunIn',
      avatar: '/images/profile-2.png',
      bgColor: 'bg-white',
      image: '/images/run-in.png',
      hasImage: true,
      textColor: 'text-[#1a1f2e]',
    },
    {
      username: '@moi_Official',
      text: 'Broooo I just noticed squads used the picture of GOAT for Lionel Messi in their platform and it\'s bursting my brain🧠 #squadsgame',
      avatar: '/images/profile-3.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
    {
      username: '@Brian_omo',
      text: 'love the way @SquadsNG Actual stay winning🥰 people doing implementation big up fr and big up too',
      avatar: '/images/profile-5.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
    {
      username: '@VandyofNaija',
      text: 'Vandyofnaija just 4upled my stake, make this 2k turn 10k abeg🙏',
      avatar: '/images/profile-6.png',
      bgColor: 'bg-[#1f2937]',
      image: '/images/posts.png',
      hasImage: true,
    },
    {
      username: '@squad_user',
      text: 'First time playing on squad. First of many🔥 #Squadsgame',
      avatar: '/images/profile-1.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
    {
      username: '@smithy',
      text: 'Stay humble haaland after dat defeat against spurs 🤣#THUTOT',
      avatar: '/images/profile-2.png',
      bgColor: 'bg-[#1f2937]',
      hasImage: false,
    },
  ]

  const renderCard = (testimonial: Testimonial, index: number) => (
    <div
      key={index}
      className={`${testimonial.bgColor} rounded-2xl p-5 flex-shrink-0 w-[320px] border border-gray-700/50`}
    >
      {/* Image for testimonials with images */}
      {testimonial.hasImage && testimonial.image && (
        <div className="w-full h-56 rounded-xl mb-4 overflow-hidden relative">
          <Image
            src={testimonial.image}
            alt="Post image"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* User info */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gray-700 rounded-full overflow-hidden relative flex-shrink-0">
          {testimonial.avatar && (
            <Image
              src={testimonial.avatar}
              alt={testimonial.username}
              fill
              className="object-cover"
            />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className={`${testimonial.textColor || 'text-white'} font-semibold text-sm truncate`}>
            {testimonial.username}
          </div>
        </div>
        <div className="text-gray-500 text-xs flex-shrink-0">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </div>
      </div>

      {/* Testimonial text */}
      <p className={`${testimonial.textColor || 'text-white'} text-sm leading-relaxed mb-4`}>
        {testimonial.text}
      </p>

      {/* Footer with logo and verification */}
      <div className="flex items-center justify-between text-xs pt-2">
        <div className="flex items-center gap-1.5 text-[#c4ff3e]">
          <div className="w-4 h-4">
            <Logosvg />
          </div>
          <span className="font-medium">Squads</span>
          <svg className="w-3.5 h-3.5 text-[#c4ff3e]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  )

  return (
    <section className="bg-[#1a1f2e] py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            WORDS ON THE STREET
          </h2>
          <div className="w-32 h-1 bg-[#c4ff3e] mx-auto rounded-full"></div>
        </div>

        {/* First Row - Auto-scrolling */}
        <div className="mb-6 overflow-hidden">
          <div
            ref={scrollRef1}
            className="flex gap-4 overflow-x-hidden"
            style={{ scrollBehavior: 'auto' }}
          >
            {[...testimonials, ...testimonials].map((testimonial, index) =>
              renderCard(testimonial, index)
            )}
          </div>
        </div>

        {/* Second Row - Auto-scrolling */}
        <div className="overflow-hidden">
          <div
            ref={scrollRef2}
            className="flex gap-4 overflow-x-hidden"
            style={{ scrollBehavior: 'auto' }}
          >
            {[...testimonials2, ...testimonials2].map((testimonial, index) =>
              renderCard(testimonial, index)
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
