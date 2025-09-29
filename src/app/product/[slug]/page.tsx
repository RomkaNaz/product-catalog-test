import React from "react";
import { Metadata } from "next";
import Link from "next/link";

import { ProductDetail, RelatedProducts } from "@/components";

import { getProduct, getRelatedProducts } from "@/lib/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }

  return {
    title: `${product.title} - Product Catalog`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [
        {
          url: product.image?.asset?._ref
            ? `/api/image?ref=${product.image.asset._ref}`
            : "/placeholder-image.svg",
          width: 800,
          height: 600,
          alt: product.image?.alt || product.title,
        },
      ],
    },
  };
}

const ProductPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const product = await getProduct(slug);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Product not found
          </h1>
          <p className="text-gray-600 mb-6">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // Fetch related products
  const relatedProducts = await getRelatedProducts(product._id, product.category, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          ← Back to Products
        </Link>
        <ProductDetail product={product} />
        <RelatedProducts products={relatedProducts} category={product.category} />
      </div>
    </div>
  );
};

export default ProductPage;
