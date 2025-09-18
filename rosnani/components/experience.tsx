import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Award } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      period: "2015 - Sekarang",
      title: "Ibu Rumah Tangga Profesional",
      location: "Kalimantan Utara",
      description:
        "Mengelola rumah tangga dengan penuh dedikasi, mengasuh anak-anak, dan menciptakan lingkungan keluarga yang harmonis dan bahagia.",
      achievements: [
        "Mengelola anggaran keluarga dengan efisien",
        "Mendidik anak-anak dengan nilai-nilai positif",
        "Menciptakan rumah yang nyaman dan terorganisir",
        "Membangun hubungan yang kuat dalam keluarga",
      ],
    },
    {
      period: "2018 - Sekarang",
      title: "Aktivis Komunitas Ibu-Ibu",
      location: "Lingkungan Sekitar",
      description:
        "Aktif dalam kegiatan komunitas ibu-ibu di lingkungan, berbagi pengalaman dan saling mendukung dalam mengasuh anak dan mengelola rumah tangga.",
      achievements: [
        "Mengorganisir kegiatan arisan dan pengajian",
        "Berbagi tips parenting dengan ibu-ibu lain",
        "Membantu tetangga dalam situasi darurat",
        "Menjadi penghubung komunikasi antar warga",
      ],
    },
    {
      period: "2020 - Sekarang",
      title: "Pengembangan Kerajinan Rumahan",
      location: "Rumah",
      description:
        "Mengembangkan hobi kerajinan tangan menjadi kegiatan produktif yang menghasilkan berbagai dekorasi dan hadiah untuk keluarga dan teman.",
      achievements: [
        "Membuat berbagai kerajinan dari bahan daur ulang",
        "Mengajarkan kerajinan kepada anak-anak",
        "Menciptakan dekorasi rumah yang unik",
        "Berbagi tutorial kerajinan dengan komunitas",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pengalaman Saya</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            Perjalanan saya sebagai ibu rumah tangga telah memberikan banyak pengalaman berharga dan pembelajaran yang
            terus saya kembangkan.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <div className="lg:w-2/3">
                    <p className="text-muted-foreground mb-6 text-balance">{exp.description}</p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="h-4 w-4 text-primary" />
                        <span className="font-medium text-foreground">Pencapaian:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {exp.achievements.map((achievement, achievementIndex) => (
                          <Badge
                            key={achievementIndex}
                            variant="secondary"
                            className="text-xs sm:text-sm px-2 py-1 text-balance"
                          >
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
