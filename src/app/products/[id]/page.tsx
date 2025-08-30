import Link from 'next/link';
import React from 'react'

export default async function ProductPage({
    params,
}: {
    params: Promise<{id: string}>;
}) {
  const {id} = await params;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-12 px-4 sm:px-6 lg:px-8 mt-9">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Product Details
          </h1>
          <p className="text-gray-600">Detailed information about your selected product</p>
        </div>

        {/* Product Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Product Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Product #{id}</h2>
                <p className="text-blue-100 opacity-90">Premium Edition</p>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{id}</span>
              </div>
            </div>
          </div>

          {/* Product Content */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-700">Product Information</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Category: Electronics</p>
                  <p className="text-sm text-gray-600">Brand: Premium Brand</p>
                  <p className="text-sm text-gray-600">Warranty: 2 Years</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-700">Pricing</h3>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <p className="text-2xl font-bold text-green-700">$299.99</p>
                  <p className="text-sm text-green-600">In stock • Free shipping</p>
                </div>
              </div>
            </div>

            {/* Live Time Display */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <p className="text-sm text-blue-700 font-medium mb-2">
                This page was rendered at:
              </p>
              <div className="text-2xl font-mono font-bold text-blue-800 bg-white py-2 px-4 rounded border border-blue-300 inline-block">
                {new Date().toLocaleTimeString()}
              </div>
              <p className="text-xs text-blue-600 mt-2">Updates every second</p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <Link href="/products" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200 text-sm">
                ← Back to Products
              </Link>
              
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Product ID: {id} • Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  )
}
