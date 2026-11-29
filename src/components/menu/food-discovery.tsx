'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Star, Heart } from 'lucide-react'
import { useState } from 'react'

const categories = [
  { id: 'featured', name: 'Featured', icon: 'sparkles' },
  { id: 'starters', name: 'Starters', icon: 'pepper' },
  { id: 'indian', name: 'Indian', icon: 'leaf' },
  { id: 'main', name: 'Main Course', icon: 'flame' },
  { id: 'chinese', name: 'Chinese', icon: 'wheat' },
  { id: 'beverages', name: 'Beverages', icon: 'cup' },
  { id: 'desserts', name: 'Desserts', icon: 'cherry' },
]

const featuredDishes = [
  {
    id: '1',
    name: 'Butter Chicken Supreme',
    description: 'Rich creamy tomato-based gravy with tender chicken',
    price: 495,
    image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
    isVeg: false,
    isBestseller: true,
    prepTime: '25 mins',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Paneer Makhani',
    description: 'Cottage cheese in premium butter masala gravy',
    price: 395,
    image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
    isVeg: true,
    isBestseller: true,
    prepTime: '20 mins',
    rating: 4.7,
  },
  {
    id: '3',
    name: 'Vegetable Biryani',
    description: 'Aromatic basmati rice with mixed vegetables and spices',
    price: 325,
    image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
    isVeg: true,
    isBestseller: true,
    prepTime: '30 mins',
    rating: 4.6,
  },
  {
    id: '4',
    name: 'Garlic Noodles',
    description: 'Stir-fried noodles with garlic and soy sauce',
    price: 295,
    image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
    isVeg: true,
    isBestseller: false,
    prepTime: '15 mins',
    rating: 4.5,
  },
  {
    id: '5',
    name: 'Margherita Pizza',
    description: 'Classic pizza with mozzarella, tomatoes, and basil',
    price: 450,
    image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
    isVeg: true,
    isBestseller: false,
    prepTime: '20 mins',
    rating: 4.4,
  },
]

export function FoodDiscovery() {
  const [activeCategory, setActiveCategory] = useState('featured')

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Today's Specials</h2>
        <p className="text-muted-foreground">Hand-picked favorites from our chefs</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredDishes.map((dish) => (
          <Card key={dish.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="relative">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {dish.isBestseller && (
                <Badge className="absolute top-3 right-3 bg-amber-500/90">
                  <Star className="h-3 w-3 mr-1 fill-current" />
                  Bestseller
                </Badge>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-3 left-3 right-3 flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Plus className="h-4 w-4 mr-1" /> Add
                  </Button>
                  <Button variant="outline" size="sm">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-lg text-foreground">{dish.name}</h3>
                <span className="text-2xl">{dish.isVeg ? '🥗' : '🍗'}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {dish.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-xl text-primary">₹{dish.price}</span>
                <div className="text-xs text-muted-foreground">⏱ {dish.prepTime}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4">All Categories</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {categories.map((category) => (
            <Button key={category.id} variant="outline" className="h-auto py-3">
              <div className="text-center">
                <div className="text-lg mb-1">
                  {category.id === 'featured' && '★'}
                  {category.id === 'starters' && '🥟'}
                  {category.id === 'indian' && '🍛'}
                  {category.id === 'main' && '🍚'}
                  {category.id === 'chinese' && '🥢'}
                  {category.id === 'beverages' && '☕'}
                  {category.id === 'desserts' && '🍰'}
                </div>
                <span className="text-xs">{category.name}</span>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}