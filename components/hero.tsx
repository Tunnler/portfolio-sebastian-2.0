// components/hero.tsx
"use client"

import Image from "next/image"
import Link from "next/link"
import { FileText, Mail } from "lucide-react"
import { motion } from "motion/react"
import type { Variants } from "motion/react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LinkedInIcon } from "@/components/icons/LinkedIn"
import { GitHubIcon } from "@/components/icons/GitHub"

const easing = [0.22, 1, 0.36, 1] as const

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.15,
    },
  },
}

const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: easing,
    },
  },
}

const scaleInVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: easing,
    },
  },
}

export function Hero() {
  const glassBase =
    "relative overflow-hidden rounded-2xl border backdrop-blur-2xl transition-all duration-300 " +
    "before:pointer-events-none before:absolute before:inset-0 before:bg-white/20 before:opacity-70 " +
    "after:pointer-events-none after:absolute after:inset-px after:rounded-[15px] after:border after:border-white/30 " +
    "hover:-translate-y-0.5 active:translate-y-0"

  const glassPrimary =
    "border-black/10 bg-zinc-950/85 text-white shadow-[0_10px_35px_rgba(0,0,0,0.18)] hover:bg-zinc-950/75 " +
    "dark:border-white/20 dark:bg-white/[0.08] dark:text-white dark:shadow-[0_10px_50px_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.15] " +
    "dark:after:border-white/40 dark:before:bg-white/10 dark:shadow-lg"

  const glassSecondary =
    "border-black/10 bg-white/45 text-zinc-800 shadow-[0_10px_35px_rgba(0,0,0,0.08)] hover:bg-white/70 hover:text-zinc-950 " +
    "dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-200 dark:shadow-[0_10px_35px_rgba(0,0,0,0.24)] dark:hover:bg-white/[0.12] dark:hover:text-white"

  const glassIcon =
    "border-black/10 bg-white/45 text-zinc-700 shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:bg-white/70 hover:text-zinc-950 " +
    "dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:shadow-[0_10px_30px_rgba(0,0,0,0.24)] dark:hover:bg-white/[0.12] dark:hover:text-white"

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen scroll-mt-32 flex-col justify-center overflow-hidden pt-22"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-7"
      >
        <motion.div variants={scaleInVariants}>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative mb-3 size-32 overflow-hidden rounded-full border border-black/10 bg-white/40 shadow-2xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
          >
            <Image
              src="/profile.jpg"
              alt="Foto de perfil"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="mb-6 flex items-center gap-2 text-[11px] font-semibold tracking-[0.35em] text-zinc-500 uppercase dark:text-zinc-400"
        >
          <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.9)]" />
          Disponible para proyectos
        </motion.div>

        <motion.p
          variants={fadeUpVariants}
          className="mb-1 text-sm font-semibold tracking-[0.45em] text-zinc-500 uppercase dark:text-zinc-400"
        >
          Lima, Perú
        </motion.p>

        <motion.div variants={fadeUpVariants} className="mb-4">
          <h1 className="text-6xl leading-none font-bold tracking-tight text-zinc-950 sm:text-7xl md:text-8xl dark:text-white">
            Sebastian
          </h1>

          <h2 className="hero-outline text-6xl leading-none font-bold tracking-tight sm:text-7xl md:text-8xl">
            Rivera
          </h2>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="space-y-5">
          <h3 className="font-mono text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Desarrollador Fullstack & Soluciones IA
            <span className="animate-pulse">_</span>
          </h3>

          <p className="max-w-2xl text-lg leading-relaxed font-medium text-zinc-600 dark:text-zinc-300">
            Especializado en crear aplicaciones web modernas, plataformas
            comerciales y automatizaciones con Inteligencia Artificial. Combino
            desarrollo Fullstack con diseño UI/UX para entregar productos que
            generan impacto.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="mb-4 flex flex-col gap-3 sm:flex-row"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className={cn(glassBase, glassPrimary, "h-12 px-6 font-semibold")}
            >
              <Link href="#contacto" className="relative z-10">
                <Mail className="mr-2 size-4" />
                Trabajemos juntos
              </Link>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className={cn(
                glassBase,
                glassSecondary,
                "h-12 px-6 font-semibold"
              )}
            >
              <Link href="/cv.pdf" target="_blank" className="relative z-10">
                <FileText className="mr-2 size-4" />
                Resume / CV
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="flex flex-wrap items-center gap-3"
        >
          <motion.div
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              href="https://github.com/"
              target="_blank"
              className={cn(
                glassBase,
                glassIcon,
                "flex size-11 items-center justify-center"
              )}
            >
              <GitHubIcon className="relative z-10 size-5" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              href="https://linkedin.com/"
              target="_blank"
              className={cn(
                glassBase,
                glassIcon,
                "flex size-11 items-center justify-center"
              )}
            >
              <LinkedInIcon className="relative z-10 size-5" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link
              href="mailto:sebastian4980@gmail.com"
              className={cn(
                glassBase,
                glassIcon,
                "flex h-11 items-center px-5 text-sm font-semibold"
              )}
            >
              <span className="relative z-10">sebastian4980@gmail.com</span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
