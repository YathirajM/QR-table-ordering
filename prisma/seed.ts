import { PrismaClient } from '@prisma/client'
import crypto from 'crypto'

const prisma = new PrismaClient()

const secret = 'default-secret-key-change-me'

function generateToken(tableId: string, restaurantId: string): string {
  const payload = JSON.stringify({ tableId, restaurantId, timestamp: Date.now() })
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')
  return `${tableId}.${signature.slice(0, 16)}`
}

async function main() {
  console.log('🌱 Seeding database...')

  // Clean up existing data (in order due to foreign keys)
  await prisma.payment.deleteMany()
  await prisma.addOnItem.deleteMany()
  await prisma.customItem.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.qRToken.deleteMany()
  await prisma.table.deleteMany()
  await prisma.coupon.deleteMany()
  await prisma.addOn.deleteMany()
  await prisma.variant.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.restaurantSetting.deleteMany()
  await prisma.restaurant.deleteMany()

  console.log('✅ Cleaned existing data')

  // Create restaurant
  const restaurant = await prisma.restaurant.create({
    data: {
      name: 'THE URBAN PLATE',
      slug: 'urban-plate',
      logo: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200',
      cover: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200',
      description: 'Premium dining experience with a modern twist on classic dishes. Fresh ingredients, bold flavors.',
      address: '123 Restaurant Street, Food District, City',
      phone: '+91 98765 43210',
      email: 'hello@urbanplate.com',
      gstNumber: '27ABCDE1234F1Z5',
      gstRate: 18.0,
      serviceCharge: 0.08,
      currency: '₹',
      timezone: 'Asia/Kolkata',
      isDemo: true,
      isPublic: true,
      open: true,
      prepTimeMinutes: 25,
      allowPhone: false,
      payAtCounter: true,
      onlinePayments: false,
    },
  })

  console.log('✅ Created restaurant:', restaurant.name)

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: { restaurantId: restaurant.id, name: 'Featured', slug: 'featured', description: 'Chef\'s special recommendations', order: 0, isActive: true },
    }),
    prisma.category.create({
      data: { restaurantId: restaurant.id, name: 'Starters', slug: 'starters', description: 'Begin your meal with our delicious appetizers', order: 1, isActive: true },
    }),
    prisma.category.create({
      data: { restaurantId: restaurant.id, name: 'Indian Mains', slug: 'indian-mains', description: 'Authentic Indian main courses', order: 2, isActive: true },
    }),
    prisma.category.create({
      data: { restaurantId: restaurant.id, name: 'Main Course', slug: 'main-course', description: 'Hearty main dishes from around the world', order: 3, isActive: true },
    }),
    prisma.category.create({
      data: { restaurantId: restaurant.id, name: 'Chinese & Asian', slug: 'chinese-asian', description: 'Wok-fried favorites and Asian delicacies', order: 4, isActive: true },
    }),
    prisma.category.create({
      data: { restaurantId: restaurant.id, name: 'Beverages', slug: 'beverages', description: 'Refreshing drinks and hot beverages', order: 5, isActive: true },
    }),
    prisma.category.create({
      data: { restaurantId: restaurant.id, name: 'Desserts', slug: 'desserts', description: 'Sweet endings to your meal', order: 6, isActive: true },
    }),
  ])

  const [featuredCat, startersCat, indianCat, mainCat, chineseCat, beveragesCat, dessertsCat] = categories

  console.log('✅ Created categories')

  // Create products
  const products = await Promise.all([
    // Starters
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Crispy Corn Kernels',
        slug: 'crispy-corn-kernels',
        description: 'Golden fried corn kernels tossed in spicy peri-peri seasoning',
        ingredients: 'Corn, peri-peri seasoning, cornflour, oil',
        basePrice: 245,
        image: 'https://images.unsplash.com/photo-1625913695370-4d9a9f9a8c5e?w=400',
        prepTimeMinutes: 10,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [startersCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Chilli Paneer',
        slug: 'chilli-paneer',
        description: 'Cottage cheese cubes tossed in indo-chinese style spicy sauce',
        ingredients: 'Paneer, bell peppers, onions, soy sauce, chilli sauce',
        basePrice: 325,
        image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
        prepTimeMinutes: 15,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [startersCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Chicken 65',
        slug: 'chicken-65',
        description: 'Classic South Indian spicy fried chicken with curry leaves',
        ingredients: 'Chicken, yogurt, red chilli, curry leaves, ginger garlic',
        basePrice: 375,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        prepTimeMinutes: 18,
        isVeg: false,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [startersCat.id, featuredCat.id],
      },
    }),
    // Indian Mains
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Butter Chicken Supreme',
        slug: 'butter-chicken-supreme',
        description: 'Tender chicken in rich creamy tomato-based gravy with butter',
        ingredients: 'Chicken, tomato puree, cream, butter, spices, kasuri methi',
        basePrice: 495,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
        prepTimeMinutes: 25,
        isVeg: false,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [indianCat.id, mainCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Paneer Makhani',
        slug: 'paneer-makhani',
        description: 'Cottage cheese in premium butter masala gravy',
        ingredients: 'Paneer, tomato puree, cream, butter, spices, cashews',
        basePrice: 395,
        image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
        prepTimeMinutes: 20,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [indianCat.id, mainCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Dal Makhani',
        slug: 'dal-makhani',
        description: 'Slow-cooked black lentils in creamy butter gravy',
        ingredients: 'Black lentils, kidney beans, cream, butter, tomato, spices',
        basePrice: 325,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
        prepTimeMinutes: 30,
        isVeg: true,
        isBestseller: true,
        isFeatured: false,
        isActive: true,
        isInStock: true,
        categoryIds: [indianCat.id, mainCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Vegetable Biryani',
        slug: 'vegetable-biryani',
        description: 'Aromatic basmati rice with mixed vegetables and saffron',
        ingredients: 'Basmati rice, mixed vegetables, saffron, mint, spices, ghee',
        basePrice: 325,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400',
        prepTimeMinutes: 30,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [indianCat.id, mainCat.id, featuredCat.id],
      },
    }),
    // Chinese & Asian
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Garlic Noodles',
        slug: 'garlic-noodles',
        description: 'Stir-fried hakka noodles with garlic and vegetables',
        ingredients: 'Noodles, garlic, vegetables, soy sauce, vinegar, oil',
        basePrice: 295,
        image: 'https://images.unsplash.com/photo-1625913695370-4d9a9f9a8c5e?w=400',
        prepTimeMinutes: 15,
        isVeg: true,
        isBestseller: false,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [chineseCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Manchurian Dry',
        slug: 'manchurian-dry',
        description: 'Crispy vegetable balls in spicy manchurian sauce',
        ingredients: 'Cabbage, carrots, flour, manchurian sauce, spring onions',
        basePrice: 285,
        image: 'https://images.unsplash.com/photo-1631452100395-5d61b0c5c5d5?w=400',
        prepTimeMinutes: 18,
        isVeg: true,
        isBestseller: true,
        isFeatured: false,
        isActive: true,
        isInStock: true,
        categoryIds: [chineseCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Chilli Chicken Gravy',
        slug: 'chilli-chicken-gravy',
        description: 'Tender chicken in indo-chinese style spicy gravy',
        ingredients: 'Chicken, bell peppers, onions, soy sauce, chilli sauce, cornflour',
        basePrice: 385,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        prepTimeMinutes: 20,
        isVeg: false,
        isBestseller: true,
        isFeatured: false,
        isActive: true,
        isInStock: true,
        categoryIds: [chineseCat.id, mainCat.id],
      },
    }),
    // Breads & Rice
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Garlic Naan',
        slug: 'garlic-naan',
        description: 'Soft tandoor baked bread with garlic and butter',
        ingredients: 'Refined flour, garlic, butter, yogurt, nigella seeds',
        basePrice: 85,
        image: 'https://images.unsplash.com/photo-1625913695370-4d9a9f9a8c5e?w=400',
        prepTimeMinutes: 8,
        isVeg: true,
        isBestseller: true,
        isFeatured: false,
        isActive: true,
        isInStock: true,
        categoryIds: [indianCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Butter Naan',
        slug: 'butter-naan',
        description: 'Classic tandoor baked bread brushed with butter',
        ingredients: 'Refined flour, butter, yogurt, nigella seeds',
        basePrice: 75,
        image: 'https://images.unsplash.com/photo-1625913695370-4d9a9f9a8c5e?w=400',
        prepTimeMinutes: 8,
        isVeg: true,
        isBestseller: false,
        isFeatured: false,
        isActive: true,
        isInStock: true,
        categoryIds: [indianCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Jeera Rice',
        slug: 'jeera-rice',
        description: 'Fragrant basmati rice tempered with cumin seeds',
        ingredients: 'Basmati rice, cumin seeds, ghee, coriander',
        basePrice: 145,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
        prepTimeMinutes: 12,
        isVeg: true,
        isBestseller: false,
        isFeatured: false,
        isActive: true,
        isInStock: true,
        categoryIds: [indianCat.id],
      },
    }),
    // Beverages
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Masala Chai',
        slug: 'masala-chai',
        description: 'Traditional Indian spiced tea with milk',
        ingredients: 'Tea leaves, milk, cardamom, ginger, cinnamon, sugar',
        basePrice: 65,
        image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400',
        prepTimeMinutes: 5,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [beveragesCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Fresh Lime Soda',
        slug: 'fresh-lime-soda',
        description: 'Refreshing lime soda with mint - sweet or salted',
        ingredients: 'Fresh lime, soda water, mint leaves, sugar/salt',
        basePrice: 95,
        image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400',
        prepTimeMinutes: 3,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [beveragesCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Mango Lassi',
        slug: 'mango-lassi',
        description: 'Creamy yogurt drink with ripe mango pulp',
        ingredients: 'Yogurt, mango pulp, sugar, cardamom',
        basePrice: 145,
        image: 'https://images.unsplash.com/photo-1625913695370-4d9a9f9a8c5e?w=400',
        prepTimeMinutes: 4,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [beveragesCat.id, featuredCat.id],
      },
    }),
    // Desserts
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Gulab Jamun',
        slug: 'gulab-jamun',
        description: 'Classic milk solids dumplings in rose sugar syrup (2 pcs)',
        ingredients: 'Khoya, flour, sugar syrup, rose water, cardamom',
        basePrice: 125,
        image: 'https://images.unsplash.com/photo-1625913695370-4d9a9f9a8c5e?w=400',
        prepTimeMinutes: 5,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [dessertsCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Chocolate Brownie',
        slug: 'chocolate-brownie',
        description: 'Warm fudgy brownie with vanilla ice cream',
        ingredients: 'Dark chocolate, butter, flour, eggs, sugar, vanilla ice cream',
        basePrice: 185,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
        prepTimeMinutes: 6,
        isVeg: true,
        isBestseller: true,
        isFeatured: true,
        isActive: true,
        isInStock: true,
        categoryIds: [dessertsCat.id, featuredCat.id],
      },
    }),
    prisma.product.create({
      data: {
        restaurantId: restaurant.id,
        name: 'Kulfi Falooda',
        slug: 'kulfi-falooda',
        description: 'Traditional Indian ice cream with vermicelli and rose syrup',
        ingredients: 'Milk, khoya, vermicelli, rose syrup, pistachios, saffron',
        basePrice: 165,
        image: 'https://images.unsplash.com/photo-1625913695370-4d9a9f9a8c5e?w=400',
        prepTimeMinutes: 5,
        isVeg: true,
        isBestseller: false,
        isFeatured: false,
        isActive: true,
        isInStock: true,
        categoryIds: [dessertsCat.id],
      },
    }),
  ])

  console.log('✅ Created products:', products.length)

  // Add variants to some products
  const butterChicken = products.find(p => p.slug === 'butter-chicken-supreme')
  if (butterChicken) {
    await prisma.variant.createMany({
      data: [
        { productId: butterChicken.id, name: 'Half Portion', priceDelta: -150, options: ['smaller'], isActive: true, order: 1 },
        { productId: butterChicken.id, name: 'Extra Gravy', priceDelta: 50, options: ['extra-gravy'], isActive: true, order: 2 },
      ],
    })
  }

  const paneerMakhani = products.find(p => p.slug === 'paneer-makhani')
  if (paneerMakhani) {
    await prisma.variant.createMany({
      data: [
        { productId: paneerMakhani.id, name: 'Half Portion', priceDelta: -120, options: ['smaller'], isActive: true, order: 1 },
        { productId: paneerMakhani.id, name: 'Extra Paneer', priceDelta: 80, options: ['extra-paneer'], isActive: true, order: 2 },
      ],
    })
  }

  const garlicNoodles = products.find(p => p.slug === 'garlic-noodles')
  if (garlicNoodles) {
    await prisma.variant.createMany({
      data: [
        { productId: garlicNoodles.id, name: 'Add Chicken', priceDelta: 80, options: ['chicken'], isActive: true, order: 1 },
        { productId: garlicNoodles.id, name: 'Add Egg', priceDelta: 40, options: ['egg'], isActive: true, order: 2 },
      ],
    })
  }

  console.log('✅ Created variants')

  // Add add-ons
  const biryani = products.find(p => p.slug === 'vegetable-biryani')
  if (biryani) {
    await prisma.addOn.createMany({
      data: [
        { productId: biryani.id, name: 'Raita', price: 55, isActive: true, order: 1 },
        { productId: biryani.id, name: 'Papad', price: 25, isActive: true, order: 2 },
        { productId: biryani.id, name: 'Boiled Egg', price: 35, isActive: true, order: 3 },
      ],
    })
  }

  const butterChicken2 = products.find(p => p.slug === 'butter-chicken-supreme')
  if (butterChicken2) {
    await prisma.addOn.createMany({
      data: [
        { productId: butterChicken2.id, name: 'Extra Butter Naan', price: 75, isActive: true, order: 1 },
        { productId: butterChicken2.id, name: 'Jeera Rice', price: 145, isActive: true, order: 2 },
      ],
    })
  }

  console.log('✅ Created add-ons')

  // Create tables
  const tables = await Promise.all(
    Array.from({ length: 12 }, (_, i) => {
      const num = i + 1
      return prisma.table.create({
        data: {
          restaurantId: restaurant.id,
          name: `Table ${num}`,
          number: String(num),
          capacity: num <= 4 ? 4 : num <= 8 ? 6 : 8,
          isActive: true,
        },
      })
    })
  )

  console.log('✅ Created tables:', tables.length)

  // Create QR tokens for tables
  for (const table of tables) {
    const token = generateToken(table.id, restaurant.id)
    await prisma.qRToken.create({
      data: {
        restaurantId: restaurant.id,
        tableId: table.id,
        token: token,
      },
    })
  }

  console.log('✅ Created QR tokens')

  // Create coupons
  await prisma.coupon.createMany({
    data: [
      {
        restaurantId: restaurant.id,
        code: 'WELCOME10',
        type: 'PERCENTAGE',
        value: 10,
        minOrder: 500,
        maxDiscount: 200,
        usageLimit: 100,
        usedCount: 0,
        validFrom: new Date(),
        validTo: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        isActive: true,
      },
      {
        restaurantId: restaurant.id,
        code: 'FLAT100',
        type: 'FIXED',
        value: 100,
        minOrder: 800,
        maxDiscount: 100,
        usageLimit: 50,
        usedCount: 0,
        validFrom: new Date(),
        validTo: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        isActive: true,
      },
    ],
  })

  console.log('✅ Created coupons')

  // Create restaurant settings
  await prisma.restaurantSetting.createMany({
    data: [
      { restaurantId: restaurant.id, key: 'opening_time', value: '11:00' },
      { restaurantId: restaurant.id, key: 'closing_time', value: '22:00' },
      { restaurantId: restaurant.id, key: 'tax_rate', value: '18' },
      { restaurantId: restaurant.id, key: 'service_charge_rate', value: '8' },
      { restaurantId: restaurant.id, key: 'currency_symbol', value: '₹' },
    ],
  })

  console.log('✅ Created restaurant settings')

  console.log('🎉 Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })