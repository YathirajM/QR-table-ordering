'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { toast } from 'sonner'

export interface CartItem {
  productId: string
  productName: string
  quantity: number
  price: number
  customizations: Array<{
    type: 'variant' | 'addOn'
    name: string
    price: number
    id?: string
  }>
  veg: boolean
}

export interface Cart {
  items: CartItem[]
  total: number
  subtotal: number
  tax: number
  serviceCharge: number
  discount: number
}

interface CartContextType extends Cart {
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  couponCode: string | null
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({
    items: [],
    total: 0,
    subtotal: 0,
    tax: 0,
    serviceCharge: 0,
    discount: 0,
  })

  const [couponCode, setCouponCode] = useState<string | null>(null)
  const [couponDiscount, setCouponDiscount] = useState<number>(0)

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart)
        setCart(parsed)
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const calculateTotals = (items: CartItem[], discount: number) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.18
    const serviceCharge = subtotal * 0.08
    const total = subtotal + tax + serviceCharge - discount

    return { subtotal, tax, serviceCharge, total }
  }

  const addItem = (newItem: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    const quantity = newItem.quantity || 1

    setCart(prev => {
      const existingItem = prev.items.find(
        item => item.productId === newItem.productId &&
        JSON.stringify(item.customizations) === JSON.stringify(newItem.customizations)
      )

      let newItems: CartItem[]
      if (existingItem) {
        newItems = prev.items.map(item =>
          item.productId === existingItem.productId &&
          JSON.stringify(item.customizations) === JSON.stringify(newItem.customizations)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      } else {
        newItems = [...prev.items, { ...newItem, quantity }]
      }

      const totals = calculateTotals(newItems, couponDiscount)
      return { ...totals, items: newItems, discount: couponDiscount }
    })
    toast.success('Added to cart')
  }

  const removeItem = (productId: string) => {
    setCart(prev => {
      const items = prev.items.filter(item => item.productId !== productId)
      const totals = calculateTotals(items, couponDiscount)
      return { ...totals, items, discount: couponDiscount }
    })
    toast.success('Removed from cart')
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }

    setCart(prev => {
      const items = prev.items.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )
      const totals = calculateTotals(items, couponDiscount)
      return { ...totals, items, discount: couponDiscount }
    })
  }

  const clearCart = () => {
    setCart({
      items: [],
      total: 0,
      subtotal: 0,
      tax: 0,
      serviceCharge: 0,
      discount: 0,
    })
    setCouponCode(null)
    setCouponDiscount(0)
  }

  const applyCoupon = (code: string, discount: number) => {
    setCouponCode(code)
    setCouponDiscount(discount)
    setCart(prev => {
      const totals = calculateTotals(prev.items, discount)
      return { ...totals, items: prev.items, discount }
    })
    toast.success(`Coupon "${code}" applied!`)
  }

  const removeCoupon = () => {
    setCouponCode(null)
    setCouponDiscount(0)
    setCart(prev => {
      const totals = calculateTotals(prev.items, 0)
      return { ...totals, items: prev.items, discount: 0 }
    })
  }

  return (
    <CartContext.Provider value={{ ...cart, addItem, removeItem, updateQuantity, clearCart, applyCoupon, removeCoupon, couponCode }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}