// components/navbar.tsx
"use client"

import { useEffect, useRef, useState } from "react" // <-- Añadido useRef
import Link from "next/link"
import { useTheme } from "next-themes"
import { AnimatePresence, motion } from "motion/react"
import {
  Folder,
  Home,
  Layers3,
  Mail,
  Moon,
  Sun,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  {
    label: "Inicio",
    href: "#inicio",
    icon: Home,
    id: "inicio",
  },
  {
    label: "Perfil",
    href: "#perfil",
    icon: UserRound,
    id: "perfil",
  },
  {
    label: "Proyectos",
    href: "#proyectos",
    icon: Folder,
    id: "proyectos",
  },
  {
    label: "Stack",
    href: "#stack",
    icon: Layers3,
    id: "stack",
  },
  {
    label: "Contacto",
    href: "#contacto",
    icon: Mail,
    id: "contacto",
  },
]

export function Navbar() {
  const [activeSection, setActiveSection] = useState("inicio")
  const [mounted, setMounted] = useState(false)
  // Candado para evitar que el observer dispare durante el scroll por click
  const isClickScrolling = useRef(false) 

  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        // Si estamos scrolleando por un click, ignoramos el observer
        if (isClickScrolling.current) return

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    )

    sections.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const isDark = theme === "dark"

  // Función al hacer click
  const handleNavClick = (id: string) => {
    setActiveSection(id) // La burbuja se mueve inmediatamente
    
    // Activamos el candado
    isClickScrolling.current = true
    
    // Después de 800ms (duración del scroll suave), desactivamos el candado
    setTimeout(() => {
      isClickScrolling.current = false
    }, 3000)
  }

  return (
    <header className="fixed left-0 top-5 z-50 w-full px-4">
      <div className="mx-auto w-full md:max-w-2xl lg:max-w-3xl">
        <nav
          className={cn(
            "relative flex items-center justify-between rounded-full border px-2 py-2",
            "shadow-[0_8px_40px_rgba(0,0,0,0.16)] backdrop-blur-2xl",
            "border-black/10 bg-white/45",
            "dark:border-white/10 dark:bg-black/25 dark:shadow-[0_8px_40px_rgba(0,0,0,0.35)]",
            "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-white/20 dark:before:bg-white/3",
            "after:pointer-events-none after:absolute after:inset-px after:rounded-full after:border after:border-white/30 dark:after:border-white/4"
          )}
        >
          <div className="relative z-10 flex min-w-0 items-center gap-1">   
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  scroll={true}
                  onClick={() => handleNavClick(item.id)} // <-- Usamos la nueva función
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300",
                    isActive
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-500 dark:hover:text-zinc-100"
                  )}
                >
                  {/* BURBUJA ANIMADA */}
                  {isActive && (
                    <motion.div
                      layoutId="navBubble"
                      className={cn(
                        "absolute inset-0 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.16)]",
                        "bg-zinc-950",
                        "dark:bg-[#f4eee6] dark:shadow-[0_6px_20px_rgba(244,238,230,0.18)]"
                      )}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* CONTENIDO (Icono y Texto) */}
                  <Icon
                    className={cn(
                      "relative z-10 size-4 shrink-0 transition-colors duration-300",
                      isActive ? "text-white dark:text-zinc-950" : "text-zinc-500"
                    )}
                  />

                  <span className="relative z-10 hidden sm:inline">
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </div>

          <div className="relative z-10 ml-1 flex items-center">
            <button
              type="button"
              aria-label="Cambiar tema"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={cn(
                "relative flex size-9 items-center justify-center rounded-full border transition-all duration-300",
                "border-black/10 bg-white/60 text-zinc-700 hover:bg-white hover:text-zinc-950",
                "dark:border-white/10 dark:bg-white/6 dark:text-zinc-300 dark:hover:bg-white/12 dark:hover:text-white"
              )}
            >
              {mounted ? (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDark ? "sun" : "moon"}
                    initial={{ y: -15, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 15, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDark ? (
                      <Sun className="size-4" />
                    ) : (
                      <Moon className="size-4" />
                    )}
                  </motion.div>
                </AnimatePresence>
              ) : (
                <span className="size-4" />
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}