"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Clock, Percent } from "lucide-react"

const promos = [
  {
    id: 1,
    title: "2 Menus = 1 Dessert Offert",
    description: "Pour 2 menus achetes, recevez un dessert gratuit",
    validity: "Valable du lundi au jeudi",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1964&auto=format&fit=crop",
    badge: "-50%",
  },
  {
    id: 2,
    title: "Happy Hour 15h-18h",
    description: "Toutes les boissons a -30% chaque jour",
    validity: "Du lundi au vendredi",
    image: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?q=80&w=1888&auto=format&fit=crop",
    badge: "-30%",
  },
  {
    id: 3,
    title: "Menu Anniversaire",
    description: "Votre menu offert le jour de votre anniversaire",
    validity: "Sur presentation d'une piece d'identite",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1936&auto=format&fit=crop",
    badge: "GRATUIT",
  },
  {
    id: 4,
    title: "Fidelite Recompensee",
    description: "10eme visite = Menu gratuit avec la carte fidelite",
    validity: "Programme permanent",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=1770&auto=format&fit=crop",
    badge: "10=1",
  },
]

export function PromoSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScroll()
    const ref = scrollRef.current
    if (ref) {
      ref.addEventListener("scroll", checkScroll)
      return () => ref.removeEventListener("scroll", checkScroll)
    }
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 340
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="promos" className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 
              className="text-3xl md:text-4xl font-bold text-foreground mb-2"
              style={{ fontFamily: 'var(--font-fredoka)' }}
            >
              <Percent className="inline-block h-8 w-8 text-primary mr-2" />
              Nos Promos du Moment
            </h2>
            <p className="text-muted-foreground">
              Des offres a ne pas manquer !
            </p>
          </div>
          
          <div className="hidden sm:flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="rounded-full"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="rounded-full"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {promos.map((promo) => (
            <div
              key={promo.id}
              className="flex-shrink-0 w-80 bg-card rounded-3xl overflow-hidden shadow-lg hover-pop snap-start"
            >
              <div className="relative h-48">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full font-bold text-lg">
                  {promo.badge}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {promo.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {promo.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {promo.validity}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
