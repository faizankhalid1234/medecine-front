export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Your Health, Our Priority
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Buy genuine medicines online with fast delivery. Trusted by thousands of customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Shop Now
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
