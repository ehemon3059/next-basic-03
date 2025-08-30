import Link from 'next/link'
import React from 'react'

export default function ProductPage() {
  return (



    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-2xl overflow-hidden p-8">
        <div className="text-center mb-8">
          <h4 className="text-3xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Product List
          </h4>
          <p className="text-gray-600">Browse our amazing products</p>
        </div>
        
        <div className="space-y-4">
          {[1, 2, 3, 4].map((productId) => (
            <Link
              key={productId}
              href={`/products/${productId}`}
              className="block w-full p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-300 hover:translate-y-[-2px] group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                    <span className="text-blue-600 font-semibold">{productId}</span>
                  </div>
                  <span className="text-md font-medium text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    Product {productId}
                  </span>
                </div>
                <svg 
                  className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">Total: 4 products available</p>
        </div>
      </div>
    </div>
  );
}
