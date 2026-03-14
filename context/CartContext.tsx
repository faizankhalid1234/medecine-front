'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface CartItem {
  _id: string
  name: string
  price: number
  quantity: number
  image?: string
  prescriptionRequired?: boolean
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>, qty?: number) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE = 'medecine_cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE)
      if (stored) setCart(JSON.parse(stored))
    } catch (e) {}
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) localStorage.setItem(CART_STORAGE, JSON.stringify(cart))
  }, [cart, mounted])

  const addToCart = (item: Omit<CartItem, 'quantity'>, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(p => p._id === item._id)
      if (existing) {
        return prev.map(p =>
          p._id === item._id ? { ...p, quantity: p.quantity + qty } : p
        )
      }
      return [...prev, { ...item, quantity: qty }]
    })
  }

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(p => p._id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return removeFromCart(id)
    setCart(prev =>
      prev.map(p => (p._id === id ? { ...p, quantity } : p))
    )
  }

  const clearCart = () => setCart([])

  const cartCount = cart.reduce((sum, p) => sum + p.quantity, 0)
  const cartTotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0)

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
