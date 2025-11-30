import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import ProductCard from '../components/ProductCard'
import CategorySidebar from '../components/CategorySidebar'
import productsData from '../data/products.json'

const Home = () => {
  const { categoryName } = useParams()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])

  useEffect(() => {
    if (categoryName) {
      const filtered = productsData.filter(
        product => product.category.toLowerCase() === categoryName.toLowerCase()
      )
      setProducts(filtered)
    } else {
      setProducts(productsData)
    }
  }, [categoryName])

  return (
    <>
      <Helmet>
        <title>Home - Gadget Heaven</title>
      </Helmet>

      {/* Hero Banner */}
      <div className="bg-primary text-white pb-64 relative">
        <div className="container mx-auto px-4 pt-8 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Upgrade Your Tech Accessorize with<br />Gadget Heaven Accessories
          </h1>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Explore the latest gadgets that will take your experience to the next level. 
            From smart devices to the coolest accessories, we have it all!
          </p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </button>
        </div>

        {/* Banner Image */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-48 w-full max-w-4xl px-4">
          <div className="bg-white/30 backdrop-blur-sm p-6 rounded-3xl border-2 border-white">
            <img
              src="https://i.ibb.co/9yKMQJH/pixel-8-pro.jpg"
              alt="Featured Product"
              className="w-full h-96 object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 pt-64 pb-20">
        <h2 className="text-4xl font-bold text-center mb-12">Explore Cutting-Edge Gadgets</h2>
        
        <div className="flex gap-6">
          {/* Sidebar */}
          <CategorySidebar />

          {/* Products Grid */}
          <div className="flex-1">
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                  <ProductCard key={product.product_id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-2xl text-gray-500">No products found in this category</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
