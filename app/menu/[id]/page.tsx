"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, Heart, Share2, Minus, Plus, ShoppingCart, Clock, Leaf, Flame, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useCart } from "@/components/CartProvider"
import { useToast } from "@/hooks/use-toast"

// Mock menu item data
const menuItem = {
  id: "1",
  name: "Truffle Risotto",
  price: 28.99,
  images: [
    "/placeholder.svg?height=500&width=500",
    "/placeholder.svg?height=500&width=500",
    "/placeholder.svg?height=500&width=500",
    "/placeholder.svg?height=500&width=500",
  ],
  rating: 4.9,
  reviews: 124,
  description:
    "Our signature truffle risotto features creamy arborio rice slowly cooked with black truffle, aged parmesan, and wild mushrooms. Finished with truffle oil and fresh herbs.",
  ingredients: [
    "Arborio Rice",
    "Black Truffle",
    "Aged Parmesan",
    "Wild Mushrooms",
    "Truffle Oil",
    "Fresh Herbs",
    "White Wine",
    "Vegetable Stock",
  ],
  dietary: ["Vegetarian", "Gluten-Free Available"],
  allergens: ["Dairy", "Alcohol"],
  spiceLevel: 0,
  prepTime: "25-30 minutes",
  calories: 420,
  available: true,
  category: "Main Course",
  chefSpecial: true,
}

export default function MenuItemPage() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [specialInstructions, setSpecialInstructions] = useState("")

  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToOrder = () => {
    addItem({
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      image: menuItem.images[0],
      quantity,
      specialInstructions,
    })
    toast({
      title: "Added to order",
      description: `${menuItem.name} has been added to your order.`,
    })
  }

  const handleOrderNow = () => {
    handleAddToOrder()
    // Redirect to checkout
    window.location.href = "/checkout"
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Menu Item Images */}
        <div className="space-y-4">
          <div className="aspect-square relative overflow-hidden rounded-lg bg-muted">
            <Image
              src={menuItem.images[selectedImage] || "/placeholder.svg"}
              alt={menuItem.name}
              fill
              className="object-cover"
            />
            {menuItem.chefSpecial && <Badge className="absolute top-4 left-4 bg-yellow-500">Chef's Special</Badge>}
          </div>

          <div className="grid grid-cols-4 gap-2">
            {menuItem.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square relative overflow-hidden rounded-lg border-2 transition-colors ${
                  selectedImage === index ? "border-primary" : "border-transparent"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${menuItem.name} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Menu Item Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{menuItem.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(menuItem.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm text-muted-foreground">
                  {menuItem.rating} ({menuItem.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-bold text-primary">${menuItem.price.toFixed(2)}</span>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{menuItem.prepTime}</span>
              </div>
              <span className="text-sm text-muted-foreground">{menuItem.calories} cal</span>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">{menuItem.description}</p>

          {/* Dietary Information */}
          <div className="flex flex-wrap gap-2">
            {menuItem.dietary.map((diet) => (
              <Badge key={diet} variant="secondary" className="bg-green-100 text-green-800">
                <Leaf className="h-3 w-3 mr-1" />
                {diet}
              </Badge>
            ))}
            {menuItem.spiceLevel > 0 && (
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                <Flame className="h-3 w-3 mr-1" />
                Spice Level {menuItem.spiceLevel}
              </Badge>
            )}
          </div>

          {/* Allergen Warning */}
          {menuItem.allergens.length > 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Contains: {menuItem.allergens.join(", ")}</AlertDescription>
            </Alert>
          )}

          {/* Quantity */}
          <div>
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Special Instructions */}
          <div>
            <h3 className="font-semibold mb-3">Special Instructions</h3>
            <textarea
              className="w-full p-3 border rounded-lg resize-none"
              rows={3}
              placeholder="Any special requests or modifications..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
            />
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <div className="flex space-x-4">
              <Button onClick={handleAddToOrder} className="flex-1" size="lg">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Order
              </Button>
              <Button variant="outline" size="icon" onClick={() => setIsFavorite(!isFavorite)} className="lg:hidden">
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-current text-red-500" : ""}`} />
              </Button>
              <Button variant="outline" size="icon" className="lg:hidden">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            <Button onClick={handleOrderNow} variant="secondary" className="w-full" size="lg">
              Order Now
            </Button>

            <div className="hidden lg:flex items-center justify-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex items-center space-x-2"
              >
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-current text-red-500" : ""}`} />
                <span>{isFavorite ? "Remove from Favorites" : "Add to Favorites"}</span>
              </Button>
              <Button variant="ghost" className="flex items-center space-x-2">
                <Share2 className="h-5 w-5" />
                <span>Share</span>
              </Button>
            </div>
          </div>

          {/* Availability Status */}
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${menuItem.available ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-sm">{menuItem.available ? "Available" : "Currently Unavailable"}</span>
          </div>
        </div>
      </div>

      {/* Menu Item Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="ingredients" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="ingredients" className="mt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {menuItem.ingredients.map((ingredient, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span>{ingredient}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="nutrition" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-2xl text-primary">{menuItem.calories}</h3>
                <p className="text-muted-foreground">Calories</p>
              </div>
              <div className="text-center p-6 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-2xl text-primary">18g</h3>
                <p className="text-muted-foreground">Protein</p>
              </div>
              <div className="text-center p-6 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-2xl text-primary">45g</h3>
                <p className="text-muted-foreground">Carbs</p>
              </div>
              <div className="text-center p-6 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-2xl text-primary">22g</h3>
                <p className="text-muted-foreground">Fat</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Customer Reviews</h3>
                <Button variant="outline">Write a Review</Button>
              </div>

              <div className="space-y-4">
                {[1, 2, 3].map((review) => (
                  <div key={review} className="border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="font-semibold">JD</span>
                        </div>
                        <div>
                          <p className="font-semibold">John Doe</p>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">2 days ago</span>
                    </div>
                    <p className="text-muted-foreground">
                      Absolutely incredible! The truffle flavor was perfectly balanced and the risotto was cooked to
                      perfection. This is definitely a must-try dish. The presentation was beautiful too!
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
