"use client"

import { motion } from "framer-motion"
import { ArrowRight, Award, BarChart3, Check, ShieldCheck, Sparkles, Trophy, Vote } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Page } from "@/app/page"
import type { User } from "@/hooks/use-api-data"

interface HeroSectionProps {
  setCurrentPage: (page: Page) => void
  currentUser: User | null
  categories?: any[]
  votes?: any[]
  loading?: boolean
}

export function HeroSection({
  setCurrentPage,
  currentUser,
  categories = [],
  votes = [],
  loading = false,
}: HeroSectionProps) {
  const totalCategories = categories.length
  const totalCandidates = categories.reduce((sum, category) => sum + (category.candidates?.length || 0), 0)
  const totalVotes = votes.length

  const stats = [
    { value: totalCategories, label: "Catégories" },
    { value: totalCandidates, label: "Talents en lice" },
    { value: totalVotes, label: "Votes exprimés" },
  ]

  const features = [
    {
      icon: Trophy,
      number: "01",
      title: "L’excellence à l’honneur",
      description: "Des distinctions qui célèbrent les talents et les initiatives qui font avancer notre communauté.",
    },
    {
      icon: ShieldCheck,
      number: "02",
      title: "Un vote en confiance",
      description: "Chaque voix compte. Le parcours de vote est pensé pour être simple, clair et sécurisé.",
    },
    {
      icon: Award,
      number: "03",
      title: "Une communauté engagée",
      description: "Ensemble, mettons en lumière celles et ceux qui inspirent et font la différence.",
    },
  ]

  return (
    <div className="overflow-hidden">
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_12%,color-mix(in_oklch,var(--primary)_15%,transparent),transparent_38%),linear-gradient(180deg,color-mix(in_oklch,var(--muted)_50%,transparent),transparent_82%)]" />
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/75 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary shadow-sm">
              <Sparkles aria-hidden="true" className="h-4 w-4 text-primary" />
              <span>Édition 2026</span>
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              La célébration des talents de Bankass
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl">
              L’excellence mérite <span className="text-primary">d’être célébrée.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Découvrez les talents qui inspirent notre communauté. Votre voix contribue à raconter leur histoire.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                onClick={() => setCurrentPage(currentUser ? "vote" : "auth")}
                className="group h-12 rounded-xl bg-primary px-6 text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90"
              >
                <Vote aria-hidden="true" className="mr-2 h-4 w-4" />
                {currentUser ? "Accéder au vote" : "Participer au vote"}
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setCurrentPage("results")}
                className="h-12 rounded-xl border-border/80 bg-card/70 px-6 hover:bg-card"
              >
                <BarChart3 aria-hidden="true" className="mr-2 h-4 w-4 text-secondary" />
                Découvrir les résultats
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="h-4 w-4 text-secondary" />Une voix par catégorie</span>
              <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
              <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 text-secondary" />Participation sécurisée</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] border border-secondary/15 bg-secondary/[0.03]" />
            <div className="relative isolate min-h-[30rem] overflow-hidden rounded-[1.75rem] border border-border/60 bg-secondary shadow-2xl shadow-secondary/20 sm:min-h-[34rem]">
              <img
                src="/african-woman-artist-portrait-creative.jpg"
                alt="Une artiste à l’œuvre dans son atelier"
                className="absolute inset-0 h-full w-full object-cover object-center"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14223d]/95 via-[#14223d]/10 to-[#14223d]/15" />

              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#14223d]/45 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
                  <Sparkles aria-hidden="true" className="h-4 w-4 text-[#ff9a78]" />
                  Édition 2026
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#14223d]/40 text-white backdrop-blur-md">
                  <Trophy aria-hidden="true" className="h-5 w-5" />
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                  <span className="h-px w-7 bg-[#ff9a78]" />
                  Les talents de Bankass
                </div>
                <h2 className="max-w-sm text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  Des histoires inspirantes. Une communauté qui les fait briller.
                </h2>
                {(loading || stats.some((stat) => stat.value > 0)) && (
                  <div className="mt-6 grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20 bg-[#14223d]/45 py-3 backdrop-blur-md sm:py-4">
                    {stats.map((stat) => (
                      <div key={stat.label} className="px-2 text-center">
                        <p className="text-xl font-semibold tabular-nums text-white sm:text-2xl">
                          {loading ? <span className="inline-block h-6 w-8 animate-pulse rounded bg-white/20" /> : stat.value.toLocaleString("fr-FR")}
                        </p>
                        <p className="mt-1 text-[10px] leading-4 text-white/75 sm:text-xs">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="absolute -bottom-4 -left-3 hidden items-center gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3 shadow-xl sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <ShieldCheck aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold">Votre voix compte</p>
                <p className="text-[11px] text-muted-foreground">Votez en toute confiance</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Bien plus qu’un vote</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Ensemble, célébrons nos talents.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              Une distinction, une histoire, une communauté derrière chaque talent.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.article
                key={feature.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-2xl border border-border/70 bg-background p-6 transition-colors hover:border-primary/40 sm:p-7"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                    <feature.icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.18em] text-muted-foreground/60">{feature.number}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
