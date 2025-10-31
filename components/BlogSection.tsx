import Image from "next/image"
import Gangsvg from "./assets/icons/Gangsvg"

export default function BlogSection() {
  const blogPosts = [
    {
      image: "/images/sneakyinage.png",
      category: "New",
      categoryColor: "#218208",
      title: "Introducing: The new way to win money on sports",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Proin et lorem placerat sapien...",
    },
    {
      image: "/images/depositImage.png",
      category: "Tips",
      categoryColor: "#FD89ED",
      title:
        "From signing up to enjoying our sweet benefits, it only takes a few...",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Proin et lorem placerat sapien...",
    },
    {
      image: "/images/afterImage.png",
      category: "News",
      categoryColor: "#6DE0E7",
      title: "Squads Game: Win real money with your football knowledge",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Proin et lorem placerat sapien...",
    },
  ]

  return (
    <section className="bg-[#1a1f2e] py-16 sm:py-20 lg:py-24 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-4xl mx-auto text-center mb-12 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 flex gap-2">
            Latest from the <Gangsvg />
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Subscribe to get latest gist from Wagrin
          </p>
        </div>

        {/* Blog cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-[#262d42] rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="h-48 relative overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div
                  className="inline-block text-xs font-bold mb-3"
                  style={{ color: post.categoryColor }}
                >
                  {post.category}
                </div>
                <h3 className="text-white font-bold text-lg mb-3 line-clamp-2 group-hover:text-[#c4ff3e] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="bg-[#D0F091] text-[#1a1f2e] px-8 py-4 rounded-[6px] font-bold text-base hover:bg-[#b3ee2d] transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform">
            Read more on blog
          </button>
        </div>
      </div>

      {/* Decorative testimonials section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-7xl mx-auto relative">
          {/* Handwritten text */}

          {/* Mock testimonial cards */}
          <div className="flex justify-center">
            <Image
              src="/images/fthestreets.png"
              width={1199}
              height={665}
              alt="squad up"
            />
          </div>
          {/* CTA */}
          <div className="text-center -mt-37">
            <button className="bg-[#D0F091] px-5 text-[#1a1f2e] px-8 py-4 rounded-[6px] font-bold text-base hover:bg-[#b3ee2d] transition-colors shadow-lg">
              Sign Up on Squads 💸
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
