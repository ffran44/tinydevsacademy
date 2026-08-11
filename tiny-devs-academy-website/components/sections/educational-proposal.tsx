"use client"

import {
  Monitor,
  Palette,
  FileText,
  FolderOpen,
  Globe,
  BookOpen,
  Table2,
  Presentation,
  Heart,
  Cpu,
  Code2,
  BarChart3,
  CheckCircle2,
} from "lucide-react"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/animations"
import type { LucideIcon } from "lucide-react"

interface LevelData {
  level: string
  ages: string
  color: string
  borderColor: string
  bgColor: string
  topics: { icon: LucideIcon; text: string }[]
  project: string
}

const levels: LevelData[] = [
  {
    level: "Nivel Básico",
    ages: "7 - 9 años",
    color: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    bgColor: "bg-emerald-500/10",
    topics: [
      { icon: Monitor, text: "Mouse, teclado y fundamentos de Windows" },
      { icon: Palette, text: "Dibujo digital con Paint" },
      { icon: FileText, text: "Introducción a Word" },
      { icon: FolderOpen, text: "Organización de archivos" },
      { icon: Globe, text: "Internet seguro" },
    ],
    project: "Proyecto final: historia ilustrada digital",
  },
  {
    level: "Nivel Intermedio",
    ages: "9 - 11 años",
    color: "text-primary",
    borderColor: "border-primary/30",
    bgColor: "bg-primary/10",
    topics: [
      { icon: FileText, text: "Word intermedio" },
      { icon: Table2, text: "Introducción a Excel" },
      { icon: Presentation, text: "Presentaciones con PowerPoint" },
      { icon: Heart, text: "Respeto digital y ciudadanía" },
      { icon: Cpu, text: "Fundamentos de hardware" },
    ],
    project: "Proyecto final: presentación integrada",
  },
  {
    level: "Nivel Avanzado",
    ages: "11 - 12 años",
    color: "text-lime-400",
    borderColor: "border-lime-500/30",
    bgColor: "bg-lime-500/10",
    topics: [
      { icon: FileText, text: "Word avanzado" },
      { icon: BarChart3, text: "Funciones de Excel" },
      { icon: Presentation, text: "PowerPoint avanzado" },
      { icon: Code2, text: "Programación con Scratch" },
      { icon: Cpu, text: "Comparación de hardware" },
    ],
    project: 'Proyecto final: juego en Scratch + "Mi PC ideal"',
  },
]

function LevelCard({ data }: { data: LevelData }) {
  return (
    <div
      className={`group h-full rounded-2xl border ${data.borderColor} bg-card p-6 transition-all duration-300 hover:scale-[1.03] green-glow-hover lg:p-8`}
    >
      {/* Header */}
      <div className="mb-6">
        <div
          className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${data.bgColor} ${data.color}`}
        >
          {data.ages}
        </div>
        <h3
          className={`text-2xl font-bold ${data.color}`}
        >
          {data.level}
        </h3>
      </div>

      {/* Topics */}
      <ul className="mb-6 flex flex-col gap-3">
        {data.topics.map((topic) => (
          <li key={topic.text} className="group/topic flex items-start gap-3">
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover/topic:scale-110 ${data.bgColor}`}
            >
              <topic.icon className={`h-4 w-4 ${data.color}`} />
            </div>
            <span className="text-sm leading-relaxed text-muted-foreground">
              {topic.text}
            </span>
          </li>
        ))}
      </ul>

      {/* Project */}
      <div
        className={`flex items-start gap-3 rounded-xl border ${data.borderColor} ${data.bgColor} p-4`}
      >
        <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${data.color}`} />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Proyecto final
          </span>
          <p className={`text-sm font-medium ${data.color}`}>{data.project}</p>
        </div>
      </div>
    </div>
  )
}

export function EducationalProposal() {
  return (
    <section id="propuesta-educativa" className="relative z-10 scroll-mt-24 overflow-hidden px-6 py-24 md:py-32">
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Propuesta Educativa
          </span>
          <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Tres niveles para crecer
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            {
              "Nuestro programa está diseñado en tres niveles progresivos, adaptados a la edad y experiencia de cada alumno. Cada nivel incluye un proyecto final integrador."
            }
          </p>
        </FadeUp>

        {/* Age progression path */}
        <FadeUp delay={0.15} className="mb-12 hidden items-center justify-center gap-3 lg:flex">
          {levels.map((level, index) => (
            <div key={level.level} className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={`flex h-3 w-3 rounded-full ${level.bgColor.replace("/10", "")} ring-4 ${level.bgColor}`}
                />
                <span className="text-xs font-medium text-muted-foreground">{level.ages}</span>
              </div>
              {index < levels.length - 1 && (
                <div className="h-px w-20 bg-gradient-to-r from-border via-primary/40 to-border xl:w-28" />
              )}
            </div>
          ))}
        </FadeUp>

        <StaggerContainer className="grid gap-8 lg:grid-cols-3">
          {levels.map((level) => (
            <StaggerItem key={level.level}>
              <LevelCard data={level} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
