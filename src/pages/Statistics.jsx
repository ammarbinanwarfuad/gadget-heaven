import { Helmet } from 'react-helmet-async'
import { ComposedChart, Bar, Area, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import productsData from '../data/products.json'

const Statistics = () => {
  const chartData = productsData.map(product => ({
    name: product.product_title.split(' ').slice(0, 2).join(' '),
    price: product.price,
    rating: product.rating * 200, // Scale rating for visibility
  }))

  return (
    <>
      <Helmet>
        <title>Statistics - Gadget Heaven</title>
      </Helmet>

      {/* Hero Section */}
      <div className="bg-primary text-white pb-8">
        <div className="container mx-auto px-4 pt-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Statistics</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Explore the latest gadgets that will take your experience to the next level. 
            From smart devices to the coolest accessories, we have it all!
          </p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Price vs Product Analysis</h2>
          
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 100 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end" 
                height={150}
                interval={0}
              />
              <YAxis label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="price" 
                fill="#9538E2" 
                stroke="#9538E2" 
                fillOpacity={0.3}
                name="Price (Area)"
              />
              <Bar 
                dataKey="price" 
                fill="#309C08" 
                name="Price (Bar)"
              />
              <Scatter 
                dataKey="rating" 
                fill="#FF6B6B" 
                name="Rating (Scaled)"
              />
            </ComposedChart>
          </ResponsiveContainer>

          <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-600">
              <strong>Note:</strong> This chart shows the relationship between product prices and ratings. 
              The area and bar represent prices, while scatter points show ratings (scaled by 200 for visibility).
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Statistics
