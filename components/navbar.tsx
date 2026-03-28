"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Moon, Sun, Menu, X, ShoppingBag } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#promos", label: "Promos" },
  { href: "#kids", label: "Espace Kids" },
  { href: "#about", label: "Notre Histoire" },
  { href: "#contact", label: "Nous Trouver" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-primary"
      )}
    >
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-2xl">🍔</span>
            </div>
            <span 
              className={cn(
                "text-2xl font-bold transition-colors",
                isScrolled ? "text-primary" : "text-white"
              )}
              style={{ fontFamily: 'var(--font-fredoka)' }}
            >
              Burger Family
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-semibold transition-colors hover:text-secondary",
                  isScrolled ? "text-foreground" : "text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={cn(
                  "rounded-full",
                  isScrolled
                    ? "text-foreground hover:bg-muted"
                    : "text-white hover:bg-white/20"
                )}
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
                <span className="sr-only">Changer le theme</span>
              </Button>
            )}

            {/* Order Button */}
            <Link href="#menu" className="hidden sm:block">
              <Button
                className={cn(
                  "rounded-full px-6 font-bold gap-2 transition-all hover-pop",
                  isScrolled
                    ? "bg-primary text-white hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                )}
              >
                <ShoppingBag className="h-4 w-4" />
                Commander
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "lg:hidden rounded-full",
                isScrolled
                  ? "text-foreground hover:bg-muted"
                  : "text-white hover:bg-white/20"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300",
            isMobileMenuOpen ? "max-h-96 mt-4" : "max-h-0"
          )}
        >
          <div className="flex flex-col gap-2 py-4 bg-card rounded-2xl px-4 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground font-semibold py-3 px-4 hover:bg-muted rounded-xl transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="#menu" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full rounded-full bg-primary text-white font-bold mt-2">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Commander
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
