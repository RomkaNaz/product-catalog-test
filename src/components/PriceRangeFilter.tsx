'use client'

interface PriceRangeFilterProps {
  minPrice: number | undefined
  maxPrice: number | undefined
  onMinPriceChange: (price: number | undefined) => void
  onMaxPriceChange: (price: number | undefined) => void
  maxPriceLimit: number
}

export default function PriceRangeFilter({ 
  minPrice, 
  maxPrice, 
  onMinPriceChange, 
  onMaxPriceChange, 
  maxPriceLimit 
}: PriceRangeFilterProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Range</h3>
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <label htmlFor="min-price" className="text-sm font-medium text-gray-700 min-w-[40px]">Min:</label>
          <div className="relative flex-1">
            <input
              id="min-price"
              type="number"
              min="0"
              max={maxPriceLimit}
              value={minPrice || ''}
              onChange={(e) => onMinPriceChange(e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-400"
              placeholder="0"
            />
          </div>
          <span className="text-sm text-gray-500 font-medium">USD</span>
        </div>
        <div className="flex items-center space-x-3">
          <label htmlFor="max-price" className="text-sm font-medium text-gray-700 min-w-[40px]">Max:</label>
          <div className="relative flex-1">
            <input
              id="max-price"
              type="number"
              min="0"
              max={maxPriceLimit}
              value={maxPrice || ''}
              onChange={(e) => onMaxPriceChange(e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-400"
              placeholder={`${maxPriceLimit}`}
            />
          </div>
          <span className="text-sm text-gray-500 font-medium">USD</span>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-sm text-gray-600">
            <span className="font-medium">Current range:</span> ${minPrice || 0} - ${maxPrice || maxPriceLimit}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Maximum available: ${maxPriceLimit}
          </div>
        </div>
      </div>
    </div>
  )
}
