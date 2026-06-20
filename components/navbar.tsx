// components/navbar.tsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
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

  return (
    <header className="fixed left-0 top-5 z-50 w-full px-4">
      <div className="mx-auto w-full md:max-w-2xl lg:max-w-3xl">
        <nav
          className={cn(
            "relative flex items-center justify-between rounded-full border px-2 py-2",
            "shadow-[0_8px_40px_rgba(0,0,0,0.16)] backdrop-blur-2xl",
            "border-black/10 bg-white/45",
            "dark:border-white/10 dark:bg-black/25 dark:shadow-[0_8px_40px_rgba(0,0,0,0.35)]",
            "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-white/20 dark:before:bg-white/[0.03]",
            "after:pointer-events-none after:absolute after:inset-px after:rounded-full after:border after:border-white/30 dark:after:border-white/[0.04]"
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
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-all duration-300",
                    "text-zinc-500 hover:text-zinc-950",
                    "dark:text-zinc-500 dark:hover:text-zinc-100",
                    isActive &&
                      "bg-zinc-950 text-white shadow-[0_6px_20px_rgba(0,0,0,0.16)] hover:text-white",
                    isActive &&
                      "dark:bg-[#f4eee6] dark:text-zinc-950 dark:shadow-[0_6px_20px_rgba(244,238,230,0.18)] dark:hover:text-zinc-950"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4 shrink-0 transition-all duration-300",
                      isActive
                        ? "text-white dark:text-zinc-950"
                        : "text-zinc-500"
                    )}
                  />

                  <span className="hidden sm:inline">{item.label}</span>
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
                "flex size-9 items-center justify-center rounded-full border transition-all duration-300",
                "border-black/10 bg-white/60 text-zinc-700 hover:bg-white hover:text-zinc-950",
                "dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/[0.12] dark:hover:text-white"
              )}
            >
              {mounted ? (
                isDark ? (
                  <Sun className="size-4" />
                ) : (
                  <Moon className="size-4" />
                )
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