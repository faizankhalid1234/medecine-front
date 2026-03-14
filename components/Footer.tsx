import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>💊</span> MediCare
            </h3>
            <p className="text-gray-400">
              Your trusted online pharmacy. We provide genuine medicines with fast delivery.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/" className="hover:text-white">Medicines</Link></li>
              <li><Link href="/" className="hover:text-white">Categories</Link></li>
              <li><Link href="/" className="hover:text-white">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/" className="hover:text-white">FAQs</Link></li>
              <li><Link href="/" className="hover:text-white">Shipping Policy</Link></li>
              <li><Link href="/" className="hover:text-white">Returns</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="font-semibold text-white">Faizan Khalid</li>
              <li>📞 03029655325</li>
              <li>✉️ info@medicare.com</li>
              <li>📍 123 Medical Street, Health City</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 MediCare. All rights reserved.</p>
          <p className="mt-2">Owner: Faizan Khalid | Phone: 03029655325</p>
        </div>
      </div>
    </footer>
  )
}
