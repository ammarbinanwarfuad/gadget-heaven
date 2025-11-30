import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowUpDown } from 'lucide-react'
import { useGadget } from '../context/GadgetContext'
import CartItem from '../components/CartItem'
import WishlistItem from '../components/WishlistItem'
import PurchaseModal from '../components/PurchaseModal'

const Dashboard = () => {
  const navigate = useNavigate()
  const { cart, wishlist, sortCartByPrice, getTotalPrice, clearCart } = useGadget()
  const [activeTab, setActiveTab] = useState('cart')
  const [showModal, setShowModal] = useState(false)

  const handleSort = () => {
    sortCartByPrice()
  }

  const handlePurchase = () => {
    if (cart.length > 0 && getTotalPrice() > 0) {
      setShowModal(true)
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    clearCart()
    navigate('/')
  }

  return (
    <>
      <Helmet>
        <title>Dashboard - Gadget Heaven</title>
      </Helmet>

      {/* Hero Section */}
      <div className="bg-primary text-white pb-8">
        <div className="container mx-auto px-4 pt-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            Explore the latest gadgets that will take your experience to the next level. 
            From smart devices to the coolest accessories, we have it all!
          </p>

          {/* Tabs */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab('cart')}
              className={`px-12 py-3 rounded-full font-bold transition-colors ${
                activeTab === 'cart'
                  ? 'bg-white text-primary'
                  : 'bg-transparent text-white border-2 border-white hover:bg-white/10'
              }`}
            >
              Cart
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`px-12 py-3 rounded-full font-bold transition-colors ${
                activeTab === 'wishlist'
                  ? 'bg-white text-primary'
                  : 'bg-transparent text-white border-2 border-white hover:bg-white/10'
              }`}
            >
              Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        {activeTab === 'cart' ? (
          <>
            {/* Cart Header */}
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Cart</h2>
              <div className="flex items-center gap-4">
                <p className="text-2xl font-bold text-gray-900">
                  Total cost: ${getTotalPrice().toFixed(2)}
                </p>
                <button
                  onClick={handleSort}
                  className="btn-secondary flex items-center gap-2"
                >
                  Sort by Price <ArrowUpDown size={20} />
                </button>
                <button
                  onClick={handlePurchase}
                  disabled={cart.length === 0 || getTotalPrice() === 0}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Purchase
                </button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="space-y-6">
              {cart.length > 0 ? (
                cart.map((item, index) => (
                  <CartItem key={`${item.product_id}-${index}`} product={item} />
                ))
              ) : (
                <div className="text-center py-20">
                  <p className="text-2xl text-gray-500">Your cart is empty</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Wishlist Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Wishlist</h2>
            </div>

            {/* Wishlist Items */}
            <div className="space-y-6">
              {wishlist.length > 0 ? (
                wishlist.map((item) => (
                  <WishlistItem key={item.product_id} product={item} />
                ))
              ) : (
                <div className="text-center py-20">
                  <p className="text-2xl text-gray-500">Your wishlist is empty</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Purchase Modal */}
      {showModal && <PurchaseModal onClose={handleCloseModal} totalPrice={getTotalPrice()} />}
    </>
  )
}

export default Dashboard
