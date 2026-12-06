import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Session storage
export const getSession = () => supabase.auth.getSession();
export const getUser = () => supabase.auth.getUser();

// Restaurant context (multi-tenant)
export const getCurrentRestaurant = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return null;

  const { data: user } = await supabase
    .from('users')
    .select('restaurant_id')
    .eq('id', session.user.id)
    .single();

  if (!user) return null;

  const { data: restaurant } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', user.restaurant_id)
    .single();

  return restaurant;
};

// Check if user has required role
export const hasRole = (userRoles: string[], requiredRoles: string[]) => {
  return requiredRoles.some(role => userRoles.includes(role));
};

// Real-time subscription helpers
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const subscribeToOrders = (restaurantId: string, callback: (order: any) => void) => {
  return supabase
    .channel(`restaurant-${restaurantId}-orders`)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .on('postgres_changes' as any, {
      event: '*',
      schema: 'public',
      table: 'orders',
      filter: `restaurant_id=eq.${restaurantId}`,
    }, (payload: unknown) => callback((payload as { new: unknown }).new))
    .subscribe();
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const subscribeToOrder = (orderId: string, callback: (order: any) => void) => {
  return supabase
    .channel(`order-${orderId}`)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .on('postgres_changes' as any, {
      event: '*',
      schema: 'public',
      table: 'orders',
      filter: `id=eq.${orderId}`,
    }, (payload: unknown) => callback((payload as { new: unknown }).new))
    .subscribe();
};
