'use client'

interface CategoryFilterProps {
  categories: string[]
  selectedCategories: string[]
  onCategoryChange: (categories: string[]) => void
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

export default function CategoryFilter({ categories, selectedCategories, onCategoryChange }: CategoryFilterProps) {
  const handleCategoryToggle = (category: string) => {
    const isSelected = selectedCategories.includes(category)
    if (isSelected) {
      onCategoryChange(selectedCategories.filter(c => c !== category))
    } else {
      onCategoryChange([...selectedCategories, category])
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
        {selectedCategories.length > 0 && (
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
            {selectedCategories.length} selected
          </span>
        )}
      </div>
      <div className="space-y-3">
        {categories.map((category) => (
          <label key={category} className="flex items-center group cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryToggle(category)}
                className="sr-only"
              />
              <div className={`w-5 h-5 border-2 rounded-md transition-all duration-200 flex items-center justify-center ${
                selectedCategories.includes(category)
                  ? 'bg-blue-600 border-blue-600'
                  : 'border-gray-300 group-hover:border-blue-400'
              }`}>
                {selectedCategories.includes(category) && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
            <span className={`ml-3 text-sm font-medium transition-colors duration-200 ${
              selectedCategories.includes(category)
                ? 'text-blue-700'
                : 'text-gray-700 group-hover:text-gray-900'
            }`}>
              {categoryLabels[category] || category}
            </span>
          </label>
        ))}
      </div>
      {selectedCategories.length > 0 && (
        <button
          onClick={() => onCategoryChange([])}
          className="mt-4 w-full text-sm text-blue-600 hover:text-blue-800 font-medium py-2 px-3 rounded-md hover:bg-blue-50 transition-colors duration-200"
        >
          Clear all categories
        </button>
      )}
    </div>
  )
}
