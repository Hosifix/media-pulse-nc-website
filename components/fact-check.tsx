"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Check, X, TrendingUp } from "lucide-react"

const points = [
  {
    label: "Что говорят",
    text: "«Молодёжь вообще не читает новости и живёт в TikTok».",
    verdict: "Хайп",
    isFact: false,
  },
  {
    label: "Что показывают данные",
    text: "Молодёжь читает новости — но в ленте, через короткие форматы и мнения сверстников.",
    verdict: "Факт",
    isFact: true,
  },
  {
    label: "Вывод редакции",
    text: "Дело не в том, читают или нет. Дело в том, кто и как эти новости делает.",
    verdict: "Факт",
    isFact: true,
  },
]

export function FactCheck() {
  const [picked, setPicked] = useState<"fact" | "hype" | null>(null)

  return (
    <section id="factcheck" className="relative overflow-hidden border-t-2 border-border py-20 md:py-28">
      {/* diagonal accent block */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-40 -skew-y-3 bg-magenta/5" aria-hidden="true" />
      {/* giant watermark number */}
      <span className="pointer-events-none absolute -right-4 top-8 select-none font-heading text-[18rem] font-extrabold leading-none text-magenta/[0.06] md:text-[26rem]">
        03
      </span>

      <div className="relative mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-magenta">
              <span className="size-2 rounded-full bg-magenta" />
              03 — разбор
            </span>
            <h2 className="mt-3 font-heading text-giant font-extrabold uppercase leading-[0.85] tracking-tight text-balance">
              Факт или <span className="text-magenta">хайп?</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Разбираем популярный тезис: «Молодёжь не читает новости». А ты как думаешь — это правда или просто громкая фраза?
            </p>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setPicked("fact")}
                className={`flex-1 rounded-2xl border px-5 py-4 text-left font-heading text-lg font-bold transition-all ${
                  picked === "fact" ? "border-lime bg-lime text-primary-foreground" : "border-border bg-card hover:border-lime/60"
                }`}
              >
                Это факт
              </button>
              <button
                onClick={() => setPicked("hype")}
                className={`flex-1 rounded-2xl border px-5 py-4 text-left font-heading text-lg font-bold transition-all ${
                  picked === "hype" ? "border-magenta bg-magenta text-primary-foreground" : "border-border bg-card hover:border-magenta/60"
                }`}
              >
                Это хайп
              </button>
            </div>
            {picked && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"
              >
                <TrendingUp className="size-4 text-lime" />
                {picked === "hype"
                  ? "Большинство читателей согласны с тобой — это скорее хайп."
                  : "Интересно! Посмотри разбор справа — всё чуть сложнее."}
              </motion.p>
            )}
          </div>

          <div className="flex flex-col gap-4">
            {points.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-3xl border border-border bg-card p-6"
              >
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                    p.isFact ? "bg-lime text-primary-foreground" : "bg-magenta text-primary-foreground"
                  }`}
                >
                  {p.isFact ? <Check className="size-5" /> : <X className="size-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{p.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        p.isFact ? "bg-lime/15 text-lime" : "bg-magenta/15 text-magenta"
                      }`}
                    >
                      {p.verdict}
                    </span>
                  </div>
                  <p className="mt-1.5 text-pretty leading-relaxed">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
