"use client"

import { Briefcase, Users2, HeartHandshake } from "lucide-react"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/animations"

const futurePrograms = [
  {
    icon: Briefcase,
    title: "Alfabetización digital para adultos",
    description:
      "Programas pensados para quienes quieren dominar las herramientas digitales esenciales del mundo laboral y la vida cotidiana.",
  },
  {
    icon: Users2,
    title: "Habilidades digitales profesionales",
    description:
      "Formación avanzada en herramientas de productividad, colaboración online y competencias digitales para el entorno profesional.",
  },
  {
    icon: HeartHandshake,
    title: "Inclusión digital para adultos mayores",
    description:
      "Cursos accesibles y pacientes diseñados para que los adultos mayores se conecten con el mundo digital con confianza y seguridad.",
  },
]

export function FutureSection() {
  return (
    <section id="futuro" className="relative z-10 scroll-mt-24 overflow-hidden px-6 py-24 md:py-32">
      <div
        className="pointer-events-none absolute -right-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Visión a Futuro
          </span>
          <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {"Más que un instituto infantil"}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            {
              "TinyDevs Academy tiene una visión que va más allá de la educación infantil. Estamos preparando programas para que toda la comunidad pueda acceder a la formación tecnológica."
            }
          </p>
        </FadeUp>

        <StaggerContainer className="grid gap-6 md:grid-cols-3">
          {futurePrograms.map((program) => (
            <StaggerItem key={program.title}>
              <div className="group h-full rounded-2xl border border-border/50 border-dashed bg-card/50 p-6 transition-all duration-300 hover:scale-[1.03] hover:border-primary/30 hover:bg-card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <program.icon className="h-6 w-6" />
                </div>
                <div className="mb-2 flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {program.title}
                  </h3>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    Pronto
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {program.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
