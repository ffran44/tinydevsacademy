"use client"

import { MapPin } from "lucide-react"
import { WhaleLogoFull } from "@/components/whale-logo"
import { FadeUp } from "@/components/animations"

const footerLinks = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Propuesta Educativa", href: "#propuesta-educativa" },
  { label: "Visión a Futuro", href: "#futuro" },
  { label: "Contacto", href: "#contacto" },
]

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <FadeUp>
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            {/* Left - Logo & tagline */}
            <div className="max-w-xs">
              <WhaleLogoFull className="mb-4" />
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {
                  "Formamos a los pequeños grandes desarrolladores del futuro, con tecnología, creatividad y pasión."
                }
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                {"Río Tercero, Córdoba, Argentina"}
              </div>
            </div>

            {/* Middle - Navigation */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                Navegación
              </h4>
              <nav className="flex flex-col gap-3" aria-label="Pie de página">
                {footerLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="group text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Right - Contact */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                Contacto
              </h4>
              <a
                href="mailto:info@tinydevs.academy"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:shadow-[0_0_20px_rgba(76,186,89,0.3)]"
              >
                Escribinos
              </a>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-10 flex flex-col items-center gap-4 border-t border-border/50 pt-8 md:flex-row md:justify-between">
            <p className="text-xs text-muted-foreground">
              {"2026 TinyDevs Academy. Todos los derechos reservados."}
            </p>
            <p className="text-xs text-muted-foreground">
              {"Educación tecnológica para las nuevas generaciones."}
            </p>
          </div>
        </FadeUp>
      </div>
    </footer>
  )
}
