import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'

import { Product } from '@/interfaces'

export async function getProducts(): Promise<Product[]> {
  const query = `*[_type == "product"] {
    _id,
    title,
    description,
    image {
      _type,
      alt,
      asset {
        _ref,
        _type
      }
    },
    category,
    price,
    availability,
    slug {
      _type,
      current
    }
  }`

  try {
    const products: Product[] = await client.fetch(query)
    // Filter out products without valid images
    return products.filter((product: Product) => product.image && product.image.asset && product.image.asset._ref)
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  const query = `*[_type == "product" && slug.current == $slug][0] {
    _id,
    title,
    description,
    image {
      _type,
      alt,
      asset {
        _ref,
        _type
      }
    },
    category,
    price,
    availability,
    slug {
      _type,
      current
    }
  }`

  try {
    const product: Product | null = await client.fetch(query, { slug })
    return product
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

export async function getRelatedProducts(currentProductId: string, category: string, limit: number = 4): Promise<Product[]> {
  const query = `*[_type == "product" && category == $category && _id != $currentProductId] | order(_createdAt desc) [0...$limit] {
    _id,
    title,
    description,
    image {
      _type,
      alt,
      asset {
        _ref,
        _type
      }
    },
    category,
    price,
    availability,
    slug {
      _type,
      current
    }
  }`

  try {
    const products: Product[] = await client.fetch(query, { 
      category, 
      currentProductId, 
      limit 
    })
    return products.filter(product => product.image && product.image.asset && product.image.asset._ref)
  } catch (error) {
    console.error('Error fetching related products:', error)
    return []
  }
}

export function getImageUrl(image: Product['image']) {
  // Handle cases where image asset reference is missing or malformed
  if (!image || !image.asset || !image.asset._ref) {
    return '/placeholder-image.svg' // Fallback placeholder
  }
  
  try {
    const url = urlFor(image).url()
    return url
  } catch (error) {
    console.warn('Error generating image URL:', error)
    return '/placeholder-image.svg' // Fallback placeholder
  }
}
