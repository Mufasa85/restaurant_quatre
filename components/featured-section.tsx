"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const featuredDishes = [
  {
    name: "Wagyu Perfection",
    description: "Our signature A5 Japanese wagyu, aged to perfection",
    image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?q=80&w=1974&auto=format&fit=crop",
  },
  {
    name: "Ocean&apos;s Treasure",
    description: "Fresh catches transformed into culinary art",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop",
  },
  {
    name: "Garden Symphony",
    description: "Seasonal vegetables celebrating nature&apos;s bounty",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1974&auto=format&fit=crop",
  },
]

export function FeaturedSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Chef&apos;s Selection
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Signature Creations
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover our most celebrated dishes, each a testament to culinary
            innovation and artistry.
          </p>
        </div>

        {/* Featured Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {featuredDishes.map((dish, index) => (
            <div
              key={dish.name}
              className={`group relative overflow-hidden rounded-2xl transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <div className="aspect-[3/4] relative">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-marine/90 via-marine/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-2xl font-bold mb-2">{dish.name}</h3>
                <p className="text-white/80 text-sm">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
