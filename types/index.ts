// Database Types

export type Restaurant = {
  id: string;
  name: string;
  logo_url: string | null;
  address: string;
  phone: string;
  email: string;
  opening_hours: string;
  currency: string;
  tax_rate: number;
  service_charge: number;
  theme: 'luxury-gold' | 'elegant-mint' | 'ebony-chrome';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type Table = {
  id: string;
  restaurant_id: string;
  name: string;
  number: string;
  capacity: number;
  qr_code: string;
  is_active: boolean;
  is_occupied: boolean;
  created_at: string;
  updated_at: string;
}

export type Category = {
  id: string;
  restaurant_id: string;
  name: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export type Dish = {
  id: string;
  restaurant_id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  image_url: string | null;
  price: number;
  is_veg: boolean;
  is_active: boolean;
  preparation_time: number;
  is_bestseller: boolean;
  is_featured: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export type DishVariant = {
  id: string;
  dish_id: string;
  name: string;
  price_modifier: number;
  is_default: boolean;
}

export type AddOn = {
  id: string;
  dish_id: string;
  name: string;
  price: number;
}

export type Order = {
  id: string;
  restaurant_id: string;
  table_id: string | null;
  order_number: string;
  status: 'pending' | 'acknowledged' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled';
  total_amount: number;
  tax_amount: number;
  service_charge_amount: number;
  discount_amount: number;
  payment_status: 'pending' | 'paid' | 'refunded';
  payment_method: 'upi' | 'cash' | 'card' | 'pay_at_counter' | 'request_waiter';
  customer_notes: string | null;
  placed_at: string;
  acknowledged_at: string | null;
  preparing_at: string | null;
  ready_at: string | null;
  served_at: string | null;
  completed_at: string | null;
  cancelled_at: string | null;
  cancelled_by: string | null;
  cancellation_reason: string | null;
}

export type OrderItem = {
  id: string;
  order_id: string;
  dish_id: string;
  variant_id: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
  special_instructions: string | null;
}

export type OrderItemAddOn = {
  id: string;
  order_item_id: string;
  add_on_id: string;
  quantity: number;
  price: number;
}

export type User = {
  id: string;
  restaurant_id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: 'owner' | 'manager' | 'waiter' | 'kitchen_staff';
  avatar_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type Offer = {
  id: string;
  restaurant_id: string;
  title: string;
  description: string | null;
  type: 'percentage' | 'fixed' | 'free_item';
  value: number;
  minimum_order: number | null;
  max_discount: number | null;
  starts_at: string;
  expires_at: string;
  is_active: boolean;
  usage_count: number;
  max_usage: number | null;
  applicable_categories: string[] | null;
  created_at: string;
  updated_at: string;
}

export type Transaction = {
  id: string;
  order_id: string;
  payment_method: 'upi' | 'cash' | 'card' | 'pay_at_counter' | 'request_waiter';
  amount: number;
  transaction_id: string | null;
  gateway_response: Record<string, unknown> | null;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  notes: string | null;
  created_at: string;
  completed_at: string | null;
}

// Enums and Types
export type UserRole = 'owner' | 'manager' | 'waiter' | 'kitchen_staff';
export type OrderStatus = 'pending' | 'acknowledged' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'refunded';
export type PaymentMethod = 'upi' | 'cash' | 'card' | 'pay_at_counter' | 'request_waiter';
export type OfferType = 'percentage' | 'fixed' | 'free_item';

// UI Types
export type Customer = {
  id: string;
  restaurant_id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  total_orders: number;
  total_spent: number;
  favorite_dishes: string[];
  preferences: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export type Notification = {
  id: string;
  user_id: string;
  type: 'order_status' | 'table_update' | 'payment' | 'alert';
  title: string;
  message: string;
  is_read: boolean;
  related_id: string | null;
  created_at: string;
}