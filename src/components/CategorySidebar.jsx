import { NavLink } from 'react-router-dom'

const categories = [
  { name: 'All Products', path: '/' },
  { name: 'Smartphones', path: '/category/smartphones' },
  { name: 'Computers', path: '/category/computers' },
  { name: 'Smart Watches', path: '/category/smart watches' },
  { name: 'Chargers', path: '/category/chargers' },
  { name: 'Power Banks', path: '/category/power banks' },
]

const CategorySidebar = () => {
  return (
    <div className="w-64 flex-shrink-0">
      <div className="bg-white rounded-2xl p-6 shadow-md sticky top-6">
        <div className="space-y-3">
          {categories.map((category) => (
            <NavLink
              key={category.path}
              to={category.path}
              end
              className={({ isActive }) =>
                `block px-6 py-3 rounded-full font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`
              }
            >
              {category.name}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CategorySidebar
