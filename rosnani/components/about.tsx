import { Card, CardContent } from "@/components/ui/card"
import { Heart, Home, Users, Sparkles } from "lucide-react"

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Kasih Sayang",
      description: "Memberikan cinta dan perhatian penuh kepada keluarga setiap hari",
    },
    {
      icon: Home,
      title: "Rumah Harmonis",
      description: "Menciptakan lingkungan rumah yang nyaman dan damai untuk semua",
    },
    {
      icon: Users,
      title: "Kebersamaan",
      description: "Membangun hubungan yang kuat dengan keluarga dan komunitas",
    },
    {
      icon: Sparkles,
      title: "Pengembangan Diri",
      description: "Terus belajar dan mengembangkan kemampuan untuk menjadi lebih baik",
    },
  ]

  return (
    <section id="about" className="py-16 sm:py-20 bg-gradient-to-b from-background to-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">Tentang Saya</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Perkenalkan, saya Rosnani dari Kalimantan Utara. Sebagai seorang ibu rumah tangga, saya percaya bahwa peran
            ini adalah profesi yang mulia dan penuh makna.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-12 sm:mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">Cerita Saya</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-balance">
                Saya adalah seorang ibu rumah tangga yang tinggal di Kalimantan Utara, sebuah provinsi yang kaya akan
                keindahan alam dan budaya. Setiap hari, saya menjalani peran sebagai pengatur rumah tangga dengan penuh
                dedikasi dan kebahagiaan.
              </p>
              <p className="text-balance">
                Bagi saya, menjadi ibu rumah tangga bukan hanya tentang mengurus rumah, tetapi juga tentang menciptakan
                fondasi yang kuat untuk keluarga. Saya percaya bahwa rumah adalah tempat di mana cinta tumbuh dan
                kenangan indah tercipta.
              </p>
              <p className="text-balance">
                Meskipun fokus utama saya adalah keluarga, saya juga aktif mengembangkan diri melalui berbagai kegiatan
                dan pembelajaran. Saya yakin bahwa dengan terus belajar, saya dapat memberikan yang terbaik untuk
                keluarga dan lingkungan sekitar.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-3 text-lg">{value.title}</h4>
                  <p className="text-sm text-muted-foreground text-balance leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
