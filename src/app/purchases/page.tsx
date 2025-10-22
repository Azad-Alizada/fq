'use client'

import { useEffect, useState } from 'react'
import { formatCurrency } from '@/lib/utils'

interface PurchaseItem {
  id: string
  productId: string
  warehouseId: string
  quantity: number
  unitPrice: number
  lineTotal: number
  product: {
    id: string
    name: string
    sku: string
  }
}

interface Purchase {
  id: string
  supplierId: string
  warehouseId: string
  docNumber: string | null
  docDate: string
  status: 'DRAFT' | 'POSTED' | 'CANCELLED'
  totalAmount: number
  notes: string | null
  createdAt: string
  supplier: {
    id: string
    name: string
  }
  warehouse: {
    id: string
    name: string
  }
  items: PurchaseItem[]
}

interface PurchasesResponse {
  purchases: Purchase[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export default function PurchasesPage() {
  const [data, setData] = useState<PurchasesResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchPurchases()
  }, [status, page])

  const fetchPurchases = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '10',
        ...(status && { status }),
      })
      const response = await fetch(`/api/purchases?${params}`)
      const result = await response.json()
      setData(result)
    } catch (error) {
      console.error('Error fetching purchases:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePostPurchase = async (purchaseId: string) => {
    try {
      const response = await fetch(`/api/purchases/${purchaseId}/post`, {
        method: 'POST',
      })
      
      if (response.ok) {
        fetchPurchases() // Refresh the list
      } else {
        const error = await response.json()
        alert(`Error: ${error.error}`)
      }
    } catch (error) {
      console.error('Error posting purchase:', error)
      alert('Failed to post purchase')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DRAFT':
        return 'bg-yellow-100 text-yellow-800'
      case 'POSTED':
        return 'bg-green-100 text-green-800'
      case 'CANCELLED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading purchases...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Purchases</h1>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
              New Purchase
            </button>
          </div>
          
          <div className="mt-4">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="DRAFT">Draft</option>
              <option value="POSTED">Posted</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {data && (
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {data.purchases.map((purchase) => (
                <li key={purchase.id}>
                  <div className="px-4 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4">
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {purchase.docNumber || `Purchase #${purchase.id.slice(-8)}`}
                            </p>
                            <p className="text-sm text-gray-500">
                              Supplier: {purchase.supplier.name} | Warehouse: {purchase.warehouse.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              Date: {new Date(purchase.docDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(purchase.status)}`}>
                              {purchase.status}
                            </span>
                          </div>
                        </div>
                        
                        <div className="mt-2">
                          <p className="text-sm text-gray-600">
                            Items: {purchase.items.length} | Total: {formatCurrency(purchase.totalAmount)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {purchase.status === 'DRAFT' && (
                          <button
                            onClick={() => handlePostPurchase(purchase.id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm font-medium"
                          >
                            Post
                          </button>
                        )}
                        <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                          View
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">
                          Edit
                        </button>
                      </div>
                    </div>
                    
                    {purchase.items.length > 0 && (
                      <div className="mt-3 border-t pt-3">
                        <div className="text-sm text-gray-600 mb-2">Items:</div>
                        <div className="space-y-1">
                          {purchase.items.slice(0, 3).map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span>{item.product.name} ({item.product.sku})</span>
                              <span>
                                {item.quantity} × {formatCurrency(item.unitPrice)} = {formatCurrency(item.lineTotal)}
                              </span>
                            </div>
                          ))}
                          {purchase.items.length > 3 && (
                            <div className="text-sm text-gray-500">
                              ... and {purchase.items.length - 3} more items
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data && data.pagination.pages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {((data.pagination.page - 1) * data.pagination.limit) + 1} to{' '}
              {Math.min(data.pagination.page * data.pagination.limit, data.pagination.total)} of{' '}
              {data.pagination.total} results
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === data.pagination.pages}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}