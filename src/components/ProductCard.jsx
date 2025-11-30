import { useNavigate } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()

  return (
    <div className="card">
      <div className="mb-4 h-48 bg-gray-100 rounded-xl overflow-hidden">
        <img
          src={product.product_image}
          alt={product.product_title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{product.product_title}</h3>
      <p className="text-gray-600 mb-4">Price: ${product.price}</p>
      
      <button
        onClick={() => navigate(`/product/${product.product_id}`)}
        className="btn-secondary w-full"
      >
        View Details
      </button>
    </div>
  )
}

export default ProductCard
