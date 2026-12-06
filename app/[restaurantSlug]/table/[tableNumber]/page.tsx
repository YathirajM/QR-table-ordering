'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  ShoppingCart,
  Star,
  Leaf,
  Flame,
  Clock,
  ChevronLeft,
  Plus,
  Minus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import { Dish, OrderItem } from '@/types';

export default function CustomerMenuPage() {
  const params = useParams() as { restaurantSlug: string; tableNumber: string };
  const router = useRouter();

  const [restaurant, setRestaurant] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [dishes, setDishes] = useState<Record<string, Dish[]>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, string[]>>({});

  // Fetch restaurant data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const { data: restaurant } = await supabase
        .from('restaurants')
        .select('*')
        .eq('slug', params.restaurantSlug)
        .single();

      setRestaurant(restaurant);

      if (restaurant) {
        const { data: categories } = await supabase
          .from('categories')
          .select('*')
          .eq('restaurant_id', restaurant.id)
          .eq('is_active', true)
          .order('display_order');

        setCategories(categories || []);

        const { data: allDishes } = await supabase
          .from('dishes')
          .select('*')
          .eq('restaurant_id', restaurant.id)
          .eq('is_active', true)
          .order('display_order');

        const dishesByCategory: Record<string, Dish[]> = {};
        allDishes?.forEach((dish: Dish) => {
          if (!dishesByCategory[dish.category_id || 'all']) {
            dishesByCategory[dish.category_id || 'all'] = [];
          }
          dishesByCategory[dish.category_id || 'all'].push(dish);
        });
        setDishes(dishesByCategory);
      }

      setLoading(false);
    };

    fetchData();
  }, [params.restaurantSlug]);

  const addToCart = (dish: Dish, quantity: number = 1) => {
    const cartItem: OrderItem = {
      id: `${dish.id}-${Date.now()}`,
      order_id: '',
      dish_id: dish.id,
      variant_id: selectedVariants[dish.id] || null,
      quantity,
      unit_price: dish.price + (selectedVariants[dish.id] ? 50 : 0),
      total_price: dish.price * quantity,
      special_instructions: '',
    };

    setCart([...cart, cartItem]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.total_price, 0);
  const taxAmount = cartTotal * (restaurant?.tax_rate || 0.05);
  const serviceCharge = cartTotal * (restaurant?.service_charge || 0.10);
  const grandTotal = cartTotal + taxAmount + serviceCharge;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gold-500 rounded-full animate-pulse flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8 text-white" />
          </div>
          <p className="text-terracotta-600">Loading your table experience...</p>
        </div>
      </div>
    );
  }

  const allDishIds = Object.values(dishes).flat().map(d => d.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-xs border-b border-gold-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-terracotta-800">
                {restaurant?.name || 'Restaurant'}
              </h1>
              <p className="text-sm text-slate-500">
                Table {params.tableNumber} • QR Menu
              </p>
            </div>
          </div>
          <div className="text-right">
            {cart.length > 0 && (
              <>
                <div className="text-sm text-slate-500">Total</div>
                <div className="text-xl font-bold text-gold-600">
                  ₹ {grandTotal.toFixed(0)}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-3 border-b border-gold-100">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-all',
              selectedCategory === 'all'
                ? 'btn-gold text-white'
                : 'bg-white border border-gold-200 text-gold-600'
            )}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                selectedCategory === category.id
                  ? 'btn-gold text-white'
                  : 'bg-white border border-gold-200 text-gold-600'
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-4">
        {(selectedCategory === 'all'
          ? Object.values(dishes).flat()
          : dishes[selectedCategory] || []
        ).length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-12 h-12 text-gold-500" />
            </div>
            <h3 className="text-xl font-bold text-terracotta-800 mb-2">
              Menu Coming Soon
            </h3>
            <p className="text-slate-500">
              Our chefs are preparing something special!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {(selectedCategory === 'all'
              ? Object.values(dishes).flat()
              : dishes[selectedCategory] || []
            ).map((dish) => (
              <Card key={dish.id} className="glass-card overflow-hidden">
                <div className="grid md:grid-cols-5 gap-4 p-4">
                  {/* Dish Image */}
                  <div className="md:col-span-2">
                    <div className="relative h-48 rounded-lg overflow-hidden">
                      <Image
                        src={dish.image_url || '/placeholder-dish.jpg'}
                        alt={dish.name}
                        fill
                        className="object-cover"
                      />
                      {dish.is_bestseller && (
                        <Badge className="absolute top-2 right-2 bg-gold-500">
                          <Star className="w-3 h-3 mr-1" />
                          Bestseller
                        </Badge>
                      )}
                      {dish.is_veg && (
                        <Badge
                          variant="outline"
                          className="absolute top-2 left-24 bg-green-50"
                        >
                          <Leaf className="w-3 h-3 mr-1 text-green-600" />
                          Veg
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Dish Details */}
                  <div className="md:col-span-3 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-display font-bold text-terracotta-800">
                        {dish.name}
                      </h3>
                      <span className="text-2xl font-bold text-gold-600">
                        ₹ {dish.price}
                      </span>
                    </div>

                    {dish.description && (
                      <p className="text-slate-600 mb-3">{dish.description}</p>
                    )}

                    {dish.preparation_time && (
                      <div className="flex items-center text-sm text-slate-500 mb-3">
                        <Clock className="w-4 h-4 mr-1" />
                        {dish.preparation_time} min prep time
                      </div>
                    )}

                    <div className="mt-auto">
                      <button
                        onClick={() => addToCart(dish)}
                        className="w-full btn-gold py-3 rounded-full font-medium text-white"
                      >
                        <Plus className="w-5 h-5 mx-auto" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Cart */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gold-200 p-4 shadow-lg">
          <div className="max-w-4xl mx-auto flex justify-between items-center mb-3">
            <div>
              <div className="text-sm text-slate-500">Subtotal</div>
              <div className="text-lg font-bold text-terracotta-800">
                ₹ {cartTotal.toFixed(0)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-500">Tax + Service</div>
              <div className="text-lg font-bold text-terracotta-800">
                ₹ {(taxAmount + serviceCharge).toFixed(0)}
              </div>
            </div>
          </div>
          <button className="w-full py-4 bg-gold-500 text-white rounded-full text-lg font-bold">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}