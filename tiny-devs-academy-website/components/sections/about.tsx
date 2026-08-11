"use client"

import { Users, Shield, Lightbulb, Code2 } from "lucide-react"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/animations"

const features = [
  {
    icon: Lightbulb,
    title: "Aprendizaje basado en proyectos",
    description:
      "Los niños aprenden creando proyectos reales, desde historias ilustradas hasta juegos interactivos, desarrollando habilidades prácticas desde el primer día.",
  },
  {
    icon: Shield,
    title: "Entorno digital seguro",
    description:
      "Priorizamos la seguridad digital. Enseñamos navegación responsable y creamos un ambiente protegido para que los padres tengan total tranquilidad.",
  },
  {
    icon: Users,
    title: "Grupos reducidos",
    description:
      "Con grupos de pocos alumnos, cada niño recibe atención personalizada, asegurando que avancen a su propio ritmo con el acompañamiento adecuado.",
  },
  {
    icon: Code2,
    title: "Metodología práctica",
    description:
      "Menos teoría, más práctica. Nuestra metodología se basa en el aprender haciendo, donde cada clase es una oportunidad para crear algo nuevo.",
  },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="relative z-10 scroll-mt-24 overflow-hidden px-6 py-24 md:py-32">
      <div
        className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Sobre Nosotros
          </span>
          <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {"Educación tecnológica que transforma"}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            {
              "En TinyDevs Academy creemos que la tecnología es una herramienta poderosa para el desarrollo integral de los niños. Nuestra filosofía educativa combina creatividad, lógica y diversión en un entorno diseñado especialmente para ellos."
            }
          </p>
        </FadeUp>

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="group h-full rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:scale-[1.03] hover:border-primary/30 green-glow-hover">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6 transition-transform duration-300 group-hover:rotate-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
