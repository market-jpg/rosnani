import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Navigation } from "@/components/navigation"
import { Portfolio } from "@/components/portfolio"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Portfolio />
    </main>
  )
}
