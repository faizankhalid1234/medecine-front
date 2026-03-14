'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import MedicineCard from '@/components/MedicineCard'
import CategoryFilter from '@/components/CategoryFilter'
import SearchBar from '@/components/SearchBar'
import Hero from '@/components/Hero'
import { api } from '@/lib/api'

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

export default function Home() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [syncing, setSyncing] = useState(false)
  const [syncMsg, setSyncMsg] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchMedicines()
  }, [selectedCategory, searchQuery, currentPage])

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/categories`)
      const categoryNames = response.data.map((cat: any) => cat.name)
      setCategories(categoryNames)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchMedicines = async () => {
    setLoading(true)
    try {
      const params: any = { page: currentPage, limit: 12 }
      if (selectedCategory) params.category = selectedCategory
      if (searchQuery) params.search = searchQuery

      const response = await axios.get(`${API_URL}/medicines`, { params })
      setMedicines(response.data.medicines)
      setTotalPages(response.data.totalPages)
    } catch (error) {
      console.error('Error fetching medicines:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handleSyncFda = async () => {
    setSyncing(true)
    setSyncMsg('')
    try {
      const res = await api.medicines.syncFda(30) as { message?: string; added?: number }
      setSyncMsg(res.message || `Added ${res.added ?? 0} medicines from FDA`)
      fetchMedicines()
    } catch (err: any) {
      setSyncMsg(err?.message || 'Sync failed')
    } finally {
      setSyncing(false)
    }
  }

  return (
    <div className="bg-gray-50">
      <Hero />
      
      <div className="container mx-auto px-4 py-8">
        <div id="products" className="mb-8 scroll-mt-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Browse Medicines</h2>
          <div id="categories" className="flex flex-col md:flex-row gap-4 mb-6 scroll-mt-20">
            <div className="flex-1">
              <SearchBar onSearch={handleSearch} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleSyncFda}
                disabled={syncing}
                className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {syncing ? 'Syncing...' : 'Load from FDA API'}
              </button>
              {syncMsg && <span className="text-sm text-gray-600">{syncMsg}</span>}
            </div>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : medicines.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg mb-4">No medicines found. Try adjusting your search or filters.</p>
            <button
              onClick={handleSyncFda}
              disabled={syncing}
              className="px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 disabled:opacity-50"
            >
              {syncing ? 'Loading...' : 'Load Medicines from FDA API'}
            </button>
            {syncMsg && <p className="mt-3 text-sm text-gray-600">{syncMsg}</p>}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {medicines.map((medicine) => (
                <MedicineCard key={medicine._id} medicine={medicine} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
