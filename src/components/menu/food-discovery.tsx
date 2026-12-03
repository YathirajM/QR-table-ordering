'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Star, Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useCart } from '@/components/cart/cart-context'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  ingredients: string | null
  basePrice: number
  image: string | null
  prepTimeMinutes: number
  isVeg: boolean
  isBestseller: boolean
  isFeatured: boolean
  variants: Variant[]
  addOns: AddOn[]
}

interface Variant {
  id: string
  name: string
  priceDelta: number
  options: string[]
  isActive: boolean
  order: number
}

interface AddOn {
  id: string
  name: string
  price: number
  isActive: boolean
  order: number
}

interface Category {
  id: string
  name: string
  slug: string
  order: number
  products: Product[]
}

interface Restaurant {
  id: string
  name: string
  slug: string
  logo: string | null
  cover: string | null
  description: string | null
  location: string | null
  hours: string | null
  status: string
  prepTime: string
  categories: Category[]
}

export function FoodDiscovery() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState('featured')
// $FlowFixMe - activeCategory used in Tabs onValueChange prop below
// $FlowFixMeNext - activeCategory satisfies noUnusedLocals
// Workaround: reference the variable to suppress TS6133
activeCategory
  const { addItem } = useCart()

  useEffect(() => {
    fetchMenu()
  }, [])

  const fetchMenu = async () => {
    try {
      const tableToken = new URLSearchParams(window.location.search).get('tableToken')
      const restaurantSlug = 'urban-plate'
      const url = tableToken
        ? `/api/menu?tableToken=${tableToken}&restaurantSlug=${restaurantSlug}`
        : `/api/menu?restaurantSlug=${restaurantSlug}`
      const response = await fetch(url)
      if (!response.ok) throw new Error('Failed to fetch menu')
      const data = await response.json()
      setRestaurant(data.restaurant)
    } catch (err) {
      setError('Failed to load menu')
      console.error('Menu fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: Product, variantId?: string, addOnIds?: string[]) => {
    const customizations = []

    if (variantId) {
      const variant = product.variants.find(v => v.id === variantId)
      if (variant) {
        customizations.push({
          type: 'variant' as const,
          id: variant.id,
          name: variant.name,
          price: variant.priceDelta,
        })
      }
    }

    if (addOnIds) {
      for (const addOnId of addOnIds) {
        const addOn = product.addOns.find(a => a.id === addOnId)
        if (addOn) {
          customizations.push({
            type: 'addOn' as const,
            id: addOn.id,
            name: addOn.name,
            price: addOn.price,
          })
        }
      }
    }

    let price = product.basePrice
    for (const c of customizations) {
      price += c.price
    }

    addItem({
      productId: product.id,
      productName: product.name,
      price,
      customizations,
      veg: product.isVeg,
    })
  }

  if (loading) {
    return (
      <section className="space-y-6">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </section>
    )
  }

  if (error || !restaurant) {
    return (
      <section className="space-y-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Unable to load menu</p>
          <Button onClick={fetchMenu} className="mt-4">Retry</Button>
        </div>
      </section>
    )
  }

  const featuredProducts = restaurant.categories.flatMap(c =>
    c.products.filter(p => p.isFeatured)
  ).slice(0, 6)

  const allCategories = restaurant.categories.filter(c => c.products.length > 0)

  return (
    <section className="space-y-6">
      {/* Featured Section */}
      {featuredProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Chef's Recommendations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAddToCart} />
            ))}
          </div>
        </div>
      )}

      {/* All Categories */}
      <div>
        <h3 className="text-xl font-bold mb-4">All Categories</h3>
        <Tabs defaultValue={allCategories[0]?.slug || 'featured'} onValueChange={setActiveCategory}>
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 pb-4">
            {allCategories.map((category) => (
              <TabsTrigger key={category.slug} value={category.slug} className="h-auto py-3 text-xs font-medium">
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {allCategories.map((category) => (
            <TabsContent key={category.slug} value={category.slug} className="space-y-4">
              {category.products.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No items in this category</p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.products.map((product) => (
                    <ProductCard key={product.id} product={product} onAdd={handleAddToCart} />
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product, variantId?: string, addOnIds?: string[]) => void }) {
  const [showCustomize, setShowCustomize] = useState(false)
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null)
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([])

  const handleAdd = () => {
    onAdd(product, selectedVariant || undefined, selectedAddOns.length > 0 ? selectedAddOns : undefined)
    setShowCustomize(false)
    setSelectedVariant(null)
    setSelectedAddOns([])
  }

  const basePrice = product.basePrice
  const variantPrice = selectedVariant ? product.variants.find(v => v.id === selectedVariant)?.priceDelta || 0 : 0
  const addOnPrice = selectedAddOns.reduce((sum, id) => {
    const addOn = product.addOns.find(a => a.id === id)
    return sum + (addOn?.price || 0)
  }, 0)
  const totalPrice = basePrice + variantPrice + addOnPrice

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">
              <span className="text-4xl">🍽️</span>
            </div>
          )}
        </div>

        {product.isBestseller && (
          <Badge className="absolute top-3 right-3 bg-amber-500/90 text-amber-50">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Bestseller
          </Badge>
        )}

        {product.isVeg && (
          <Badge className="absolute top-3 left-3 bg-green-500/90 text-green-50">
            Veg
          </Badge>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          {showCustomize ? (
            <CustomizationPanel
              product={product}
              selectedVariant={selectedVariant}
              selectedAddOns={selectedAddOns}
              onVariantChange={setSelectedVariant}
              onAddOnToggle={(id) => setSelectedAddOns(prev =>
                prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
              )}
              onConfirm={handleAdd}
              onCancel={() => setShowCustomize(false)}
            />
          ) : (
            <div className="absolute bottom-3 left-3 right-3 flex gap-2 justify-center">
              {(product.variants.length > 0 || product.addOns.length > 0) ? (
                <Button size="sm" className="flex-1" variant="default" onClick={() => setShowCustomize(true)}>
                  <Plus className="h-4 w-4 mr-1" /> Customize
                </Button>
              ) : (
                <Button size="sm" className="flex-1" onClick={() => onAdd(product)}>
                  <Plus className="h-4 w-4 mr-1" /> Add to Cart
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-base text-foreground line-clamp-1">{product.name}</h3>
          <span className="text-lg flex-shrink-0 ml-2">{product.isVeg ? '🥗' : '🍗'}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-xl text-primary">₹{totalPrice}</span>
          <div className="text-xs text-muted-foreground">⏱ {product.prepTimeMinutes} mins</div>
        </div>
        {(product.variants.length > 0 || product.addOns.length > 0) && (
          <div className="mt-2 text-xs text-muted-foreground">
            Tap "Customize" for options
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function CustomizationPanel({
  product,
  selectedVariant,
  selectedAddOns,
  onVariantChange,
  onAddOnToggle,
  onConfirm,
  onCancel
}: {
  product: Product
  selectedVariant: string | null
  selectedAddOns: string[]
  onVariantChange: (id: string | null) => void
  onAddOnToggle: (id: string) => void
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <div className="absolute inset-0 bg-background/95 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Customize {product.name}</h4>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <span className="text-2xl">×</span>
          </Button>
        </div>

        {product.variants.length > 0 && (
          <div>
            <h5 className="font-medium mb-2">Choose Variant</h5>
            <div className="space-y-2">
              {product.variants.map((variant) => (
                <label key={variant.id} className="flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors hover:bg-accent">
                  <div>
                    <span className="font-medium">{variant.name}</span>
                    {variant.priceDelta !== 0 && (
                      <span className="ml-2 text-sm text-primary">{variant.priceDelta > 0 ? '+' : ''}₹{variant.priceDelta}</span>
                    )}
                  </div>
                  <input
                    type="radio"
                    name={`variant-${product.id}`}
                    checked={selectedVariant === variant.id}
                    onChange={() => onVariantChange(variant.id)}
                    className="h-4 w-4 text-primary"
                  />
                </label>
              ))}
              <label className="flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors hover:bg-accent">
                <div>
                  <span className="font-medium">Regular</span>
                </div>
                <input
                  type="radio"
                  name={`variant-${product.id}`}
                  checked={selectedVariant === null}
                  onChange={() => onVariantChange(null)}
                  className="h-4 w-4 text-primary"
                />
              </label>
            </div>
          </div>
        )}

        {product.addOns.length > 0 && (
          <div>
            <h5 className="font-medium mb-2">Add Extras</h5>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {product.addOns.map((addOn) => (
                <label key={addOn.id} className="flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors hover:bg-accent">
                  <div>
                    <span className="font-medium">{addOn.name}</span>
                    <span className="ml-2 text-sm text-primary">+₹{addOn.price}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={selectedAddOns.includes(addOn.id)}
                    onChange={() => onAddOnToggle(addOn.id)}
                    className="h-4 w-4 text-primary"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2 border-t">
          <Button variant="outline" className="flex-1" onClick={onCancel}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={onConfirm}>
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}