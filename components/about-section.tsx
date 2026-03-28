"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Award, Leaf, Clock } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized excellence in culinary innovation",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Locally sourced seasonal produce daily",
  },
  {
    icon: Clock,
    title: "Since 1985",
    description: "Four decades of culinary excellence",
  },
]

export function AboutSection() {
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
    <section
      ref={sectionRef}
      id="about"
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop"
                alt="Executive Chef"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
              <p className="font-serif text-4xl font-bold">40+</p>
              <p className="text-sm opacity-90">Years of Excellence</p>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              A Legacy of Culinary Excellence
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Founded in 1985 by Chef Jean-Pierre Moreau, Maison Bleue has been a beacon
              of fine dining excellence. Our philosophy centers on the belief that
              exceptional cuisine is born from respect for ingredients, passion for
              craft, and dedication to innovation.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Today, under the guidance of Executive Chef Marie Laurent, we continue
              this tradition while embracing contemporary techniques. Every dish tells
              a story of heritage, creativity, and unwavering commitment to perfection.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`text-center sm:text-left transition-all duration-700 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-3">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
