"use client"

import { useState } from "react"
import MenuItemCard from "@/components/MenuItemCard"
import { Button } from "@/components/ui/button"

const categories = ["All", "Appetizers", "Main Course", "Desserts", "Beverages"]

const menuItems = [
  {
    id: "1",
    name: "Truffle Risotto",
    price: 28.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Main Course",
    rating: 4.9,
    reviews: 124,
    description: "Creamy arborio rice with black truffle, parmesan, and wild mushrooms",
    dietary: ["Vegetarian", "Gluten-Free Available"],
    spiceLevel: 0,
  },
  {
    id: "2",
    name: "Grilled Salmon",
    price: 32.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Main Course",
    rating: 4.8,
    reviews: 89,
    description: "Atlantic salmon with lemon herb butter and seasonal vegetables",
    dietary: ["Gluten-Free", "Keto-Friendly"],
    spiceLevel: 0,
  },
  {
    id: "3",
    name: "Chocolate Lava Cake",
    price: 12.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Desserts",
    rating: 4.9,
    reviews: 156,
    description: "Warm chocolate cake with molten center, vanilla ice cream",
    dietary: ["Vegetarian"],
    spiceLevel: 0,
  },
  {
    id: "4",
    name: "Craft Cocktail Selection",
    price: 14.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Beverages",
    rating: 4.7,
    reviews: 67,
    description: "House-made cocktails with premium spirits and fresh ingredients",
    dietary: ["Vegan Options"],
    spiceLevel: 0,
  },
  {
    id: "5",
    name: "Burrata Caprese",
    price: 16.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Appetizers",
    rating: 4.8,
    reviews: 203,
    description: "Fresh burrata with heirloom tomatoes, basil, and balsamic glaze",
    dietary: ["Vegetarian", "Gluten-Free"],
    spiceLevel: 0,
  },
  {
    id: "6",
    name: "Wagyu Beef Tenderloin",
    price: 65.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Main Course",
    rating: 4.9,
    reviews: 98,
    description: "Premium wagyu beef with roasted garlic and red wine reduction",
    dietary: ["Gluten-Free", "Keto-Friendly"],
    spiceLevel: 0,
  },
  {
    id: "7",
    name: "Tiramisu",
    price: 11.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Desserts",
    rating: 4.8,
    reviews: 145,
    description: "Classic Italian dessert with espresso-soaked ladyfingers",
    dietary: ["Vegetarian"],
    spiceLevel: 0,
  },
  {
    id: "8",
    name: "Fresh Juice Blend",
    price: 8.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Beverages",
    rating: 4.6,
    reviews: 87,
    description: "Daily selection of fresh-pressed seasonal fruit juices",
    dietary: ["Vegan", "Gluten-Free"],
    spiceLevel: 0,
  },
]

export default function FeaturedItems() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems =
    activeCategory === "All" ? menuItems : menuItems.filter((item) => item.category === activeCategory)

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Menu Items</h2>
          <p className="text-xl text-muted-foreground">Discover our chef's signature dishes and seasonal favorites</p>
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

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
