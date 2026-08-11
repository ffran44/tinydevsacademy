"use client"

import { motion } from "framer-motion"
import { ArrowDown, BookOpen, Braces, Code2, Sparkles } from "lucide-react"
import { WhaleLogoIcon } from "@/components/whale-logo"

export function HeroSection() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Gradient overlay */}
      <div
        className="animate-gradient pointer-events-none absolute inset-0 bg-gradient-to-br from-background via-background to-[rgba(76,186,89,0.08)]"
        aria-hidden="true"
      />

      {/* Floating decorative icons */}
      <Code2
        className="animate-float pointer-events-none absolute left-[12%] top-[22%] hidden h-8 w-8 text-primary/20 sm:block"
        style={{ animationDelay: "0s" }}
        aria-hidden="true"
      />
      <Braces
        className="animate-float pointer-events-none absolute right-[15%] top-[30%] hidden h-10 w-10 text-primary/15 sm:block"
        style={{ animationDelay: "1.5s" }}
        aria-hidden="true"
      />
      <Sparkles
        className="animate-float pointer-events-none absolute bottom-[24%] left-[18%] hidden h-6 w-6 text-primary/20 sm:block"
        style={{ animationDelay: "3s" }}
        aria-hidden="true"
      />
      <Sparkles
        className="animate-float pointer-events-none absolute bottom-[30%] right-[12%] hidden h-5 w-5 text-primary/15 sm:block"
        style={{ animationDelay: "2s" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Whale logo animated */}
        <div className="animate-float relative mb-8">
          <div
            className="animate-pulse-glow pointer-events-none absolute inset-0 -z-10 rounded-full bg-primary/40 blur-2xl"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <WhaleLogoIcon className="h-24 w-24 drop-shadow-[0_0_30px_rgba(76,186,89,0.3)] md:h-32 md:w-32" />
          </motion.div>
        </div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2"
        >
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium text-primary">
            {'Educación tecnológica para niños'}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl"
        >
          Formamos a los{" "}
          <span className="bg-gradient-to-r from-primary to-[#6EE67A] bg-clip-text text-transparent">
            {"pequeños grandes"}
          </span>{" "}
          desarrolladores
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mx-auto mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          {
            "TinyDevs Academy es el instituto de educación tecnológica donde los niños de 7 a 12 años aprenden a crear, pensar y construir el futuro digital."
          }
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#propuesta-educativa"
            className="group flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:brightness-110 hover:shadow-[0_0_30px_rgba(76,186,89,0.3)]"
          >
            <BookOpen className="h-5 w-5" />
            Conocer la propuesta educativa
          </a>
          <a
            href="#nosotros"
            className="group flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-8 py-4 text-base font-semibold text-secondary-foreground transition-all hover:border-primary/40 hover:bg-primary/10"
          >
            {"Saber más sobre TinyDevs"}
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-5 w-5 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
