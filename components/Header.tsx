'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'

export default function Header() {
  const { cartCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    router.push('/')
    router.refresh()
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">💊</span>
            <span className="text-2xl font-bold text-primary-600">MediCare</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium">
              Home
            </Link>
            <Link href="/#products" className="text-gray-700 hover:text-primary-600 font-medium">
              Products
            </Link>
            <Link href="/#categories" className="text-gray-700 hover:text-primary-600 font-medium">
              Categories
            </Link>
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium">
              About
            </Link>
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="hidden md:block relative">
              <span className="text-2xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center px-1">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium hidden md:block">Hello, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 font-medium">
                  Login
                </Link>
                <Link href="/signup" className="hidden md:block bg-white border-2 border-primary-600 text-primary-600 px-4 py-2 rounded-lg hover:bg-primary-50 font-medium">
                  Sign Up
                </Link>
              </>
            )}
            
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="text-2xl">☰</span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-gray-700 hover:text-primary-600 py-2">
                Home
              </Link>
              <Link href="/#products" className="text-gray-700 hover:text-primary-600 py-2">
                Products
              </Link>
              <Link href="/#categories" className="text-gray-700 hover:text-primary-600 py-2">
                Categories
              </Link>
              <Link href="/" className="text-gray-700 hover:text-primary-600 py-2">
                About
              </Link>
              <Link href="/" className="text-gray-700 hover:text-primary-600 py-2">
                Contact
              </Link>
              <Link href="/cart" className="text-gray-700 hover:text-primary-600 py-2 flex items-center gap-2">
                🛒 Cart {cartCount > 0 && `(${cartCount})`}
              </Link>
              <Link href="/login" className="text-gray-700 hover:text-primary-600 py-2">
                Login
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
