"use client"

import { useState } from "react"
import ProductCard from "@/components/ProductCard"
import { Button } from "@/components/ui/button"

const categories = ["All", "Men", "Women", "Electronics", "Accessories"]

const products = [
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
]

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProducts =
    activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory)

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-xl text-muted-foreground">Discover our handpicked selection of premium items</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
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

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
