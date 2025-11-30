import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ShoppingCart, Heart } from 'lucide-react'
import ReactStars from 'react-rating-stars-component'
import { useGadget } from '../context/GadgetContext'
import productsData from '../data/products.json'

const ProductDetails = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { addToCart, addToWishlist, wishlist } = useGadget()
  const [product, setProduct] = useState(null)
  const [isInWishlist, setIsInWishlist] = useState(false)

  useEffect(() => {
    const foundProduct = productsData.find(p => p.product_id === productId)
    setProduct(foundProduct)
    
    if (foundProduct) {
      const inWishlist = wishlist.some(item => item.product_id === foundProduct.product_id)
      setIsInWishlist(inWishlist)
    }
  }, [productId, wishlist])

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          Back to Home
        </button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product)
  }

  const handleAddToWishlist = () => {
    const success = addToWishlist(product)
    if (success) {
      setIsInWishlist(true)
    }
  }

  return (
    <>
      <Helmet>
        <title>{product.product_title} - Gadget Heaven</title>
      </Helmet>

      {/* Hero Section */}
      <div className="bg-primary text-white pb-64 relative mb-96">
        <div className="container mx-auto px-4 pt-8 text-center pb-8">
          <h1 className="text-4xl font-bold mb-4">Product Details</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Explore the latest gadgets that will take your experience to the next level. 
            From smart devices to the coolest accessories, we have it all!
          </p>
        </div>

        {/* Product Details Card - Positioned absolutely to overlap */}
        <div className="absolute left-0 right-0 top-44 px-4">
        <div className="bg-white rounded-3xl p-8 shadow-xl max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="bg-gray-100 rounded-2xl overflow-hidden h-96">
              <img
                src={product.product_image}
                alt={product.product_title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">{product.product_title}</h2>
              <p className="text-2xl font-semibold text-gray-700 mb-4">Price: ${product.price}</p>
              
              {/* Availability Badge */}
              <div className="mb-4">
                {product.availability ? (
                  <span className="inline-block bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm font-medium">
                    In Stock
                  </span>
                ) : (
                  <span className="inline-block bg-red-100 text-red-800 px-4 py-1 rounded-full text-sm font-medium">
                    Out of Stock
                  </span>
                )}
              </div>

              <p className="text-gray-600 mb-6">{product.description}</p>

              {/* Specifications */}
              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Specification:</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-600">
                  {product.specification.map((spec, index) => (
                    <li key={index}>{spec}</li>
                  ))}
                </ol>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-2">Rating</h3>
                <div className="flex items-center gap-3">
                  <ReactStars
                    count={5}
                    value={product.rating}
                    size={24}
                    edit={false}
                    activeColor="#ffd700"
                  />
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                    {product.rating}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.availability}
                  className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add To Cart <ShoppingCart size={20} />
                </button>
                
                <button
                  onClick={handleAddToWishlist}
                  disabled={isInWishlist}
                  className={`p-3 rounded-full border-2 transition-colors ${
                    isInWishlist
                      ? 'bg-gray-100 border-gray-300 cursor-not-allowed'
                      : 'border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  <Heart
                    size={24}
                    className={isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-700'}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}

export default ProductDetails
