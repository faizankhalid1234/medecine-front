'use client'

import { useCallback, useEffect, useState } from 'react'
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

export default function HomePageClient() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [syncing, setSyncing] = useState(false)
  const [syncMsg, setSyncMsg] = useState('')

  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/categories`)
      const categoryNames = response.data.map((cat: any) => cat.name)
      setCategories(categoryNames)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }, [])

  const fetchMedicines = useCallback(async () => {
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
  }, [currentPage, searchQuery, selectedCategory])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  useEffect(() => {
    fetchMedicines()
  }, [fetchMedicines])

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
      const res = (await api.medicines.syncFda(30)) as { message?: string; added?: number }
      setSyncMsg(res.message || `Added ${res.added ?? 0} medicines from FDA`)
      fetchMedicines()
    } catch (err: any) {
      setSyncMsg(err?.message || 'Sync failed')
    } finally {
      setSyncing(false)
    }
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      <Hero />

      <div className="container mx-auto px-4 py-8">
        <div id="products" className="mb-8 scroll-mt-20">
          <h2 className="mb-4 text-3xl font-bold text-gray-800 dark:text-gray-100">Browse Medicines</h2>
          <div id="categories" className="mb-6 flex scroll-mt-20 flex-col gap-4 md:flex-row">
            <div className="flex-1">
              <SearchBar onSearch={handleSearch} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleSyncFda}
                disabled={syncing}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {syncing ? 'Syncing...' : 'Load from FDA API'}
              </button>
              {syncMsg && <span className="text-sm text-gray-600 dark:text-gray-400">{syncMsg}</span>}
            </div>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary-600"></div>
          </div>
        ) : medicines.length === 0 ? (
          <div className="py-20 text-center">
            <p className="mb-4 text-lg text-gray-500 dark:text-gray-400">
              No medicines found. Try adjusting your search or filters.
            </p>
            <button
              onClick={handleSyncFda}
              disabled={syncing}
              className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            >
              {syncing ? 'Loading...' : 'Load Medicines from FDA API'}
            </button>
            {syncMsg && <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{syncMsg}</p>}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {medicines.map((medicine) => (
                <MedicineCard key={medicine._id} medicine={medicine} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-900 dark:hover:bg-gray-800"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-700 dark:text-gray-300">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-900 dark:hover:bg-gray-800"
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
