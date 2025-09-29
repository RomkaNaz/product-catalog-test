import Image from 'next/image'
import Link from 'next/link'

import { getImageUrl } from '@/lib/products'

import { Product } from '@/interfaces'

interface RelatedProductsProps {
  products: Product[]
  category: string
}

const categoryLabels: Record<string, string> = {
  'electronics': 'Electronics',
  'clothing': 'Clothing',
  'home-garden': 'Home & Garden',
  'sports': 'Sports',
  'books': 'Books',
  'beauty': 'Beauty',
  'toys': 'Toys',
  'other': 'Other'
}

export default function RelatedProducts({ products, category }: RelatedProductsProps) {
  if (products.length === 0) {
    return null
  }

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          More {categoryLabels[category] || category}
        </h2>
        <Link 
          href={`/?category=${category}`}
          className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
        >
          View all →
        </Link>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          const imageUrl = getImageUrl(product.image)
          
          return (
            <Link 
              key={product._id} 
              href={`/product/${product.slug.current}`}
              className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={imageUrl}
                  alt={product.image.alt || product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {!product.availability && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">Out of Stock</span>
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                  {product.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className={`w-2 h-2 rounded-full ${
                    product.availability ? 'bg-green-500' : 'bg-red-500'
                  }`}></div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
