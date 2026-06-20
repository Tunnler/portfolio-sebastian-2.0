"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import GitHub, { GitHubIcon } from "@/components/icons/GitHub"

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { Project, projects } from "@/data/projects"

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [activeImage, setActiveImage] = useState(0)

    function handleDialogOpenChange(open: boolean) {
        setIsDialogOpen(open)

        if (!open) {
            setTimeout(() => {
                setSelectedProject(null)
            }, 250)
        }
    }

    function openProject(project: Project) {
        setSelectedProject(project)
        setIsDialogOpen(true)
    }

    return (
        <section id="proyectos" className="scroll-mt-32 py-24">
            <div className="mb-10 space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500 dark:text-zinc-400">
                    Proyectos
                </p>

                <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Trabajos destacados
                </h2>

                <p className="max-w-2xl text-base font-medium leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Una selección de proyectos donde combino desarrollo full stack,
                    diseño de interfaces modernas y soluciones orientadas a negocio.
                </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                {projects.map((project) => (
                    <button
                        key={project.slug}
                        type="button"
                        onClick={() => openProject(project)}
                        className={cn(
                            "group relative w-full overflow-hidden rounded-[1.7rem] border p-2.5 text-left backdrop-blur-2xl transition-all duration-300",
                            "border-black/10 bg-white/45 shadow-[0_18px_55px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:bg-white/70",
                            "dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_18px_55px_rgba(0,0,0,0.35)] dark:hover:bg-white/[0.07]"
                        )}
                    >
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/50 via-white/10 to-transparent opacity-70 dark:from-white/[0.08] dark:via-white/[0.02]" />
                        <div className="pointer-events-none absolute inset-px rounded-[1.6rem] border border-white/40 dark:border-white/[0.04]" />

                        <div className="relative z-10">
                            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.2rem] border border-black/10 bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04]">
                                <Image
                                    src={project.images[0]}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                                />

                                <div className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-xl transition group-hover:bg-white group-hover:text-zinc-950">
                                    <ArrowUpRight className="size-4" />
                                </div>
                            </div>

                            <div className="space-y-3 p-3">
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                                        {project.title}
                                    </h3>

                                    <p className="mt-2 inline-flex rounded-full border border-black/10 bg-white/50 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.22em] text-zinc-500 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-400">
                                        {project.category}
                                    </p>
                                </div>

                                <p className="line-clamp-3 text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-300">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.stacks[0]?.items.slice(0, 4).map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-full border border-black/10 bg-white/45 px-2.5 py-1 text-[11px] font-semibold text-zinc-600 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            <Dialog open={isDialogOpen} onOpenChange={handleDialogOpenChange}>
                {selectedProject && (
                    <DialogContent
                        className={cn(
                            "max-h-[90vh] overflow-hidden p-0 sm:max-w-3xl",
                            "rounded-[2rem] border backdrop-blur-2xl",
                            "border-black/10 bg-white/65 shadow-[0_25px_80px_rgba(0,0,0,0.18)]",
                            "dark:border-white/10 dark:bg-black/35 dark:shadow-[0_25px_90px_rgba(0,0,0,0.65)]",
                            "supports-[backdrop-filter]:bg-white/55 supports-[backdrop-filter]:dark:bg-black/35"
                        )}
                    >
                        <div className="relative flex max-h-[90vh] flex-col overflow-hidden rounded-[2rem]">
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/60 via-white/20 to-transparent dark:from-white/[0.10] dark:via-white/[0.03] dark:to-transparent" />
                            <div className="pointer-events-none absolute inset-px rounded-[1.95rem] border border-white/50 dark:border-white/[0.06]" />


                            {/* HEADER FIJO */}
                            <div className="relative z-20 shrink-0 border-b border-black/10 bg-white/55 p-6 pr-24 backdrop-blur-2xl dark:border-white/10 dark:bg-black/35">
                                <DialogHeader className="space-y-0 text-left">
                                    <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
                                        <div className="min-w-0">
                                            <DialogTitle className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                                                {selectedProject.title}
                                            </DialogTitle>

                                            <DialogDescription className="mt-2 inline-flex rounded-full border border-black/10 bg-white/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-400">
                                                {selectedProject.category}
                                            </DialogDescription>
                                        </div>

                                        <div className="flex h-9 items-center gap-2">
                                            {selectedProject.githubUrl && (
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="ghost"
                                                    className={cn(
                                                        "h-9 rounded-full border border-black/10 bg-white/45 px-4 text-zinc-700 backdrop-blur-xl",
                                                        "hover:bg-white/70 hover:text-zinc-950",
                                                        "dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/[0.12] dark:hover:text-white"
                                                    )}
                                                >
                                                    <Link href={selectedProject.githubUrl} target="_blank">
                                                        <GitHubIcon className="mr-2 size-4" />
                                                        Código
                                                    </Link>
                                                </Button>
                                            )}

                                            {selectedProject.siteUrl && (
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="ghost"
                                                    className={cn(
                                                        "h-9 rounded-full border border-black/10 bg-white/60 px-4 text-zinc-900 backdrop-blur-xl",
                                                        "shadow-[0_10px_30px_rgba(0,0,0,0.10)] hover:bg-white/80",
                                                        "dark:border-white/10 dark:bg-white/[0.10] dark:text-white dark:hover:bg-white/[0.16]"
                                                    )}
                                                >
                                                    <Link href={selectedProject.siteUrl} target="_blank">
                                                        Ver sitio
                                                        <ExternalLink className="ml-2 size-4" />
                                                    </Link>
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </DialogHeader>
                            </div>

                            {/* CONTENIDO CON SCROLL INTERNO */}
                            <div className="relative z-10 flex-1 overflow-y-auto">
                                <div className="space-y-7 p-6">
                                    <Carousel
                                        opts={{
                                            align: "start",
                                            loop: true,
                                        }}
                                        className="w-full"
                                    >
                                        <CarouselContent>
                                            {selectedProject.images.map((image, index) => (
                                                <CarouselItem key={image}>
                                                    <div className="relative aspect-[16/9] overflow-hidden rounded-[1.4rem] border border-black/10 bg-white/30 shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_70px_rgba(0,0,0,0.45)]">
                                                        <Image
                                                            src={image}
                                                            alt={`${selectedProject.title} imagen ${index + 1}`}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                </CarouselItem>
                                            ))}
                                        </CarouselContent>

                                        <CarouselPrevious className="left-4 border-white/20 bg-black/30 text-white backdrop-blur-xl hover:bg-white hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.08] dark:hover:bg-white dark:hover:text-zinc-950" />
                                        <CarouselNext className="right-4 border-white/20 bg-black/30 text-white backdrop-blur-xl hover:bg-white hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.08] dark:hover:bg-white dark:hover:text-zinc-950" />
                                    </Carousel>

                                    <p className="text-lg font-semibold leading-relaxed text-zinc-700 dark:text-zinc-300">
                                        {selectedProject.longDescription}
                                    </p>

                                    <div className="border-t border-black/10 pt-6 dark:border-white/10">
                                        <div className="grid gap-6 sm:grid-cols-2">
                                            {selectedProject.stacks.map((stack) => (
                                                <div key={stack.title} className="space-y-3">
                                                    <h4 className="text-xs font-bold uppercase tracking-[0.35em] text-zinc-500 dark:text-zinc-400">
                                                        {stack.title}
                                                    </h4>

                                                    <div className="flex flex-wrap gap-2">
                                                        {stack.items.map((item) => (
                                                            <span
                                                                key={item}
                                                                className="rounded-full border border-black/10 bg-white/45 px-3 py-1.5 text-xs font-semibold text-zinc-700 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
                                                            >
                                                                {item}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        {selectedProject.sections.map((section) => (
                                            <div key={section.title} className="space-y-2">
                                                <h4 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                                                    {section.title}
                                                </h4>

                                                <p className="text-base font-medium leading-relaxed text-zinc-600 dark:text-zinc-300">
                                                    {section.content}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </DialogContent>
                )}
            </Dialog>
        </section>
    )
}