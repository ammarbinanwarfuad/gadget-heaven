import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/' || location.pathname.startsWith('/category')

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-colors ${
      isActive
        ? isHome
          ? 'bg-white text-primary'
          : 'bg-primary text-white'
        : isHome
        ? 'text-white hover:bg-white/20'
        : 'text-gray-700 hover:bg-gray-100'
    }`

  return (
    <nav className={`${isHome ? 'bg-primary' : 'bg-white'} transition-colors`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink to="/" className={`text-2xl font-bold ${isHome ? 'text-white' : 'text-gray-900'}`}>
            Gadget Heaven
          </NavLink>

          {/* Nav Links */}
          <div className="flex items-center gap-2">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/statistics" className={navLinkClass}>
              Statistics
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className={`p-2 rounded-full ${isHome ? 'bg-white text-gray-900' : 'bg-gray-100 text-gray-900'} hover:bg-gray-200 transition-colors`}
              title="View Cart"
            >
              <ShoppingCart size={20} />
            </button>
            <button 
              onClick={() => navigate('/dashboard')}
              className={`p-2 rounded-full ${isHome ? 'bg-white text-gray-900' : 'bg-gray-100 text-gray-900'} hover:bg-gray-200 transition-colors`}
              title="View Wishlist"
            >
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
