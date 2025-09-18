import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Calendar } from "lucide-react"

export function Portfolio() {
  const projects = [
    {
      title: "Manajemen Rumah Tangga",
      description:
        "Mengorganisir dan mengelola seluruh aspek rumah tangga dengan efisien, termasuk perencanaan menu, pengelolaan keuangan keluarga, dan koordinasi aktivitas harian.",
      tags: ["Organisasi", "Perencanaan", "Manajemen"],
      period: "2020 - Sekarang",
      highlight: "Meningkatkan efisiensi rumah tangga hingga 40%",
    },
    {
      title: "Pendidikan Anak",
      description:
        "Mendampingi dan membimbing pendidikan anak-anak di rumah, termasuk membantu pekerjaan rumah dan mengembangkan karakter positif.",
      tags: ["Pendidikan", "Bimbingan", "Karakter"],
      period: "2018 - Sekarang",
      highlight: "Anak-anak mencapai prestasi akademik yang baik",
    },
    {
      title: "Kegiatan Komunitas",
      description:
        "Aktif berpartisipasi dalam kegiatan sosial dan komunitas di lingkungan sekitar, membantu program-program kemasyarakatan.",
      tags: ["Sosial", "Komunitas", "Kepemimpinan"],
      period: "2019 - Sekarang",
      highlight: "Membantu 50+ keluarga dalam program sosial",
    },
    {
      title: "Pengembangan Keahlian",
      description:
        "Terus mengembangkan berbagai keahlian baru melalui kursus online, workshop, dan pembelajaran mandiri untuk meningkatkan kualitas diri.",
      tags: ["Pembelajaran", "Skill", "Inovasi"],
      period: "2021 - Sekarang",
      highlight: "Menguasai 10+ keahlian baru",
    },
  ]

  return (
    <section id="portfolio" className="py-16 sm:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Portfolio & Pengalaman
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Berbagai pengalaman dan pencapaian yang telah saya raih sebagai ibu rumah tangga yang berdedikasi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
            >
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>{project.period}</span>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed text-balance">{project.description}</p>

                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    <span>✨</span>
                    <span>{project.highlight}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors duration-200"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
