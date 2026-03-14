'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { getMedicineImageUrl } from '@/lib/api'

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

interface MedicineCardProps {
  medicine: Medicine
}

export default function MedicineCard({ medicine }: MedicineCardProps) {
  const imageUrl = getMedicineImageUrl(medicine);
  const [imgError, setImgError] = useState(false);
  
  return (
    <Link href={`/medicines/${medicine._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden h-full flex flex-col">
        <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
          {!imgError ? (
            <Image
              src={imageUrl}
              alt={medicine.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
              <span className="text-6xl">💊</span>
            </div>
          )}
        </div>
        
        <div className="p-4 flex-1 flex flex-col">
          <div className="mb-2">
            {medicine.prescriptionRequired && (
              <span className="inline-block bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded mb-2">
                Rx Required
              </span>
            )}
          </div>
          
          <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">
            {medicine.name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{medicine.genericName}</p>
          <p className="text-xs text-gray-500 mb-3 line-clamp-2">{medicine.description}</p>
          
          <div className="mt-auto">
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl font-bold text-primary-600">₹{medicine.price}</span>
              <span className="text-xs text-gray-500">{medicine.category}</span>
            </div>
            
            <button className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
