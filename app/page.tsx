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

      <main className="min-h-screen">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-zinc-300/20 blur-3xl dark:bg-white/10" />
          <div className="absolute bottom-20 right-0 h-64 w-64 rounded-full bg-zinc-400/10 blur-3xl dark:bg-zinc-500/10" />
        </div>

        <SiteContainer>
          <Hero />
          <Profile />
          <Projects />
          <StackSection />



          <section id="contacto" className="min-h-screen scroll-mt-32">
            Contacto
          </section>
        </SiteContainer>
      </main>
    </>
  )
}