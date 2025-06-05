"use client"

import { useState } from "react"
import ProductCard from "@/components/ProductCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter } from "lucide-react"

const categories = ["All", "Men", "Women", "Electronics", "Accessories"]
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
  { value: "rating", label: "Highest Rated" },
]

const allProducts = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 299.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Electronics",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "Designer Leather Jacket",
    price: 599.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Men",
    rating: 4.9,
    reviews: 89,
  },
  {
    id: "3",
    name: "Elegant Silk Dress",
    price: 249.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Women",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "4",
    name: "Luxury Watch",
    price: 899.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Accessories",
    rating: 4.9,
    reviews: 67,
  },
  {
    id: "5",
    name: "Smart Fitness Tracker",
    price: 199.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Electronics",
    rating: 4.6,
    reviews: 203,
  },
  {
    id: "6",
    name: "Casual Sneakers",
    price: 129.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Men",
    rating: 4.5,
    reviews: 98,
  },
  {
    id: "7",
    name: "Designer Handbag",
    price: 449.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Women",
    rating: 4.8,
    reviews: 145,
  },
  {
    id: "8",
    name: "Bluetooth Speaker",
    price: 79.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Electronics",
    rating: 4.4,
    reviews: 87,
  },
  {
    id: "9",
    name: "Classic T-Shirt",
    price: 29.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Men",
    rating: 4.3,
    reviews: 234,
  },
  {
    id: "10",
    name: "Wireless Earbuds",
    price: 159.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Electronics",
    rating: 4.6,
    reviews: 178,
  },
  {
    id: "11",
    name: "Summer Sandals",
    price: 89.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Women",
    rating: 4.4,
    reviews: 92,
  },
  {
    id: "12",
    name: "Leather Wallet",
    price: 79.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Accessories",
    rating: 4.7,
    reviews: 156,
  },
]

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")

  const filteredProducts = allProducts
    .filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "newest":
          return Number.parseInt(b.id) - Number.parseInt(a.id)
        default:
          return 0
      }
    })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">All Products</h1>
        <p className="text-xl text-muted-foreground">Discover our complete collection</p>
      </div>

      {/* Filters and Search */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="transition-all duration-300"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">Showing {filteredProducts.length} products</p>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Filter className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}
