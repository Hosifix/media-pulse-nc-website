"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, CheckCircle2, FileText, MessageSquareQuote, Users } from "lucide-react"

const pilotStats = [
  {
    value: "1",
    label: "сайт",
    desc: "Единая точка входа с одной историей и одной логикой навигации.",
    accent: "lime",
    icon: FileText,
  },
  {
    value: "5",
    label: "рубрики",
    desc: "Маршруты для быстрых входов: от людей и фактов до видео и опроса.",
    accent: "blue",
    icon: CheckCircle2,
  },
  {
    value: "1",
    label: "опрос",
    desc: "Интерактивный блок, где аудитория сразу отвечает и влияет на выпуск.",
    accent: "magenta",
    icon: MessageSquareQuote,
  },
  {
    value: "15+",
    label: "мнений",
    desc: "Живые реплики и короткие цитаты, собранные из разных точек страны.",
    accent: "lime",
    icon: MessageSquareQuote,
  },
  {
    value: "1",
    label: "фактчек",
    desc: "Один центральный разбор тезиса без лишнего шума и с понятным выводом.",
    accent: "blue",
    icon: CheckCircle2,
  },
  {
    value: "1",
    label: "герой",
    desc: "Персональная история, на которой держится эмоциональный центр выпуска.",
    accent: "magenta",
    icon: Users,
  },
  {
    value: "3",
    label: "участника команды",
    desc: "Небольшая редакция, которая делает весь проект от темы до визуала.",
    accent: "lime",
    icon: Users,
  },
]

const accentClass: Record<string, string> = {
  lime: "text-lime",
  blue: "text-blue",
  magenta: "text-magenta",
}

const borderHoverClass: Record<string, string> = {
  lime: "hover:border-lime/60",
  blue: "hover:border-blue/60",
  magenta: "hover:border-magenta/60",
}

export function PilotSection() {
  return (
    <section id="pilot" className="relative overflow-hidden border-t-2 border-border py-20 md:py-28">
      <span className="pointer-events-none absolute -right-4 top-8 select-none font-heading text-[18rem] font-extrabold leading-none text-lime/[0.06] md:text-[26rem]">
        00
      </span>

      <div className="relative mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-lime">
              <span className="size-2 rounded-full bg-lime" />
              Пилот — 2 недели
            </span>
            <h2 className="mt-3 font-heading text-giant font-extrabold uppercase tracking-tight text-balance">
              Сборка <span className="text-stroke-lime">за 2 недели</span>
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-muted-foreground">
            Быстрый запуск проекта на уже знакомой системе: один сайт, короткие форматы и понятная структура выпуска.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pilotStats.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.article
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1.5 ${borderHoverClass[item.accent]}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className={`flex size-12 items-center justify-center rounded-2xl border-2 border-border ${accentClass[item.accent]}`}>
                    <Icon className="size-6" />
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground" />
                </div>

                <div className="mt-6 flex items-end gap-3">
                  <span className={`font-heading text-5xl font-extrabold leading-none md:text-6xl ${accentClass[item.accent]}`}>
                    {item.value}
                  </span>
                  <h3 className="pb-1 font-heading text-xl font-extrabold uppercase tracking-tight md:text-2xl">{item.label}</h3>
                </div>

                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}