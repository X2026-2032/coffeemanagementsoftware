"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, Coffee, MapPin, Clock, Users } from "lucide-react"
import EditEmployer from "@/src/app/(managements_components)/EditEmpoloyer"
interface Cafe {
  id: string
  name: string
  address?: string
  phone?: string
  status?: "active" | "inactive"
  created_at?: string
}

export default function AdminCafesShopPage() {
  const [cafes, setCafes] = useState<Cafe[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/coffee_shops")
      .then((res) => res.json())
      .then((data) => {
        setCafes(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching cafes:", error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Coffee className="h-8 w-8 text-amber-600" />
                Gerenciar Cafeterias
              </h1>
              <p className="text-gray-600 mt-2">
                {cafes.length} {cafes.length === 1 ? "cafeteria cadastrada" : "cafeterias cadastradas"}
              </p>
            </div>
            <Link
              href="/dashboard/admin/coffee_shops/new"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              <Plus className="h-5 w-5" />
              Nova Cafeteria
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {cafes.length === 0 ? (
          // Empty State
          <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <Coffee className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhuma cafeteria cadastrada</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Comece adicionando sua primeira cafeteria para gerenciar seu negócio.
            </p>
            <Link
              href="/dashboard/admin/coffee_shops/new"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              <Plus className="h-5 w-5" />
              Adicionar Primeira Cafeteria
            </Link>
          </div>
        ) : (
          // Cafes Grid
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cafes.map((cafe) => (
              <Link key={cafe.id} href={`/dashboard/admin/coffee_shops/${cafe.id}`} className="group">
                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-200 border border-gray-100 hover:border-amber-200 group-hover:-translate-y-1">
                  {/* Cafe Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                        <Coffee className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
                          {cafe.name}
                        </h3>
                        <div className="flex items-center gap-1 mt-1">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              cafe.status === "active" ? "bg-green-400" : "bg-gray-400"
                            }`}
                          ></div>
                          <span className="text-sm text-gray-500 capitalize">{cafe.status || "ativo"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cafe Details */}
                  <div className="space-y-3">
                    {cafe.address && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-sm truncate">{cafe.address}</span>
                      </div>
                    )}

                    {cafe.phone && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{cafe.phone}</span>
                      </div>
                    )}

                    {cafe.created_at && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">
                          Criado em {new Date(cafe.created_at).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Indicator */}
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Clique para gerenciar</span>
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                        <svg
                          className="w-3 h-3 text-gray-400 group-hover:text-amber-600 transition-colors"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
