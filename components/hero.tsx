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
    "group relative isolate overflow-hidden rounded-full border backdrop-blur-2xl backdrop-saturate-150 " +
    "transition-all duration-300 ease-out " +
    "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-white/25 before:opacity-70 " +
    "after:pointer-events-none after:absolute after:inset-px after:rounded-full after:border after:border-white/35 " +
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"

  const glassPrimary =
    "border-white/35 bg-white/30 text-zinc-950 " +
    "shadow-[0_8px_30px_rgba(0,0,0,0.10),inset_0_1px_0_rgba(255,255,255,0.65),inset_0_-18px_40px_rgba(255,255,255,0.18)] " +
    "hover:bg-white/45 hover:shadow-[0_14px_45px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-18px_40px_rgba(255,255,255,0.22)] " +
    "dark:border-white/18 dark:bg-white/[0.10] dark:text-white " +
    "dark:shadow-[0_10px_35px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-18px_45px_rgba(255,255,255,0.06)] " +
    "dark:hover:bg-white/[0.16] dark:after:border-white/25 dark:before:bg-white/10"

  const glassSecondary =
    "border-white/35 bg-white/20 text-zinc-800 " +
    "shadow-[0_8px_28px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-16px_36px_rgba(255,255,255,0.14)] " +
    "hover:bg-white/35 hover:text-zinc-950 " +
    "dark:border-white/14 dark:bg-white/[0.07] dark:text-zinc-200 " +
    "dark:shadow-[0_10px_32px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-16px_40px_rgba(255,255,255,0.05)] " +
    "dark:hover:bg-white/[0.13] dark:hover:text-white dark:after:border-white/22 dark:before:bg-white/8"

  const glassIcon =
    "border-white/35 bg-white/20 text-zinc-700 " +
    "shadow-[0_8px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-14px_32px_rgba(255,255,255,0.12)] " +
    "hover:bg-white/35 hover:text-zinc-950 " +
    "dark:border-white/14 dark:bg-white/[0.07] dark:text-zinc-300 " +
    "dark:shadow-[0_10px_28px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-14px_36px_rgba(255,255,255,0.04)] " +
    "dark:hover:bg-white/[0.13] dark:hover:text-white dark:after:border-white/22 dark:before:bg-white/8"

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
            className="relative mb-3 size-32 overflow-hidden rounded-full border border-black/10 bg-white/40 shadow-2xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-white/4"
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
