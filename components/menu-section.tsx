"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Plus, Flame, Leaf, Star } from "lucide-react"

const categories = [
  { id: "burgers", label: "Burgers", icon: "🍔" },
  { id: "sides", label: "Accompagnements", icon: "🍟" },
  { id: "drinks", label: "Boissons", icon: "🥤" },
  { id: "desserts", label: "Desserts", icon: "🍦" },
]

const menuItems = {
  burgers: [
    {
      name: "Le Classique",
      description: "Steak 100% boeuf, salade, tomate, oignon, cornichons, sauce maison",
      price: 7.9,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop",
      tags: ["populaire"],
    },
    {
      name: "Double Cheese",
      description: "Double steak, double cheddar, oignons caramelises, sauce BBQ",
      price: 10.9,
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1768&auto=format&fit=crop",
      tags: ["best-seller"],
    },
    {
      name: "Chicken Crispy",
      description: "Poulet pane croustillant, salade iceberg, sauce mayo epice",
      price: 8.9,
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1887&auto=format&fit=crop",
      tags: [],
    },
    {
      name: "Veggie Burger",
      description: "Galette de legumes, avocat, roquette, sauce yaourt",
      price: 9.5,
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=1890&auto=format&fit=crop",
      tags: ["vegetarien"],
    },
    {
      name: "Le Mexicain",
      description: "Steak epice, jalapenos, guacamole, salsa, nachos croustillants",
      price: 11.5,
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1771&auto=format&fit=crop",
      tags: ["piquant"],
    },
    {
      name: "BBQ Bacon",
      description: "Steak, bacon grille, cheddar, oignons frits, sauce BBQ fumee",
      price: 11.9,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1965&auto=format&fit=crop",
      tags: ["populaire"],
    },
  ],
  sides: [
    {
      name: "Frites Maison",
      description: "Frites fraiches coupees a la main",
      price: 3.5,
      image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=1925&auto=format&fit=crop",
      tags: [],
    },
    {
      name: "Onion Rings",
      description: "Rondelles d'oignon panees et croustillantes",
      price: 4.5,
      image: "https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=1887&auto=format&fit=crop",
      tags: ["populaire"],
    },
    {
      name: "Nuggets x6",
      description: "Morceaux de poulet panes, sauce au choix",
      price: 5.9,
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=1773&auto=format&fit=crop",
      tags: [],
    },
    {
      name: "Salade Coleslaw",
      description: "Chou et carottes frais, sauce cremeuse",
      price: 3.0,
      image: "https://images.unsplash.com/photo-1625938145744-e380515399bf?q=80&w=1780&auto=format&fit=crop",
      tags: ["vegetarien"],
    },
  ],
  drinks: [
    {
      name: "Coca-Cola",
      description: "33cl ou 50cl",
      price: 2.9,
      image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=1965&auto=format&fit=crop",
      tags: [],
    },
    {
      name: "Milkshake",
      description: "Vanille, chocolat ou fraise",
      price: 4.9,
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1887&auto=format&fit=crop",
      tags: ["populaire"],
    },
    {
      name: "Limonade Maison",
      description: "Citron frais, menthe et sucre de canne",
      price: 3.5,
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=1887&auto=format&fit=crop",
      tags: [],
    },
    {
      name: "Ice Tea Peche",
      description: "The glace a la peche",
      price: 2.9,
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1964&auto=format&fit=crop",
      tags: [],
    },
  ],
  desserts: [
    {
      name: "Sundae",
      description: "Glace vanille, sauce chocolat, chantilly",
      price: 4.5,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1854&auto=format&fit=crop",
      tags: ["populaire"],
    },
    {
      name: "Cookie Geant",
      description: "Cookie aux pepites de chocolat, tiede",
      price: 2.5,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1964&auto=format&fit=crop",
      tags: [],
    },
    {
      name: "Brownie",
      description: "Brownie chocolat fondant, noix",
      price: 3.5,
      image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?q=80&w=1888&auto=format&fit=crop",
      tags: [],
    },
    {
      name: "Donut",
      description: "Choix de glacages: chocolat, fraise, caramel",
      price: 2.9,
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1964&auto=format&fit=crop",
      tags: [],
    },
  ],
}

const tagConfig = {
  "populaire": { icon: Star, color: "bg-secondary text-secondary-foreground" },
  "best-seller": { icon: Flame, color: "bg-primary text-primary-foreground" },
  "vegetarien": { icon: Leaf, color: "bg-lettuce text-white" },
  "piquant": { icon: Flame, color: "bg-orange-500 text-white" },
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("burgers")

  return (
    <section id="menu" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            Notre Menu
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Des ingredients frais, des recettes gourmandes, un bonheur a chaque bouchee
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all",
                activeCategory === category.id
                  ? "bg-primary text-white shadow-lg scale-105"
                  : "bg-card text-foreground hover:bg-muted border border-border"
              )}
            >
              <span className="text-xl">{category.icon}</span>
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={item.name}
              className="bg-card rounded-3xl overflow-hidden shadow-lg hover-pop group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {item.tags.length > 0 && (
                  <div className="absolute top-3 left-3 flex gap-2">
                    {item.tags.map((tag) => {
                      const config = tagConfig[tag as keyof typeof tagConfig]
                      if (!config) return null
                      const Icon = config.icon
                      return (
                        <span
                          key={tag}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1",
                            config.color
                          )}
                        >
                          <Icon className="h-3 w-3" />
                          {tag}
                        </span>
                      )
                    })}
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-foreground">
                    {item.name}
                  </h3>
                  <span className="text-primary font-bold text-xl whitespace-nowrap">
                    {item.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  {item.description}
                </p>
                <Button
                  className="w-full rounded-full bg-primary text-white font-semibold gap-2 hover-pop"
                >
                  <Plus className="h-4 w-4" />
                  Ajouter
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
