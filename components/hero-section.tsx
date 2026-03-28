"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"

const slides = [
  {
    id: 1,
    title: "Le Double Smash",
    subtitle: "Nouveau !",
    description: "Double steak, cheddar fondu, sauce secrete et oignons caramelises",
    price: "9,90",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop",
    bgColor: "bg-primary",
  },
  {
    id: 2,
    title: "Menu Enfant",
    subtitle: "Pour les petits !",
    description: "Mini burger, frites, boisson et surprise a chaque menu",
    price: "6,50",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1771&auto=format&fit=crop",
    bgColor: "bg-secondary",
  },
  {
    id: 3,
    title: "Bucket Family",
    subtitle: "A partager !",
    description: "4 burgers, grandes frites, nuggets et 4 boissons pour toute la famille",
    price: "34,90",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1965&auto=format&fit=crop",
    bgColor: "bg-lettuce",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  const slide = slides[currentSlide]

  return (
    <section className="relative min-h-[90vh] pt-20 overflow-hidden">
      {/* Background */}
      <div 
        className={`absolute inset-0 transition-colors duration-500 ${slide.bgColor}`}
      />
      
      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-white/10 rounded-full" />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[70vh]">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <span 
              className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold mb-4 animate-bounce-slow"
            >
              {slide.subtitle}
            </span>
            
            <h1 
              className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance"
              style={{ fontFamily: 'var(--font-fredoka)' }}
            >
              {slide.title}
            </h1>
            
            <p className="text-white/90 text-xl mb-8 max-w-md mx-auto lg:mx-0">
              {slide.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Link href="#menu">
                <Button
                  size="lg"
                  className="rounded-full px-8 py-6 text-lg font-bold bg-white text-foreground hover:bg-white/90 fun-shadow"
                >
                  Commander - {slide.price}
                </Button>
              </Link>
              <span className="text-white/80 font-semibold">
                ou voir le menu complet
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover rounded-full shadow-2xl transition-transform duration-500 hover:scale-105"
                priority
              />
              {/* Price badge */}
              <div className="absolute -bottom-4 -right-4 bg-secondary text-secondary-foreground w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold shadow-lg animate-bounce-slow">
                <span className="text-sm">des</span>
                <span className="text-2xl">{slide.price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            className="rounded-full bg-white/20 text-white hover:bg-white/30"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide 
                    ? "bg-white w-8" 
                    : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            className="rounded-full bg-white/20 text-white hover:bg-white/30"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className={`rounded-full text-white ${
              isAutoPlaying ? "bg-white/20" : "bg-white/40"
            }`}
          >
            <Play className={`h-4 w-4 ${isAutoPlaying ? "" : "opacity-50"}`} />
          </Button>
        </div>
      </div>
    </section>
  )
}
