// components/profile.tsx
import { BadgeCheck } from "lucide-react"
import { cn } from "@/lib/utils"

const experiences = [
    {
        role: "Desarrollador Fullstack",
        company: "Marco Peruana",
        date: "02/2025 — 09/2025",
        points: [
            "Desarrollé HSEQ Platform, una solución para digitalizar y automatizar la gestión de Reportes de Actos y Condiciones (RACs), eliminando procesos manuales.",
            "Implementé generación automática de reportes en PDF y Excel, notificaciones automáticas y centralización de datos para toma de decisiones.",
            "Añadí un módulo de creación y gestión de evaluaciones similar a Google Forms, permitiendo enviar evaluaciones por áreas y recopilar respuestas dentro de la plataforma.",
            "Integré autenticación segura con Auth.js, consultas a SAP HANA, generación de documentos con puppeteer y exceljs, y despliegue contenerizado en AWS EC2."
        ],
        stack: ["React", "Next.js", "TypeScript", "Prisma", "Docker", "AWS"]
    },
    {
        role: "Desarrollador Frontend",
        company: "PK Soluciones",
        date: "11/2024 — 02/2025",
        points: [
            "Diseñé e implementé un script Python en AWS Lambda para automatizar la generación de reportes técnicos.",
            "Transformé datos JSON almacenados en S3 a informes Excel estructurados con formato industrial.",
            "Implementé integración backend/frontend utilizando DynamoDB, AWS SiteWise, Cognito y SES, mejorando la funcionalidad y seguridad de la aplicación.",
            "Optimicé la interfaz de usuario para hacerla más moderna y atractiva, mejorando la experiencia del usuario final."
        ],
        stack: ["React", "Python", "AWS Lambda", "DynamoDB", "Bootstrap"]
    },
    {
        role: "Desarrollador Frontend",
        company: "Latam Developer",
        date: "10/2023 — 07/2024",
        points: [
            "Contribuí al desarrollo de una aplicación móvil utilizando Angular e Ionic, enfocándome en el frontend.",
            "Implementé vistas basadas en los diseños proporcionados por el equipo de diseño.",
            "Desarrollé y mantuve la página web asociada a la aplicación móvil."
        ],
        stack: ["Angular", "Ionic", "TypeScript", "HTML/CSS"]
    }
]

export function Profile() {
    return (
        <section id="perfil" className="scroll-mt-32 py-24">
            <div className="mb-12 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500 dark:text-zinc-400">
                    <BadgeCheck className="size-4" />
                    Perfil
                </div>

                <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Experiencia
                </h2>

                <p className="max-w-2xl text-base font-medium leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Desarrollador Fullstack con criterio de diseño, proyectos reales en producción y foco en interfaces que generan impacto.
                </p>
            </div>

            <div className="relative border-l border-black/10 dark:border-white/10">
                {experiences.map((experience, index) => (
                    <article
                        key={experience.role + experience.company}
                        className={cn(
                            "relative ml-6 pb-12",
                            index === experiences.length - 1 && "pb-0"
                        )}
                    >
                        <div className="absolute -left-[32px] top-1 flex size-3.5 items-center justify-center rounded-full border border-black/10 bg-white/80 shadow-[0_0_18px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:border-white/20 dark:bg-white/80 dark:shadow-[0_0_20px_rgba(255,255,255,0.25)]">
                            <div className="size-1.5 rounded-full bg-zinc-950 dark:bg-zinc-950" />
                        </div>

                        <div
                            className={cn(
                                "group relative overflow-hidden rounded-3xl border p-6 backdrop-blur-2xl transition-all duration-300",
                                "border-black/10 bg-white/45 shadow-[0_18px_55px_rgba(0,0,0,0.08)]",
                                "hover:-translate-y-1 hover:bg-white/70",
                                "dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_18px_55px_rgba(0,0,0,0.35)]",
                                "dark:hover:bg-white/[0.07]"
                            )}
                        >
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent opacity-60 dark:from-white/[0.08] dark:via-white/[0.02]" />
                            <div className="pointer-events-none absolute inset-px rounded-[23px] border border-white/40 dark:border-white/[0.04]" />

                            <div className="relative z-10">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <h3 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                                            {experience.role}
                                        </h3>
                                        <p className="mt-1 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                                            {experience.company}
                                        </p>
                                    </div>
                                    <div className="mt-3 inline-flex shrink-0 rounded-full border border-black/10 bg-white/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-400">
                                        {experience.date}
                                    </div>
                                </div>

                                <ul className="mt-6 space-y-3">
                                    {experience.points.map((point) => (
                                        <li
                                            key={point}
                                            className="flex gap-3 text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-300"
                                        >
                                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {experience.stack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400"
                                        >
                                            {tech}
                                            {i < experience.stack.length - 1 && (
                                                <span className="mx-1.5 text-zinc-300 dark:text-zinc-600">•</span>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}