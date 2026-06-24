import { ContactSection } from "@/components/contact-section"
import { Hero } from "@/components/hero"
import { Navbar } from "@/components/navbar"
import { Profile } from "@/components/profile"
import { Projects } from "@/components/projects"
import { SiteContainer } from "@/components/site-container"
import { StackSection } from "@/components/stack-section"

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-white">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Base */}
          <div className="absolute inset-0 bg-zinc-50 dark:bg-zinc-950" />

          {/* Luces grandes */}
          <div className="absolute -top-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-zinc-300/45 blur-3xl dark:bg-white/10" />

          <div className="absolute top-40 -left-32 size-[420px] rounded-full bg-violet-300/35 blur-3xl dark:bg-violet-400/15" />

          <div className="absolute top-1/3 -right-40 size-[480px] rounded-full bg-violet-300/35 blur-3xl dark:bg-violet-400/15" />

          <div className="absolute bottom-[-180px] left-1/3 size-[520px] rounded-full bg-violet-200/35 blur-3xl dark:bg-violet-300/10" />

          {/* Manchas suaves tipo liquid glass */}
          <div className="absolute left-[18%] top-[28%] size-24 rounded-full bg-white/70 blur-2xl dark:bg-white/10" />

          <div className="absolute right-[20%] top-[22%] size-20 rounded-full bg-zinc-200/80 blur-2xl dark:bg-white/8" />

          <div className="absolute left-[55%] bottom-[22%] size-28 rounded-full bg-white/70 blur-2xl dark:bg-white/7" />

          {/* Textura sutil */}
          <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.18)_1px,transparent_0)] [background-size:22px_22px] dark:opacity-[0.06] dark:[background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)]" />

          {/* Viñeta */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.25)_60%,rgba(0,0,0,0.08)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.55)_80%)]" />
        </div>

        <SiteContainer className="relative z-10">
          <Hero />
          <Profile />
          <Projects />
          <StackSection />
          <ContactSection />
        </SiteContainer>
      </main>
    </>
  )
}