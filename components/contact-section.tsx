"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { GitHubIcon } from "@/components/icons/GitHub"
import { LinkedInIcon } from "@/components/icons/LinkedIn"

const contact = {
  email: "sebastian4980@gmail.com",
  location: "Lima, Perú",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  whatsapp: "https://wa.me/51XXXXXXXXX",
}

const contactLinks = [
  {
    label: "GitHub",
    href: contact.github,
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: contact.linkedin,
    icon: LinkedInIcon,
  },
  {
    label: "WhatsApp",
    href: contact.whatsapp,
    icon: MessageCircle,
  },
]

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    await navigator.clipboard.writeText(contact.email)
    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 1800)
  }

  return (
    <section id="contacto" className="scroll-mt-32 py-24">
      <div className="mb-10 space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500 dark:text-zinc-400">
          Contacto
        </p>

        <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Trabajemos juntos
        </h2>
      </div>

      <div
        className={cn(
          "relative overflow-hidden rounded-[2rem] border p-5 backdrop-blur-2xl sm:p-7",
          "border-black/10 bg-white/45 shadow-[0_18px_55px_rgba(0,0,0,0.08)]",
          "dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_18px_55px_rgba(0,0,0,0.35)]"
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/60 via-white/10 to-transparent opacity-70 dark:from-white/[0.08] dark:via-white/[0.02]" />
        <div className="pointer-events-none absolute inset-px rounded-[1.95rem] border border-white/40 dark:border-white/[0.05]" />

        <div className="relative z-10 space-y-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/50 px-3 py-1.5 text-xs font-semibold text-zinc-600 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300">
                <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.9)]" />
                Disponible para proyectos
              </div>

              <div className="space-y-3">
                <h3 className="max-w-xl text-3xl font-black tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                  ¿Tienes una idea o proyecto en mente?
                </h3>

                <p className="max-w-xl text-base font-medium leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Estoy abierto a colaborar en aplicaciones web, sistemas
                  comerciales, landing pages, automatizaciones y soluciones con
                  IA.
                </p>
              </div>
            </div>

            <div className="flex size-16 shrink-0 items-center justify-center rounded-[1.5rem] border border-black/10 bg-white/50 text-zinc-950 shadow-[0_12px_35px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[0_12px_35px_rgba(0,0,0,0.3)]">
              <Send className="size-7" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div
              className={cn(
                "rounded-[1.5rem] border p-4 backdrop-blur-xl",
                "border-black/10 bg-white/40",
                "dark:border-white/10 dark:bg-white/[0.04]"
              )}
            >
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                <Mail className="size-4" />
                Email
              </div>

              <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                {contact.email}
              </p>
            </div>

            <div
              className={cn(
                "rounded-[1.5rem] border p-4 backdrop-blur-xl",
                "border-black/10 bg-white/40",
                "dark:border-white/10 dark:bg-white/[0.04]"
              )}
            >
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                <MapPin className="size-4" />
                Ubicación
              </div>

              <p className="text-sm font-bold text-zinc-900 dark:text-white">
                {contact.location}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              variant="ghost"
              className={cn(
                "h-12 rounded-2xl border px-6 font-semibold backdrop-blur-2xl",
                "border-black/10 bg-zinc-950/85 text-white shadow-[0_10px_35px_rgba(0,0,0,0.18)] hover:bg-zinc-950/75 hover:text-white",
                "dark:border-white/15 dark:bg-white/[0.12] dark:text-white dark:shadow-[0_10px_35px_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.18]"
              )}
            >
              <Link href={`mailto:${contact.email}`}>
                <Mail className="mr-2 size-4" />
                Enviar mensaje
              </Link>
            </Button>

            <Button
              type="button"
              size="lg"
              variant="ghost"
              onClick={copyEmail}
              className={cn(
                "h-12 rounded-2xl border px-6 font-semibold backdrop-blur-2xl",
                "border-black/10 bg-white/45 text-zinc-800 shadow-[0_10px_35px_rgba(0,0,0,0.08)] hover:bg-white/70 hover:text-zinc-950",
                "dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-200 dark:shadow-[0_10px_35px_rgba(0,0,0,0.24)] dark:hover:bg-white/[0.12] dark:hover:text-white"
              )}
            >
              {copied ? (
                <>
                  <Check className="mr-2 size-4" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="mr-2 size-4" />
                  Copiar email
                </>
              )}
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {contactLinks.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  className={cn(
                    "group flex items-center justify-between rounded-[1.4rem] border p-4 backdrop-blur-xl transition-all duration-300",
                    "border-black/10 bg-white/40 text-zinc-700 hover:-translate-y-0.5 hover:bg-white/70 hover:text-zinc-950",
                    "dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.09] dark:hover:text-white"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-2xl border border-black/10 bg-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
                      <Icon className="size-5" />
                    </div>

                    <span className="text-sm font-bold">{item.label}</span>
                  </div>

                  <ArrowUpRight className="size-4 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      <footer className="pt-10 text-center text-xs font-medium text-zinc-500 dark:text-zinc-500">
        © {new Date().getFullYear()} Sebastian Rivera. Diseñado y desarrollado
        con Next.js.
      </footer>
    </section>
  )
}