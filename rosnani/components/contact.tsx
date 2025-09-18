"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Mail, Phone } from "lucide-react"

export function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Lokasi",
      info: "Kalimantan Utara, Indonesia",
      description: "Provinsi yang kaya akan keindahan alam",
    },
    {
      icon: Mail,
      title: "Email",
      info: "rosnani.kalut@email.com",
      description: "Kirim pesan melalui email",
    },
    {
      icon: Phone,
      title: "Telepon",
      info: "+62 812-3456-7890",
      description: "Hubungi saya langsung",
    },
  ]

  return (
    <section id="contact" className="py-12 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Hubungi Saya</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto text-balance px-2">
            Saya senang mendengar dari Anda! Jangan ragu untuk menghubungi saya jika ingin berbagi cerita, bertanya,
            atau sekadar menyapa.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="mb-8 sm:mb-12 text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Mari Terhubung</h3>
            <p className="text-muted-foreground text-balance px-2 leading-relaxed">
              Sebagai ibu rumah tangga, saya selalu terbuka untuk berbagi pengalaman, tips, dan cerita seputar kehidupan
              keluarga. Mari kita saling mendukung dan belajar bersama!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {contactInfo.map((contact, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col items-center text-center gap-3 sm:gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <contact.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm sm:text-base">{contact.title}</h4>
                      <p className="text-primary font-medium mb-1 text-sm sm:text-base break-all">{contact.info}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{contact.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 sm:mt-20 pt-6 sm:pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm sm:text-base">
            © 2024 Rosnani. Dibuat dengan ❤️ dari Kalimantan Utara
          </p>
        </div>
      </div>
    </section>
  )
}
