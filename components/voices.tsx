"use client"

import { motion } from "framer-motion"

const voices = [
  {
    quote: "Я не жду, пока кто-то расскажет про моё поколение. Беру телефон и снимаю сам.",
    name: "Артём, 17",
    city: "Сочи",
    accent: "lime",
    rotate: "-2deg",
  },
  {
    quote: "Новости — это не скучно. Скучно, когда их делают не для нас.",
    name: "Лиза, 16",
    city: "Казань",
    accent: "blue",
    rotate: "1.5deg",
  },
  {
    quote: "Хочу, чтобы взрослые слышали не цифры о молодёжи, а саму молодёжь.",
    name: "Даня, 18",
    city: "Екатеринбург",
    accent: "magenta",
    rotate: "-1deg",
  },
  {
    quote: "Мой блог — это тоже медиа. Просто без галстука и студии.",
    name: "Маша, 15",
    city: "Новосибирск",
    accent: "lime",
    rotate: "2deg",
  },
]

const dot: Record<string, string> = {
  lime: "bg-lime",
  blue: "bg-blue",
  magenta: "bg-magenta",
}
const text: Record<string, string> = {
  lime: "text-lime",
  blue: "text-blue",
  magenta: "text-magenta",
}

export function Voices() {
  return (
    <section id="voices" className="relative overflow-hidden border-t-2 border-border py-20 md:py-28">
      {/* giant watermark number */}
      <span className="pointer-events-none absolute -left-6 top-8 select-none font-heading text-[18rem] font-extrabold leading-none text-blue/[0.06] md:text-[26rem]">
        02
      </span>

      <div className="relative mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-blue">
            <span className="size-2 rounded-full bg-blue" />
            02 — прямая речь
          </span>
          <h2 className="mt-3 font-heading text-giant font-extrabold uppercase tracking-tight text-balance">
            Голос <span className="text-blue">молодых</span>
          </h2>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {voices.map((v, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ rotate: v.rotate }}
              className="break-inside-avoid rounded-3xl border-2 border-border bg-card p-7 transition-all hover:rotate-0 hover:border-foreground"
            >
              <span className={`font-heading text-7xl leading-none ${text[v.accent]}`}>“</span>
              <blockquote className="-mt-4 text-pretty font-heading text-xl font-bold leading-snug md:text-2xl">
                {v.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <span className={`size-2 rounded-full ${dot[v.accent]}`} />
                <span className="font-semibold text-foreground">{v.name}</span> · {v.city}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
