'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Loader2,
  Utensils,
  Tag,
  Save,
} from 'lucide-react'
import Image from 'next/image'

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image: string | null
  order: number
  isActive: boolean
}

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
  isActive: boolean
  isInStock: boolean
  categoryIds: string[]
}

export default function AdminMenuPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    slug: '',
    description: '',
    order: 0,
    isActive: true,
  })
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const [productForm, setProductForm] = useState({
    name: '',
    slug: '',
    description: '',
    ingredients: '',
    basePrice: 0,
    image: '',
    prepTimeMinutes: 15,
    isVeg: true,
    isBestseller: false,
    isFeatured: false,
    isActive: true,
    isInStock: true,
    categoryIds: [] as string[],
  })
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [catsRes, prodsRes] = await Promise.all([
        fetch('/api/admin/categories'),
        fetch('/api/admin/products'),
      ])

      if (catsRes.ok) {
        const data = await catsRes.json()
        setCategories(data.categories)
      }

      if (prodsRes.ok) {
        const data = await prodsRes.json()
        setProducts(data.products)
      }
    } catch (error) {
      console.error('Fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const url = editingCategory ? `/api/admin/categories/${editingCategory.id}` : '/api/admin/categories'
      const method = editingCategory ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryForm),
      })

      if (response.ok) {
        fetchData()
        setEditingCategory(null)
        setCategoryForm({ name: '', slug: '', description: '', order: 0, isActive: true })
      }
    } catch (error) {
      console.error('Category submit error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('Delete this category?')) return
    try {
      await fetch(`/api/admin/categories/${id}`, { method: 'DELETE' })
      fetchData()
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  const handleEditCategory = (cat: Category) => {
    setEditingCategory(cat)
    setCategoryForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || '',
      order: cat.order,
      isActive: cat.isActive,
    })
  }

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const url = editingProduct ? `/api/admin/products/${editingProduct.id}` : '/api/admin/products'
      const method = editingProduct ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productForm),
      })

      if (response.ok) {
        fetchData()
        setEditingProduct(null)
        setProductForm({
          name: '', slug: '', description: '', ingredients: '', basePrice: 0, image: '',
          prepTimeMinutes: 15, isVeg: true, isBestseller: false, isFeatured: false,
          isActive: true, isInStock: true, categoryIds: [],
        })
      }
    } catch (error) {
      console.error('Product submit error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return
    try {
      await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      fetchData()
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  const handleEditProduct = (prod: Product) => {
    setEditingProduct(prod)
    setProductForm({
      name: prod.name,
      slug: prod.slug,
      description: prod.description || '',
      ingredients: prod.ingredients || '',
      basePrice: prod.basePrice,
      image: prod.image || '',
      prepTimeMinutes: prod.prepTimeMinutes,
      isVeg: prod.isVeg,
      isBestseller: prod.isBestseller,
      isFeatured: prod.isFeatured,
      isActive: prod.isActive,
      isInStock: prod.isInStock,
      categoryIds: prod.categoryIds,
    })
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <Tabs defaultValue="categories">
        <TabsList>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Categories</h2>
            <Button onClick={() => setEditingCategory(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-8 text-center"><Loader2 className="h-8 w-8 mx-auto animate-spin" /></div>
              ) : categories.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Tag className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No categories yet</p>
                </div>
              ) : (
                <div className="divide-y">
                  {categories.map((cat) => (
                    <div key={cat.id} className="p-4 flex items-center justify-between hover:bg-accent/50">
                      <div className="flex items-center gap-4">
                        {cat.image && (
                          <Image src={cat.image} alt={cat.name} width={50} height={50} className="rounded-lg object-cover" />
                        )}
                        <div>
                          <p className="font-medium">{cat.name}</p>
                          <p className="text-sm text-muted-foreground">Order: {cat.order} • {cat.isActive ? 'Active' : 'Inactive'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={cat.isActive ? 'default' : 'secondary'}>
                          {cat.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        <Button variant="ghost" size="icon" onClick={() => handleEditCategory(cat)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteCategory(cat.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Products</h2>
            <Button onClick={() => setEditingProduct(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 max-w-md"
            />
          </div>

          <Card>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-8 text-center"><Loader2 className="h-8 w-8 mx-auto animate-spin" /></div>
              ) : filteredProducts.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Utensils className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No products found</p>
                </div>
              ) : (
                <div className="divide-y">
                  {filteredProducts.map((prod) => (
                    <div key={prod.id} className="p-4 flex items-center justify-between hover:bg-accent/50">
                      <div className="flex items-center gap-4">
                        {prod.image ? (
                          <Image src={prod.image} alt={prod.name} width={50} height={50} className="rounded-lg object-cover" />
                        ) : (
                          <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                            <Utensils className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium truncate">{prod.name}</p>
                            <Badge variant={prod.isVeg ? 'secondary' : 'outline'} className="text-xs">
                              {prod.isVeg ? '🥗 Veg' : '🍗 Non-Veg'}
                            </Badge>
                            {prod.isBestseller && <Badge variant="default" className="text-xs">⭐ Bestseller</Badge>}
                            {prod.isFeatured && <Badge variant="secondary" className="text-xs">✨ Featured</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">₹{prod.basePrice} • {prod.prepTimeMinutes} min • {prod.isActive ? 'Active' : 'Inactive'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEditProduct(prod)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(prod.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={!!editingCategory} onOpenChange={open => !open && setEditingCategory(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingCategory ? 'Edit Category' : 'Add Category'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCategorySubmit}>
            <DialogContent className="py-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="catName">Name *</Label>
                  <Input id="catName" value={categoryForm.name} onChange={e => setCategoryForm(prev => ({ ...prev, name: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="catSlug">Slug *</Label>
                  <Input id="catSlug" value={categoryForm.slug} onChange={e => setCategoryForm(prev => ({ ...prev, slug: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="catDesc">Description</Label>
                  <textarea id="catDesc" value={categoryForm.description} onChange={e => setCategoryForm(prev => ({ ...prev, description: e.target.value }))} className="w-full p-3 border rounded-lg" rows={3} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="catOrder">Display Order</Label>
                    <Input id="catOrder" type="number" value={categoryForm.order} onChange={e => setCategoryForm(prev => ({ ...prev, order: parseInt(e.target.value) }))} />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer w-full">
                      <input type="checkbox" checked={categoryForm.isActive} onChange={e => setCategoryForm(prev => ({ ...prev, isActive: e.target.checked }))} className="h-4 w-4" />
                      <span>Active</span>
                    </label>
                  </div>
                </div>
              </div>
            </DialogContent>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditingCategory(null)}>Cancel</Button>
              <Button type="submit" disabled={submitting}>{submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <> <Save className="h-4 w-4 mr-2" />Save </>}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingProduct} onOpenChange={open => !open && setEditingProduct(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleProductSubmit}>
            <DialogContent className="py-4">
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="prodName">Name *</Label>
                    <Input id="prodName" value={productForm.name} onChange={e => setProductForm(prev => ({ ...prev, name: e.target.value }))} required />
                  </div>
                  <div>
                    <Label htmlFor="prodSlug">Slug *</Label>
                    <Input id="prodSlug" value={productForm.slug} onChange={e => setProductForm(prev => ({ ...prev, slug: e.target.value }))} required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="prodDesc">Description</Label>
                  <textarea id="prodDesc" value={productForm.description} onChange={e => setProductForm(prev => ({ ...prev, description: e.target.value }))} className="w-full p-3 border rounded-lg" rows={2} />
                </div>
                <div>
                  <Label htmlFor="prodIngredients">Ingredients</Label>
                  <textarea id="prodIngredients" value={productForm.ingredients} onChange={e => setProductForm(prev => ({ ...prev, ingredients: e.target.value }))} className="w-full p-3 border rounded-lg" rows={2} />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="prodPrice">Price (₹) *</Label>
                    <Input id="prodPrice" type="number" step="0.01" value={productForm.basePrice} onChange={e => setProductForm(prev => ({ ...prev, basePrice: parseFloat(e.target.value) }))} required />
                  </div>
                  <div>
                    <Label htmlFor="prodPrepTime">Prep Time (min)</Label>
                    <Input id="prodPrepTime" type="number" value={productForm.prepTimeMinutes} onChange={e => setProductForm(prev => ({ ...prev, prepTimeMinutes: parseInt(e.target.value) }))} />
                  </div>
                  <div>
                    <Label htmlFor="prodImage">Image URL</Label>
                    <Input id="prodImage" value={productForm.image} onChange={e => setProductForm(prev => ({ ...prev, image: e.target.value }))} placeholder="https://..." />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label>Categories *</Label>
                    <div className="space-y-2 max-h-40 overflow-y-auto border rounded p-2">
                      {categories.map(cat => (
                        <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={productForm.categoryIds.includes(cat.id)}
                            onChange={e => setProductForm(prev => ({
                              ...prev,
                              categoryIds: e.target.checked
                                ? [...prev.categoryIds, cat.id]
                                : prev.categoryIds.filter(id => id !== cat.id)
                            }))}
                            className="h-4 w-4"
                          />
                          <span className="text-sm">{cat.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={productForm.isVeg} onChange={e => setProductForm(prev => ({ ...prev, isVeg: e.target.checked }))} className="h-4 w-4" />
                      <span>Vegetarian</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={productForm.isBestseller} onChange={e => setProductForm(prev => ({ ...prev, isBestseller: e.target.checked }))} className="h-4 w-4" />
                      <span>Bestseller</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={productForm.isFeatured} onChange={e => setProductForm(prev => ({ ...prev, isFeatured: e.target.checked }))} className="h-4 w-4" />
                      <span>Featured</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={productForm.isActive} onChange={e => setProductForm(prev => ({ ...prev, isActive: e.target.checked }))} className="h-4 w-4" />
                      <span>Active</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={productForm.isInStock} onChange={e => setProductForm(prev => ({ ...prev, isInStock: e.target.checked }))} className="h-4 w-4" />
                      <span>In Stock</span>
                    </label>
                  </div>
                </div>
              </div>
            </DialogContent>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditingProduct(null)}>Cancel</Button>
              <Button type="submit" disabled={submitting}>{submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <> <Save className="h-4 w-4 mr-2" />Save </>}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}