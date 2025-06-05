"use client"

import { useState } from "react"
import MenuItemCard from "@/components/MenuItemCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Leaf } from "lucide-react"

const categories = ["All", "Appetizers", "Main Course", "Desserts", "Beverages", "Chef's Specials"]
const dietaryFilters = ["All", "Vegetarian", "Vegan", "Gluten-Free", "Keto-Friendly"]
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
  { value: "rating", label: "Highest Rated" },
]

const allMenuItems = [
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
    category: "Chef's Specials",
    rating: 4.9,
    reviews: 98,
    description: "Premium wagyu beef with roasted garlic and red wine reduction",
    dietary: ["Gluten-Free", "Keto-Friendly"],
    spiceLevel: 0,
  },
  {
    id: "7",
    name: "Spicy Thai Curry",
    price: 24.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Main Course",
    rating: 4.7,
    reviews: 145,
    description: "Authentic Thai red curry with coconut milk and fresh vegetables",
    dietary: ["Vegan", "Gluten-Free"],
    spiceLevel: 3,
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
  {
    id: "9",
    name: "Caesar Salad",
    price: 14.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Appetizers",
    rating: 4.5,
    reviews: 234,
    description: "Crisp romaine lettuce with house-made caesar dressing and croutons",
    dietary: ["Vegetarian"],
    spiceLevel: 0,
  },
  {
    id: "10",
    name: "Tiramisu",
    price: 11.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "Desserts",
    rating: 4.8,
    reviews: 178,
    description: "Classic Italian dessert with espresso-soaked ladyfingers",
    dietary: ["Vegetarian"],
    spiceLevel: 0,
  },
]

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [activeDietary, setActiveDietary] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")

  const filteredItems = allMenuItems
    .filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory
      const matchesDietary = activeDietary === "All" || item.dietary.some((diet) => diet.includes(activeDietary))
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesDietary && matchesSearch
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "popular":
          return b.reviews - a.reviews
        default:
          return 0
      }
    })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Our Menu</h1>
        <p className="text-xl text-muted-foreground">
          Discover our carefully crafted dishes made with the finest ingredients
        </p>
      </div>

      {/* Filters and Search */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search menu items..."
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

        {/* Dietary Filters */}
        <div className="flex flex-wrap gap-2">
          {dietaryFilters.map((dietary) => (
            <Button
              key={dietary}
              variant={activeDietary === dietary ? "secondary" : "outline"}
              onClick={() => setActiveDietary(dietary)}
              className="transition-all duration-300"
              size="sm"
            >
              <Leaf className="h-3 w-3 mr-1" />
              {dietary}
            </Button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">Showing {filteredItems.length} items</p>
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

      {/* Menu Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Filter className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No menu items found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}
