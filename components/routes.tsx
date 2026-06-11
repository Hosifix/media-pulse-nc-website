"use client"

import { motion } from "framer-motion"
import { Clock, Users, Search, Video, User, ArrowUpRight } from "lucide-react"

const routes = [
  {
    id: "30sec",
    title: "За 30 секунд",
    desc: "Главные выводы выпуска — быстро и по делу. Для тех, кто на бегу.",
    icon: Clock,
    accent: "lime",
    href: "#factcheck",
    span: "md:col-span-3 md:row-span-2",
    big: true,
  },
  {
    id: "people",
    title: "Через людей",
    desc: "Цитаты и блиц-интервью молодых.",
    icon: Users,
    accent: "blue",
    href: "#voices",
    span: "md:col-span-3",
  },
  {
    id: "facts",
    title: "Через факты",
    desc: "Фактчек без эмоций.",
    icon: Search,
    accent: "magenta",
    href: "#factcheck",
    span: "md:col-span-2",
  },
  {
    id: "video",
    title: "Через видео",
    desc: "Короткий репортаж.",
    icon: Video,
    accent: "lime",
    href: "#hero-pulse",
    span: "md:col-span-2",
  },
  {
    id: "self",
    title: "Через себя",
    desc: "Пройти опрос и стать частью.",
    icon: User,
    accent: "blue",
    href: "#survey",
    span: "md:col-span-2",
  },
]

const accentMap: Record<string, string> = {
  lime: "text-lime",
  blue: "text-blue",
  magenta: "text-magenta",
}
const borderMap: Record<string, string> = {
  lime: "hover:border-lime/60",
  blue: "hover:border-blue/60",
  magenta: "hover:border-magenta/60",
}

export function Routes() {
  return (
    <section id="routes" className="relative mx-auto max-w-[90rem] overflow-hidden px-4 py-20 md:px-8 md:py-28">
      {/* giant watermark number */}
      <span className="pointer-events-none absolute -right-4 top-4 select-none font-heading text-[18rem] font-extrabold leading-none text-lime/[0.06] md:text-[26rem]">
        01
      </span>

      <div className="relative mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-lime">
            <span className="size-2 rounded-full bg-lime" />
            01 — навигация
          </span>
          <h2 className="mt-3 font-heading text-giant font-extrabold uppercase tracking-tight text-balance">
            Выбери <br className="hidden md:block" />
            <span className="text-stroke-lime">маршрут</span>
          </h2>
        </div>
        <p className="max-w-sm text-pretty text-lg text-muted-foreground">
          Один выпуск — пять способов прожить тему. Зайди так, как удобно именно тебе.
        </p>
      </div>

      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[180px]">
        {routes.map((r, i) => {
          const Icon = r.icon
          return (
            <motion.a
              key={r.id}
              href={r.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-border bg-card p-6 transition-all hover:-translate-y-1.5 ${borderMap[r.accent]} ${r.span}`}
            >
              <div className="flex items-start justify-between">
                <span className={`flex size-12 items-center justify-center rounded-2xl border-2 border-border ${accentMap[r.accent]}`}>
                  <Icon className="size-6" />
                </span>
                <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground" />
              </div>
              <div>
                <h3 className={`font-heading font-extrabold uppercase tracking-tight ${r.big ? "text-4xl md:text-6xl" : "text-xl md:text-3xl"}`}>
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
              </div>
              {r.big && (
                <div className="pointer-events-none absolute -bottom-12 -right-6 font-heading text-[12rem] font-extrabold leading-none text-lime/10">
                  30
                </div>
              )}
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}
