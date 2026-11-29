import { RestaurantHeader } from '@/components/menu/restaurant-header'
import { FoodDiscovery } from '@/components/menu/food-discovery'
import { MobileMenu } from '@/components/menu/mobile-menu'
import { Toaster } from '@/components/ui/toaster'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <MobileMenu />
      <RestaurantHeader />
      <main className="container mx-auto px-4 py-6">
        <FoodDiscovery />
      </main>
      <Toaster />
    </div>
  )
}