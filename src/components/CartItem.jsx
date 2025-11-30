import { X } from 'lucide-react'
import { useGadget } from '../context/GadgetContext'

const CartItem = ({ product }) => {
  const { removeFromCart } = useGadget()

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md flex items-center gap-6">
      <div className="w-48 h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
        <img
          src={product.product_image}
          alt={product.product_title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-grow">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.product_title}</h3>
        <p className="text-gray-600 mb-2">{product.description}</p>
        <p className="text-lg font-semibold text-gray-900">Price: ${product.price}</p>
      </div>

      <button
        onClick={() => removeFromCart(product.product_id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
      >
        <X size={24} />
      </button>
    </div>
  )
}

export default CartItem
