"use client"

import { Brain, Sparkles, ShieldCheck, Rocket } from "lucide-react"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/animations"

const reasons = [
  {
    icon: Sparkles,
    title: "Creatividad y pensamiento lógico",
    description:
      "Entre los 7 y 12 años, el cerebro está en su mejor momento para desarrollar habilidades de pensamiento computacional y resolución creativa de problemas.",
  },
  {
    icon: Brain,
    title: "Aprender a crear, no solo consumir",
    description:
      "Transformamos a los niños de consumidores pasivos de tecnología en creadores activos, capaces de construir sus propias soluciones digitales.",
  },
  {
    icon: ShieldCheck,
    title: "Confianza digital",
    description:
      "Desarrollamos competencias digitales sólidas que les permiten navegar el mundo tecnológico con seguridad, responsabilidad y autonomía.",
  },
  {
    icon: Rocket,
    title: "Preparación para el futuro",
    description:
      "Las habilidades tecnológicas serán fundamentales en cualquier profesión futura. Empezar temprano les da una ventaja significativa.",
  },
]

export function WhyEarlySection() {
  return (
    <section className="relative z-10 overflow-hidden px-6 py-24 md:py-32">
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            {"Beneficios"}
          </span>
          <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {"¿Por qué empezar temprano?"}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            {
              "La infancia es el momento ideal para sentar las bases del pensamiento tecnológico. Descubrí por qué invertir en educación digital desde temprana edad marca la diferencia."
            }
          </p>
        </FadeUp>

        <StaggerContainer className="grid gap-8 md:grid-cols-2">
          {reasons.map((reason, index) => (
            <StaggerItem key={reason.title}>
              <div className="group flex gap-5 rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:scale-[1.03] hover:border-primary/30 green-glow-hover">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                  <reason.icon className="h-7 w-7 transition-transform duration-300 group-hover:rotate-6" />
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-3">
                    <span className="text-xs font-bold text-primary/60">
                      {"0" + (index + 1)}
                    </span>
                    <h3 className="text-lg font-semibold text-card-foreground">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
