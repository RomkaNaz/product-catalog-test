'use client'

import { SortOption } from "@/interfaces"

interface SortOptionsProps {
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
}

const sortOptions = [
  { value: 'price-low-high' as SortOption, label: 'Price: Low to High' },
  { value: 'price-high-low' as SortOption, label: 'Price: High to Low' },
  { value: 'title-a-z' as SortOption, label: 'Name: A to Z' },
  { value: 'title-z-a' as SortOption, label: 'Name: Z to A' },
]

export default function SortOptions({ sortBy, onSortChange }: SortOptionsProps) {
  return (
    <div className="flex items-center space-x-3">
      <label htmlFor="sort-select" className="text-sm font-semibold text-gray-700 whitespace-nowrap">
        Sort by:
      </label>
      <div className="relative">
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 cursor-pointer"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  )
}
