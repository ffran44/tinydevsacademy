"use client"

import { Mail, ArrowRight } from "lucide-react"
import { FadeUp } from "@/components/animations"

export function CTASection() {
  return (
    <section id="contacto" className="relative z-10 scroll-mt-24 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-primary/5 to-background p-10 md:p-16">
            {/* Decorative glow */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/5 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {"¿Querés saber más?"}
              </h2>
              <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground">
                {
                  "Contactanos para conocer más sobre nuestros programas, inscripciones y cómo TinyDevs Academy puede transformar la educación tecnológica de tus hijos."
                }
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="mailto:info@tinydevs.academy"
                  className="group flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:brightness-110 hover:shadow-[0_0_30px_rgba(76,186,89,0.3)]"
                >
                  Solicitar información
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#propuesta-educativa"
                  className="flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-8 py-4 text-base font-semibold text-secondary-foreground transition-all hover:border-primary/40 hover:bg-primary/10"
                >
                  Ver propuesta educativa
                </a>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
