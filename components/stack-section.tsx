// components/stack-section.tsx
import type { ComponentType, SVGProps } from "react"

import { cn } from "@/lib/utils"

import { HTMLIcon } from "@/components/icons/stack/HTML"
import { CssIcon } from "@/components/icons/stack/CSS"
import { JavaScriptIcon } from "@/components/icons/stack/JavaScript"
import { TypeScriptIcon } from "@/components/icons/stack/TypeScript"
import { ReactIcon } from "@/components/icons/stack/React"
import { NextjsIcon } from "@/components/icons/stack/Nextjs"
import { TailwindIcon } from "@/components/icons/stack/Tailwind"
import { ShadcnIcon } from "@/components/icons/stack/Shadcn"

import { NodeIcon } from "@/components/icons/stack/Node"
import { ExpressIcon } from "@/components/icons/stack/Express"
import { PrismaIcon } from "@/components/icons/stack/Prisma"
import { PostgresqlIcon } from "@/components/icons/stack/Postgresql"
import { MysqlIcon } from "@/components/icons/stack/Mysql"
import { SupabaseIcon } from "@/components/icons/stack/Supabase"

import { DockerIcon } from "@/components/icons/stack/Docker"
import { AwsIcon } from "@/components/icons/stack/AWS"
import { GitIcon } from "@/components/icons/stack/Git"
import { GithubIcon } from "@/components/icons/stack/GitHub"
import { VercelIcon } from "@/components/icons/stack/Vercel"
import { PostmanIcon } from "@/components/icons/stack/Postman"
import { FigmaIcon } from "@/components/icons/stack/Figma"
import { ChatGPTIcon } from "@/components/icons/stack/Chatgpt"
import { AzureIcon } from "@/components/icons/stack/Azure"
import { LinuxIcon } from "@/components/icons/stack/Linux"
import { WordPressIcon } from "@/components/icons/stack/Wordpress"
import { GoogleCloudIcon } from "@/components/icons/stack/GoogleCloud"

import { PythonIcon } from "@/components/icons/stack/Python"
import { CursorIcon } from "@/components/icons/stack/Cursor"
import { NPMIcon } from "@/components/icons/stack/Npm"
import { NginxIcon } from "@/components/icons/stack/Nginx"
import { ClaudeAIIcon } from "@/components/icons/stack/Claude"
import { PhpIcon } from "@/components/icons/stack/Php"

type StackIcon = ComponentType<SVGProps<SVGSVGElement>>

type Technology = {
  name: string
  icon: StackIcon
}

type StackGroup = {
  title: string
  technologies: Technology[]
}

const stackGroups: StackGroup[] = [
  {
    title: "Frontend",
    technologies: [
      { name: "React", icon: ReactIcon },
      { name: "Next.js", icon: NextjsIcon },
      { name: "TypeScript", icon: TypeScriptIcon },
      { name: "JavaScript", icon: JavaScriptIcon },
      { name: "HTML", icon: HTMLIcon },
      { name: "CSS", icon: CssIcon },
      { name: "Tailwind", icon: TailwindIcon },
      { name: "shadcn/ui", icon: ShadcnIcon },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Node.js", icon: NodeIcon },
      { name: "Express", icon: ExpressIcon },
      { name: "Python", icon: PythonIcon },
      { name: "Prisma", icon: PrismaIcon },
      { name: "Supabase", icon: SupabaseIcon },
      { name: "PostgreSQL", icon: PostgresqlIcon },
      { name: "MySQL", icon: MysqlIcon },
      { name: "Php", icon: PhpIcon },
    ],
  },
  {
    title: "Cloud & DevOps",
    technologies: [
      { name: "AWS", icon: AwsIcon },
      { name: "Docker", icon: DockerIcon },
      { name: "Azure", icon: AzureIcon },
      { name: "Google Cloud", icon: GoogleCloudIcon },
      { name: "Linux", icon: LinuxIcon },
      { name: "Git", icon: GitIcon },
      { name: "Nginx", icon: NginxIcon },
      { name: "Vercel", icon: VercelIcon },
    ],
  },
  {
    title: "Dev Tools & Otros",
    technologies: [
      { name: "GitHub", icon: GithubIcon },
      { name: "Claude AI", icon: ClaudeAIIcon },
      { name: "ChatGPT", icon: ChatGPTIcon },
      { name: "Cursor", icon: CursorIcon },
      { name: "WordPress", icon: WordPressIcon },
      { name: "Postman", icon: PostmanIcon },
      { name: "Figma", icon: FigmaIcon },
      { name: "NPM", icon: NPMIcon },
    ],
  },
]

export function StackSection() {
  return (
    <section id="stack" className="scroll-mt-32 py-24">
      <div className="mb-10 space-y-3">
        <p className="text-sm font-semibold tracking-[0.35em] text-zinc-500 uppercase dark:text-zinc-400">
          Stack
        </p>

        <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Tecnologías
        </h2>

        <p className="max-w-2xl text-base leading-relaxed font-medium text-zinc-600 dark:text-zinc-300">
          Un conjunto de tecnologías modernas que utilizo para desarrollar aplicaciones web rápidas, funcionales y con un diseño cuidado.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {stackGroups.map((group) => (
          <article
            key={group.title}
            className={cn(
              "group relative aspect-square overflow-hidden rounded-[2rem] border p-4 backdrop-blur-2xl transition-all duration-300 sm:p-5",
              "border-black/10 bg-white/45 shadow-[0_18px_55px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:bg-white/70",
              "dark:border-white/10 dark:bg-white/4 dark:shadow-[0_18px_55px_rgba(0,0,0,0.35)] dark:hover:bg-white/7"
            )}
          >
            <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/60 via-white/10 to-transparent opacity-70 dark:from-white/8 dark:via-white/2" />
            <div className="pointer-events-none absolute inset-px rounded-[1.95rem] border border-white/40 dark:border-white/5" />

            <div className="relative z-10 flex h-full flex-col">
              <h3 className="text-center text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                {group.title}
              </h3>

              <div className="grid flex-1 grid-cols-4 place-items-center gap-x-2 gap-y-4 pt-6">
                {group.technologies.map((technology) => {
                  const Icon = technology.icon

                  return (
                    <div
                      key={technology.name}
                      className="flex min-w-0 flex-col items-center gap-2 text-center"
                    >
                      <div
                        className={cn(
                          "flex size-12 items-center justify-center rounded-2xl border backdrop-blur-xl transition-all duration-300 sm:size-13 md:size-14",
                          "border-black/10 bg-white/45 shadow-[0_10px_30px_rgba(0,0,0,0.08)]",
                          "group-hover:bg-white/65",
                          "dark:border-white/10 dark:bg-white/5 dark:shadow-[0_10px_30px_rgba(0,0,0,0.25)]",
                          "dark:group-hover:bg-white/9"
                        )}
                      >
                        <Icon className="size-7 sm:size-8" />
                      </div>

                      <span className="max-w-16 truncate text-[11px] font-bold text-zinc-700 sm:max-w-20 sm:text-xs dark:text-zinc-300">
                        {technology.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
