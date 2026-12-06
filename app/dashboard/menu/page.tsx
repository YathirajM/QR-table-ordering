'use client';

import { useState } from 'react';
import {
  Utensils,
  Plus,
  Edit,
  Trash2,
  Image as ImageIcon,
  Star,
  Leaf,
  Clock,
  DollarSign,
  ChefHat,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Mock Data
const categories = [
  { id: 'cat1', name: 'Starters', description: 'Appetizers & Small Plates' },
  { id: 'cat2', name: 'Mains', description: 'Main Course' },
  { id: 'cat3', name: 'Desserts', description: 'Sweet Delights' },
  { id: 'cat4', name: 'Beverages', description: 'Drinks & Cocktails' },
];

const dishes = [
  {
    id: 'd1',
    name: 'Truffle Risotto',
    description: 'Arborio rice with black truffle, parmesan, and white truffle oil',
    price: 420,
    category: 'Mains',
    isVeg: false,
    isBestSeller: true,
    isFeatured: true,
    prepTime: 15,
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
  },
  {
    id: 'd2',
    name: 'Caesar Salad',
    description: 'Classic Caesar with fresh romaine and parmesan',
    price: 280,
    category: 'Starters',
    isVeg: true,
    isBestSeller: true,
    isFeatured: false,
    prepTime: 10,
    imageUrl: 'https://images.unsplash.com/photo-1556912994-8986e4a58e0a?w=800&h=600&fit=crop',
  },
  {
    id: 'd3',
    name: 'Wagyu Beef Tenderloin',
    description: 'Grilled wagyu with herb butter and seasonal vegetables',
    price: 680,
    category: 'Mains',
    isVeg: false,
    isBestSeller: false,
    isFeatured: true,
    prepTime: 20,
    imageUrl: 'https://images.unsplash.com/photo-1556912994-8986e4a58e0a?w=800&h=600&fit=crop',
  },
  {
    id: 'd4',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with espresso and mascarpone',
    price: 350,
    category: 'Desserts',
    isVeg: false,
    isBestSeller: false,
    isFeatured: true,
    prepTime: 12,
    imageUrl: 'https://images.unsplash.com/photo-1551022378-8af5c9eab650?w=800&h=600&fit=crop',
  },
  {
    id: 'd5',
    name: 'Mojito',
    description: 'Fresh mint, lime, and white rum cocktail',
    price: 320,
    category: 'Beverages',
    isVeg: true,
    isBestSeller: false,
    isFeatured: false,
    prepTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1523694718684-c2da46f0a2b6?w=800&h=600&fit=crop',
  },
];

export default function MenuManagementPage() {
  const [activeCategory, setActiveCategory] = useState<string>('Mains');
  const [showAddDish, setShowAddDish] = useState(false);

  const filteredDishes = dishes.filter(d => d.category === activeCategory);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Menu Management</h1>
          <p className="text-slate-500">Add, edit, and organize your dishes</p>
        </div>
        <Button
          onClick={() => setShowAddDish(true)}
          className="btn-gold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Dish
        </Button>
      </div>

      {/* Categories Tabs */}
      <div className="mb-6">
        <Select value={activeCategory} onValueChange={setActiveCategory}>
          <SelectTrigger className="w-full md:w-auto">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.name}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Dishes Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {filteredDishes.map((dish) => (
          <Card key={dish.id} className="glass-card">
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={dish.imageUrl}
                  alt={dish.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-2 right-2 space-y-1">
                  {dish.isBestSeller && (
                    <Badge className="bg-gold-500">
                      <Star className="w-3 h-3 mr-1" />
                      Bestseller
                    </Badge>
                  )}
                  {dish.isFeatured && (
                    <Badge variant="secondary">Featured</Badge>
                  )}
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-terracotta-800">{dish.name}</h3>
                  <span className="font-bold text-gold-600">₹ {dish.price}</span>
                </div>

                <p className="text-sm text-slate-500 mb-3">{dish.description}</p>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <Leaf className="w-3 h-3 mr-1" />
                      {dish.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {dish.prepTime} min
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ChefHat className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Categories List */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Menu Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {categories.map((category) => (
              <div key={category.id} className="flex justify-between items-center p-3 bg-gold-50/50 rounded-lg">
                <div>
                  <h3 className="font-medium text-terracotta-700">{category.name}</h3>
                  <p className="text-sm text-slate-500">{category.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">{dishes.filter(d => d.category === category.name).length} items</Badge>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}