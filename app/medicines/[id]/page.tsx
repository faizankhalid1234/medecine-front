'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { getMedicineImageUrl } from '@/lib/api'
import { useCart } from '@/context/CartContext'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://medecine-back.vercel.app/api'

interface Medicine {
  _id: string
  name: string
  genericName: string
  category: string
  price: number
  description: string
  manufacturer: string
  dosage: string
  stock: number
  image: string
  prescriptionRequired: boolean
}

export default function MedicineDetail() {
  const params = useParams()
  const router = useRouter()
  const { addToCart } = useCart()
  const [medicine, setMedicine] = useState<Medicine | null>(null)
  const [added, setAdded] = useState(false)
  const [loading, setLoading] = useState(true)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchMedicine()
    }
  }, [params.id])

  const fetchMedicine = async () => {
    try {
      const response = await axios.get(`${API_URL}/medicines/${params.id}`)
      setMedicine(response.data)
    } catch (error) {
      console.error('Error fetching medicine:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!medicine) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Medicine not found</h1>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="mb-6 text-primary-600 hover:text-primary-700 flex items-center gap-2"
      >
        ← Back
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3 bg-gray-100 p-8 flex items-center justify-center">
            <div className="relative w-full h-64 rounded-lg overflow-hidden">
              {!imgError ? (
                <Image
                  src={getMedicineImageUrl(medicine)}
                  alt={medicine.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover rounded-lg"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center rounded-lg">
                  <span className="text-8xl">💊</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="md:w-2/3 p-8">
            <div className="mb-4">
              {medicine.prescriptionRequired && (
                <span className="inline-block bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                  Prescription Required
                </span>
              )}
              <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full ml-2 mb-2">
                In Stock ({medicine.stock} units)
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-2">{medicine.name}</h1>
            <p className="text-lg text-gray-600 mb-4">Generic: {medicine.genericName}</p>
            
            <div className="mb-6">
              <span className="text-4xl font-bold text-primary-600">₹{medicine.price}</span>
            </div>

            <div className="border-t border-b border-gray-200 py-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Product Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="font-semibold">{medicine.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Manufacturer</p>
                  <p className="font-semibold">{medicine.manufacturer}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Dosage</p>
                  <p className="font-semibold">{medicine.dosage}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Stock Available</p>
                  <p className="font-semibold">{medicine.stock} units</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
              <p className="text-gray-700 leading-relaxed">{medicine.description}</p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  addToCart({
                    _id: medicine._id,
                    name: medicine.name,
                    price: medicine.price,
                    image: medicine.image,
                    prescriptionRequired: medicine.prescriptionRequired,
                  })
                  setAdded(true)
                  setTimeout(() => setAdded(false), 2000)
                }}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition ${added ? 'bg-green-600 text-white' : 'bg-primary-600 text-white hover:bg-primary-700'}`}
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={() => {
                  addToCart({
                    _id: medicine._id,
                    name: medicine.name,
                    price: medicine.price,
                    image: medicine.image,
                    prescriptionRequired: medicine.prescriptionRequired,
                  })
                  router.push('/cart')
                }}
                className="flex-1 bg-white border-2 border-primary-600 text-primary-600 py-3 px-6 rounded-lg font-semibold hover:bg-primary-50 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
