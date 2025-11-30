import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const GadgetContext = createContext()

export const useGadget = () => {
  const context = useContext(GadgetContext)
  if (!context) {
    throw new Error('useGadget must be used within a GadgetProvider')
  }
  return context
}

export const GadgetProvider = ({ children }) => {
  // Initialize state from localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('gadget-cart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('gadget-wishlist')
    return savedWishlist ? JSON.parse(savedWishlist) : []
  })

  // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('gadget-cart', JSON.stringify(cart))
  }, [cart])

  // Save to localStorage whenever wishlist changes
  useEffect(() => {
    localStorage.setItem('gadget-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const addToCart = (product) => {
    setCart([...cart, product])
    toast.success('Product added to cart!')
    return true
  }

  const addToWishlist = (product) => {
    const exists = wishlist.find(item => item.product_id === product.product_id)
    
    if (exists) {
      toast.error('Product already in wishlist!')
      return false
    }
    
    setWishlist([...wishlist, product])
    toast.success('Product added to wishlist!')
    return true
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.product_id !== productId))
    toast.success('Product removed from cart!')
  }

  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(item => item.product_id !== productId))
    toast.success('Product removed from wishlist!')
  }

  const moveToCartFromWishlist = (product) => {
    setCart([...cart, product])
    setWishlist(wishlist.filter(item => item.product_id !== product.product_id))
    toast.success('Product moved to cart!')
    return true
  }

  const clearCart = () => {
    setCart([])
  }

  const sortCartByPrice = () => {
    const sorted = [...cart].sort((a, b) => b.price - a.price)
    setCart(sorted)
  }

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price, 0)
  }

  const value = {
    cart,
    wishlist,
    addToCart,
    addToWishlist,
    removeFromCart,
    removeFromWishlist,
    moveToCartFromWishlist,
    clearCart,
    sortCartByPrice,
    getTotalPrice,
  }

  return (
    <GadgetContext.Provider value={value}>
      {children}
    </GadgetContext.Provider>
  )
}
