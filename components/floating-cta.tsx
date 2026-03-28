"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <Link
      href="#reservation"
      className={cn(
        "fixed bottom-6 right-6 z-40 md:hidden bg-primary text-primary-foreground p-4 rounded-full shadow-lg transition-all duration-300 glow-blue",
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 pointer-events-none"
      )}
    >
      <Calendar className="h-6 w-6" />
      <span className="sr-only">Reserve a Table</span>
    </Link>
  )
}
