"use client"

import { Button } from "@/components/ui/button"
import { MapPin, Heart, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card/30 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.1),transparent_50%)]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-6">
          <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-sm text-muted-foreground mb-6">
              <Sparkles className="h-4 w-4 text-secondary" />
              <span>Selamat datang di portfolio saya</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-200">
            Halo, Saya{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Rosnani</span>
          </h1>

          <div className="flex items-center justify-center gap-2 text-muted-foreground animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-400">
            <MapPin className="h-5 w-5 text-primary" />
            <span className="text-lg">Kalimantan Utara, Indonesia</span>
          </div>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-600">
            Ibu rumah tangga yang berdedikasi dengan semangat untuk terus belajar dan berkembang. Mengelola keluarga
            dengan penuh kasih sayang sambil mengembangkan berbagai keahlian.
          </p>

          <div className="flex items-center justify-center gap-2 text-primary animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-800">
            <Heart className="h-5 w-5 fill-current animate-pulse" />
            <span className="text-lg font-medium">Keluarga adalah prioritas utama</span>
            <Heart className="h-5 w-5 fill-current animate-pulse" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-1000">
            <Button
              size="lg"
              className="text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              onClick={() => {
                const element = document.getElementById("about")
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Pelajari Lebih Lanjut
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-3 rounded-full border-2 hover:bg-card hover:scale-105 transition-all duration-300 bg-transparent"
              onClick={() => {
                const element = document.getElementById("skills")
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Lihat Keahlian
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
