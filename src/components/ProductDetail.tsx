import Image from 'next/image'

import { getImageUrl } from '@/lib/products'

import { Product } from '@/interfaces'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const imageUrl = getImageUrl(product.image)

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
        {/* Product Image */}
        <div className="relative">
          <div className="relative h-[33vh] lg:h-[100%] w-full">
            <Image
              src={imageUrl}
              alt={product.image.alt || product.title}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {!product.availability && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                <span className="text-white font-semibold text-xl">Out of Stock</span>
              </div>
            )}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium">
                {product.category}
              </span>
            </div>

            {/* Product Title */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {product.description}
              </p>
            </div>

            {/* Availability Status */}
            <div className="mb-6">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${
                  product.availability ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className={`font-medium ${
                  product.availability ? 'text-green-700' : 'text-red-700'
                }`}>
                  {product.availability ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              disabled={!product.availability}
              className={`w-full py-3 px-6 rounded-lg font-semibold text-lg transition-colors ${
                product.availability
                  ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {product.availability ? 'Add to Cart' : 'Out of Stock'}
            </button>
            
            <button
              disabled={!product.availability}
              className={`w-full py-3 px-6 rounded-lg font-medium border transition-colors ${
                product.availability
                  ? 'border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                  : 'border-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {product.availability ? 'Add to Wishlist' : 'Unavailable'}
            </button>
          </div>
        </div>
      </div>

      {/* Additional Product Details */}
      <div className="border-t bg-gray-50 px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-2">Free Shipping</h3>
            <p className="text-sm text-gray-600">On orders over $50</p>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-2">Easy Returns</h3>
            <p className="text-sm text-gray-600">30-day return policy</p>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-2">Customer Support</h3>
            <p className="text-sm text-gray-600">24/7 help available</p>
          </div>
        </div>
      </div>
    </div>
  )
}
