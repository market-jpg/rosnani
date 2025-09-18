import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ChefHat, Scissors, Calculator, Users, Heart, Lightbulb, Clock, Target } from "lucide-react"

export function Skills() {
  const skills = [
    {
      icon: ChefHat,
      title: "Memasak",
      description: "Ahli dalam memasak berbagai masakan tradisional dan modern",
      level: 95,
    },
    {
      icon: Calculator,
      title: "Manajemen Keuangan",
      description: "Mengelola anggaran rumah tangga dengan efisien dan bijak",
      level: 90,
    },
    {
      icon: Users,
      title: "Pengasuhan Anak",
      description: "Mendidik dan merawat anak dengan penuh kasih sayang",
      level: 98,
    },
    {
      icon: Heart,
      title: "Perawatan Keluarga",
      description: "Memberikan perhatian dan perawatan terbaik untuk keluarga",
      level: 100,
    },
    {
      icon: Scissors,
      title: "Kerajinan Tangan",
      description: "Membuat berbagai kerajinan dan dekorasi rumah",
      level: 85,
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Menyelesaikan berbagai tantangan rumah tangga dengan kreatif",
      level: 92,
    },
    {
      icon: Clock,
      title: "Manajemen Waktu",
      description: "Mengatur jadwal keluarga dan aktivitas dengan efektif",
      level: 88,
    },
    {
      icon: Target,
      title: "Organisasi",
      description: "Menjaga rumah tetap rapi dan terorganisir dengan baik",
      level: 94,
    },
  ]

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Keahlian Saya</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            Sebagai ibu rumah tangga, saya telah mengembangkan berbagai keahlian yang membantu saya mengelola rumah dan
            keluarga dengan baik.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <skill.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-center text-lg">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center mb-4 text-balance">{skill.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tingkat Keahlian</span>
                    <span className="font-medium text-primary">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
