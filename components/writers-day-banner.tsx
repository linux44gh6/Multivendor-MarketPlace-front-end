import Link from "next/link"

export function WritersDayBanner() {
  return (
    <section
      className="relative bg-cover bg-center h-96 flex items-center overflow-hidden"
      style={{
        backgroundImage: "url('/Hero.png')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-transparent"></div>

      <div className="container h-full flex items-center relative z-10">
        <div className="flex flex-col justify-center h-full max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Shop Premium <span className="text-teal-500">Products</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100">
            Curated collections of high-quality items for every need. Fast shipping, easy returns, guaranteed
            satisfaction.
          </p>

          <div className="flex gap-4">
            <Link
              href="/products"
              className="inline-block bg-teal-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-teal-400 transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/products"
              className="inline-block bg-white/20 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/30 transition-colors border border-white/40"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
