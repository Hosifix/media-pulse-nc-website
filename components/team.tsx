"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const team = [
  {
    name: "Соня",
    role: "Главный редактор",
    img: "/team-1.png",
    bio: "Собирает темы, держит фокус и следит, чтобы голос молодых звучал честно.",
    accent: "text-lime",
  },
  {
    name: "Евангелина",
    role: "Видеорепортёр",
    img: "/team-2.png",
    bio: "Снимает на телефон и монтирует так, что не оторваться. Король вертикалки.",
    accent: "text-blue",
  },
  {
    name: "Алена",
    role: "SMM и дизайн",
    img: "/team-3.png",
    bio: "Превращает выпуск в карточки, сторис и обложки. Отвечает за визуал пульса.",
    accent: "text-magenta",
  },
]

const steps = ["Ищем тему", "Говорим с молодыми", "Проверяем факты", "Собираем выпуск"]

export function Team() {
  return (
    <section id="team" className="relative overflow-hidden border-t-2 border-border py-20 md:py-28">
      {/* giant watermark number */}
      <span className="pointer-events-none absolute -right-4 top-8 select-none font-heading text-[18rem] font-extrabold leading-none text-magenta/[0.06] md:text-[26rem]">
        06
      </span>

      <div className="relative mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-magenta">
              <span className="size-2 rounded-full bg-magenta" />
              06 — за кадром
            </span>
            <h2 className="mt-3 font-heading text-giant font-extrabold uppercase tracking-tight text-balance">
              Редакция <span className="text-stroke">за кадром</span>
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-muted-foreground">
            Нас трое. Без студии и больших бюджетов — но с настоящим желанием говорить от лица поколения.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-border bg-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={m.img || "/placeholder.svg"}
                  alt={`${m.name} — ${m.role}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className={`font-mono text-xs uppercase tracking-wide ${m.accent}`}>{m.role}</p>
                <h3 className="mt-1 font-heading text-2xl font-bold">{m.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* process line */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-6 md:p-8">
          <p className="mb-6 font-heading text-xl font-bold">Как рождается выпуск</p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s} className="relative flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lime font-heading text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="pt-1.5 text-sm font-medium leading-snug">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
