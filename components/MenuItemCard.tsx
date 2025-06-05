"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, Plus, Leaf, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/CartProvider"
import { useToast } from "@/hooks/use-toast"

interface MenuItem {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating: number
  reviews: number
  description: string
  dietary: string[]
  spiceLevel: number
}

interface MenuItemCardProps {
  item: MenuItem
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToOrder = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
    })
    toast({
      title: "Added to order",
      description: `${item.name} has been added to your order.`,
    })
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <Link href={`/menu/${item.id}`}>
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.name}
              width={300}
              height={300}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="icon" variant="ghost" onClick={handleAddToOrder} className="h-8 w-8">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Dietary badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {item.dietary.includes("Vegetarian") && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Leaf className="h-3 w-3 mr-1" />V
              </Badge>
            )}
            {item.spiceLevel > 0 && (
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                <Flame className="h-3 w-3 mr-1" />
                {item.spiceLevel}
              </Badge>
            )}
          </div>
        </div>

        <div className="p-4">
          <Link href={`/menu/${item.id}`}>
            <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors line-clamp-2">
              {item.name}
            </h3>
          </Link>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>

          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(item.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground ml-2">({item.reviews})</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</span>
            <Button onClick={handleAddToOrder} size="sm">
              Add to Order
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
