import { Helmet } from 'react-helmet-async'
import { Shield, Truck, HeadphonesIcon, Award } from 'lucide-react'

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Gadget Heaven</title>
      </Helmet>

      {/* Hero Section */}
      <div className="bg-primary text-white pb-8">
        <div className="container mx-auto px-4 pt-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About Gadget Heaven</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Your trusted partner in cutting-edge technology and innovation
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Founded in 2024, Gadget Heaven has been at the forefront of bringing the latest and 
            greatest technology to enthusiasts and professionals alike. We believe that everyone 
            deserves access to cutting-edge gadgets that enhance their daily lives.
          </p>
          <p className="text-gray-600 mb-4">
            Our carefully curated selection includes everything from smartphones and laptops to 
            smartwatches and accessories. Each product is chosen for its quality, innovation, 
            and value.
          </p>
          <p className="text-gray-600">
            With a commitment to customer satisfaction and a passion for technology, we strive 
            to make your shopping experience seamless and enjoyable.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Shield className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure Shopping</h3>
            <p className="text-gray-600">Your data is protected with industry-standard encryption</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Truck className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Quick and reliable shipping to your doorstep</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <HeadphonesIcon className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">24/7 Support</h3>
            <p className="text-gray-600">Our team is always here to help you</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Award className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Guarantee</h3>
            <p className="text-gray-600">Only authentic products from trusted brands</p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-r from-primary to-purple-700 text-white rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg max-w-3xl mx-auto">
            To empower people with the best technology products while providing an exceptional 
            shopping experience. We're committed to innovation, quality, and customer satisfaction 
            in everything we do.
          </p>
        </div>
      </div>
    </>
  )
}

export default About
